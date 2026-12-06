// Daggerheart PWA — Integração Firebase (Google Auth + Firestore Sync Offline-First)
// Funciona com degradação graciosa total quando sem internet.

(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyAuEuCuQwE-rnvcYF-witCE4RviMQP5eCE",
    authDomain: "daggerheart-rpg.firebaseapp.com",
    projectId: "daggerheart-rpg",
    storageBucket: "daggerheart-rpg.firebasestorage.app",
    messagingSenderId: "651040947536",
    appId: "1:651040947536:web:23642870f351c78bdfc055"
  };

  let app = null;
  let auth = null;
  let db = null;
  let currentUser = null;
  let initialized = false;
  let authListeners = [];

  function isAvailable() {
    return typeof window.firebase !== "undefined" && initialized && !!auth && !!db;
  }

  function init() {
    if (initialized) return isAvailable();
    if (typeof window.firebase === "undefined") {
      console.info("[Firebase] SDK indisponível (modo 100% offline).");
      return false;
    }
    try {
      app = window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(firebaseConfig);
      auth = window.firebase.auth();
      db = window.firebase.firestore();

      // Persistência offline nativa do Firestore (ignora erro se múltiplas abas)
      db.enablePersistence({ synchronizeTabs: true }).catch(() => {});

      auth.onAuthStateChanged((user) => {
        currentUser = user || null;
        authListeners.forEach((cb) => {
          try { cb(currentUser); } catch (e) { console.error(e); }
        });
      });

      initialized = true;
      return true;
    } catch (err) {
      console.warn("[Firebase] Falha na inicialização (seguindo em modo local):", err);
      return false;
    }
  }

  function onAuthChange(callback) {
    authListeners.push(callback);
    if (initialized) {
      callback(currentUser);
    }
  }

  async function signInWithGoogle() {
    if (!navigator.onLine) {
      throw new Error("Sem conexão com a internet. Suas fichas continuam salvas localmente.");
    }
    if (!isAvailable() && !init()) {
      throw new Error("Serviço Firebase indisponível no momento. Recarregue quando estiver online.");
    }
    const provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      const result = await auth.signInWithPopup(provider);
      return result.user;
    } catch (err) {
      // Fallback para mobile/PWA onde popups podem ser bloqueados
      if (
        err &&
        (err.code === "auth/popup-blocked" ||
          err.code === "auth/operation-not-supported-in-this-environment")
      ) {
        await auth.signInWithRedirect(provider);
        return null;
      }
      throw err;
    }
  }

  async function signOut() {
    if (!isAvailable()) return;
    await auth.signOut();
  }

  function getUser() {
    return currentUser;
  }

  function collectionRef(uid) {
    return db.collection("users").doc(uid).collection("characters");
  }

  async function saveCharacter(character) {
    if (!isAvailable() || !currentUser || !navigator.onLine) {
      return { synced: false, reason: "offline" };
    }
    try {
      const payload = JSON.parse(JSON.stringify(character));
      payload.updatedAt = payload.updatedAt || Date.now();
      await collectionRef(currentUser.uid).doc(character.id).set(payload, { merge: true });
      return { synced: true };
    } catch (err) {
      console.warn("[Firebase] Erro ao salvar na nuvem:", err);
      return { synced: false, error: err.message };
    }
  }

  async function deleteCharacter(charId) {
    if (!isAvailable() || !currentUser || !navigator.onLine) {
      return { synced: false, reason: "offline" };
    }
    try {
      await collectionRef(currentUser.uid).doc(charId).delete();
      return { synced: true };
    } catch (err) {
      console.warn("[Firebase] Erro ao excluir na nuvem:", err);
      return { synced: false, error: err.message };
    }
  }

  // Sincronização bidirecional inteligente (vence a versão com updatedAt mais recente)
  async function syncAllCharacters(localList) {
    if (!isAvailable() || !currentUser || !navigator.onLine) {
      return { merged: localList, synced: false };
    }
    try {
      const snap = await collectionRef(currentUser.uid).get();
      const cloudMap = new Map();
      snap.forEach((doc) => {
        const data = doc.data();
        if (data && data.id) cloudMap.set(data.id, data);
      });

      const localMap = new Map();
      (localList || []).forEach((c) => {
        if (c && c.id) localMap.set(c.id, c);
      });

      const mergedMap = new Map();
      const toPush = [];

      const allIds = new Set([...cloudMap.keys(), ...localMap.keys()]);
      allIds.forEach((id) => {
        const loc = localMap.get(id);
        const cld = cloudMap.get(id);
        if (loc && !cld) {
          mergedMap.set(id, loc);
          toPush.push(loc);
        } else if (!loc && cld) {
          mergedMap.set(id, cld);
        } else {
          const locTs = Number(loc.updatedAt || 0);
          const cldTs = Number(cld.updatedAt || 0);
          if (locTs > cldTs) {
            mergedMap.set(id, loc);
            toPush.push(loc);
          } else {
            mergedMap.set(id, cld);
          }
        }
      });

      if (toPush.length > 0) {
        const batch = db.batch();
        const ref = collectionRef(currentUser.uid);
        toPush.forEach((charObj) => {
          batch.set(ref.doc(charObj.id), JSON.parse(JSON.stringify(charObj)), { merge: true });
        });
        await batch.commit();
      }

      const merged = Array.from(mergedMap.values()).sort(
        (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
      );
      return { merged, synced: true, pushed: toPush.length, pulled: cloudMap.size };
    } catch (err) {
      console.warn("[Firebase] Erro na sincronização:", err);
      return { merged: localList, synced: false, error: err.message };
    }
  }

  window.DH_FIREBASE = {
    init,
    isAvailable,
    onAuthChange,
    signInWithGoogle,
    signOut,
    getUser,
    saveCharacter,
    deleteCharacter,
    syncAllCharacters
  };
})();