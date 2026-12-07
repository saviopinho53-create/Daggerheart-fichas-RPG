// Daggerheart PWA — Integração Firebase (Google Auth + Firestore Sync + Mesa & Feed ao Vivo)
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
    if (initialized) callback(currentUser);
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

  // =========================================================================
  // BIBLIOTECA DE FICHAS DO USUÁRIO
  // =========================================================================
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

  // =========================================================================
  // MODO MESA / CAMPANHA + FEED DE ROLAGENS EM TEMPO REAL
  // =========================================================================
  function generateCampaignCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "DH-";
    for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  async function createCampaign(name) {
    if (!isAvailable() || !currentUser || !navigator.onLine) {
      throw new Error("Entre com o Google e esteja online para criar uma mesa compartilhada.");
    }
    const code = generateCampaignCode();
    const docData = {
      code,
      name: (name || "Nova Campanha").trim(),
      gmUid: currentUser.uid,
      gmName: currentUser.displayName || currentUser.email || "Mestre",
      fearPool: 2,
      countdowns: [],
      encounter: [],
      activeEnvironmentId: "",
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    await db.collection("campaigns").doc(code).set(docData);
    return docData;
  }

  async function getCampaign(code) {
    if (!isAvailable() || !currentUser || !navigator.onLine) {
      throw new Error("Entre com o Google e esteja online para entrar em uma mesa.");
    }
    const clean = String(code || "").trim().toUpperCase();
    const snap = await db.collection("campaigns").doc(clean).get();
    if (!snap.exists) throw new Error(`Mesa "${clean}" não encontrada.`);
    return snap.data();
  }

  async function updateCampaignState(code, patch) {
    if (!isAvailable() || !currentUser || !navigator.onLine) return false;
    const clean = String(code || "").trim().toUpperCase();
    await db.collection("campaigns").doc(clean).set(
      Object.assign({}, patch, { updatedAt: Date.now() }),
      { merge: true }
    );
    return true;
  }

  async function pushMemberStatus(code, memberPayload) {
    if (!isAvailable() || !currentUser || !navigator.onLine || !code) return false;
    try {
      const clean = String(code).trim().toUpperCase();
      const payload = Object.assign({}, JSON.parse(JSON.stringify(memberPayload)), {
        uid: currentUser.uid,
        playerName: currentUser.displayName || currentUser.email || "Jogador",
        updatedAt: Date.now()
      });
      await db.collection("campaigns").doc(clean).collection("members").doc(currentUser.uid).set(payload, { merge: true });
      return true;
    } catch (err) {
      console.warn("[Firebase] Erro ao enviar status à mesa:", err);
      return false;
    }
  }

  async function pushCampaignRoll(code, rollObj) {
    if (!isAvailable() || !currentUser || !navigator.onLine || !code) return false;
    try {
      const clean = String(code).trim().toUpperCase();
      const payload = Object.assign({}, rollObj, {
        uid: currentUser.uid,
        playerName: currentUser.displayName || currentUser.email || "Jogador",
        ts: Date.now()
      });
      await db.collection("campaigns").doc(clean).collection("rolls").add(payload);
      return true;
    } catch (err) {
      console.warn("[Firebase] Erro ao enviar rolagem:", err);
      return false;
    }
  }

  async function removeMemberFromCampaign(code) {
    if (!isAvailable() || !currentUser || !navigator.onLine || !code) return;
    const clean = String(code).trim().toUpperCase();
    try {
      await db.collection("campaigns").doc(clean).collection("members").doc(currentUser.uid).delete();
    } catch (_) {}
  }

  function subscribeCampaign(code, onCampaignUpdate, onMembersUpdate, onRollsUpdate) {
    if (!isAvailable() || !currentUser || !code) return () => {};
    const clean = String(code).trim().toUpperCase();
    const unsub1 = db.collection("campaigns").doc(clean).onSnapshot(
      (doc) => onCampaignUpdate(doc.exists ? doc.data() : null),
      (err) => console.warn("[Campaign listener]", err)
    );
    const unsub2 = db.collection("campaigns").doc(clean).collection("members").onSnapshot(
      (snap) => {
        const list = [];
        snap.forEach((d) => list.push(d.data()));
        list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        onMembersUpdate(list);
      },
      (err) => console.warn("[Members listener]", err)
    );
    const unsub3 = db.collection("campaigns").doc(clean).collection("rolls")
      .orderBy("ts", "desc")
      .limit(20)
      .onSnapshot(
        (snap) => {
          const list = [];
          snap.forEach((d) => list.push(Object.assign({ id: d.id }, d.data())));
          if (onRollsUpdate) onRollsUpdate(list);
        },
        (err) => console.warn("[Rolls listener]", err)
      );
    return () => {
      try { unsub1(); } catch (_) {}
      try { unsub2(); } catch (_) {}
      try { unsub3(); } catch (_) {}
    };
  }


  // =========================================================================
  // SINCRONIZAÇÃO DO BESTIÁRIO HOMEBREW DO USUÁRIO
  // =========================================================================
  function hbAdvRef(uid) {
    return db.collection("users").doc(uid).collection("homebrewAdversaries");
  }

  async function saveHomebrewAdversary(adv) {
    if (!isAvailable() || !currentUser || !navigator.onLine || !adv || !adv.id) return false;
    try {
      const payload = Object.assign({}, JSON.parse(JSON.stringify(adv)), { updatedAt: adv.updatedAt || Date.now() });
      await hbAdvRef(currentUser.uid).doc(adv.id).set(payload, { merge: true });
      return true;
    } catch (_) { return false; }
  }

  async function deleteHomebrewAdversary(advId) {
    if (!isAvailable() || !currentUser || !navigator.onLine || !advId) return false;
    try { await hbAdvRef(currentUser.uid).doc(advId).delete(); return true; }
    catch (_) { return false; }
  }

  async function syncHomebrewAdversaries(localList) {
    if (!isAvailable() || !currentUser || !navigator.onLine) return { merged: localList, synced: false };
    try {
      const snap = await hbAdvRef(currentUser.uid).get();
      const map = new Map();
      snap.forEach((d) => { const v = d.data(); if (v && v.id) map.set(v.id, v); });
      const toPush = [];
      (localList || []).forEach((loc) => {
        if (!loc || !loc.id) return;
        const cld = map.get(loc.id);
        if (!cld || Number(loc.updatedAt || 0) > Number(cld.updatedAt || 0)) {
          map.set(loc.id, loc);
          toPush.push(loc);
        }
      });
      if (toPush.length) {
        const batch = db.batch();
        const ref = hbAdvRef(currentUser.uid);
        toPush.forEach((a) => batch.set(ref.doc(a.id), JSON.parse(JSON.stringify(a)), { merge: true }));
        await batch.commit();
      }
      return { merged: Array.from(map.values()), synced: true };
    } catch (_) { return { merged: localList, synced: false }; }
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
    syncAllCharacters,
    createCampaign,
    getCampaign,
    updateCampaignState,
    pushMemberStatus,
    pushCampaignRoll,
    removeMemberFromCampaign,
    subscribeCampaign,
    saveHomebrewAdversary,
    deleteHomebrewAdversary,
    syncHomebrewAdversaries
  };
})();
