/* ==========================================================================
   DAGGERHEART — APP CONTROLLER (PWA OFFLINE-FIRST + FIREBASE + MESA AO VIVO)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.DH_DATA;
  const FB = window.DH_FIREBASE;
  const STORAGE_KEY = "daggerheart_library_v1";
  const THEME_KEY = "daggerheart_theme_v1";
  const CAMPAIGN_LOCAL_KEY = "daggerheart_campaign_local_v1";
  const SOUND_KEY = "daggerheart_sound_v1";
  const HOMEBREW_ADV_KEY = "daggerheart_homebrew_advs_v1";

  const state = {
    view: "library", // "library" | "wizard" | "sheet" | "campaign"
    characters: [],
    activeId: null,
    activeTab: "combate",
    search: "",
    filterClass: "",
    wizard: null,
    rollLog: [],
    deferredInstallPrompt: null,
    diceOpen: false,
    diceSelectedAttr: "agilidade",
    // Modo Mesa / Campanha
    campaignCode: "",
    campaignData: null,
    campaignMembers: [],
    campaignRolls: [],
    soundEnabled: true,
    homebrewAdversaries: [],
    undoStack: [],
    campaignLinkedCharId: "",
    campaignUnsub: null,
    localGm: { fearPool: 2, countdowns: [], encounter: [], activeEnvironmentId: "", playerCount: 4, gmNotes: "", publicBoard: "", sessionLog: [], spotlightUid: "", spotlightCounts: {} }
  };

  // =========================================================================
  // UTILITÁRIOS
  // =========================================================================
  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uid() {
    return "dh_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function fmtMod(n) {
    const v = Number(n || 0);
    return v >= 0 ? "+" + v : String(v);
  }

  function rollDie(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  function getTier(level) {
    const lv = Number(level || 1);
    if (lv >= 8) return 4;
    if (lv >= 5) return 3;
    if (lv >= 2) return 2;
    return 1;
  }

  function getClassById(id) {
    return DATA.classes.find((c) => c.id === id) || DATA.classes[0];
  }

  function getSubclassById(cls, subId) {
    if (!cls) return null;
    return cls.subclasses.find((s) => s.id === subId) || cls.subclasses[0];
  }

  function getAncestryById(id) {
    return DATA.ancestries.find((a) => a.id === id) || DATA.ancestries[0];
  }

  function getCommunityById(id) {
    return DATA.communities.find((c) => c.id === id) || DATA.communities[0];
  }

  function getAllPrimaryWeapons(char) {
    return [...DATA.weaponsPrimary, ...((char && char.customWeaponsPrimary) || [])];
  }

  function getAllSecondaryWeapons(char) {
    return [...DATA.weaponsSecondary, ...((char && char.customWeaponsSecondary) || [])];
  }

  function getAllArmors(char) {
    return [...DATA.armors, ...((char && char.customArmors) || [])];
  }

  function getWeaponPrimary(id, char) {
    return getAllPrimaryWeapons(char).find((w) => w.id === id) || null;
  }

  function getWeaponSecondary(id, char) {
    return getAllSecondaryWeapons(char).find((w) => w.id === id) || null;
  }

  function getArmor(id, char) {
    return getAllArmors(char).find((a) => a.id === id) || DATA.armors[0];
  }

  function getCardById(id, char = null) {
    const c = char || getActiveChar();
    const custom = (c && c.customCards) || [];
    return DATA.domainCards.find((x) => x.id === id) || custom.find((x) => x.id === id) || null;
  }

  function attrKeyFromLabel(label) {
    const found = DATA.attributes.find((a) => a.label.toLowerCase() === String(label || "").toLowerCase());
    return found ? found.key : "agilidade";
  }

  function toast(msg) {
    const box = $("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3300);
  }

  function slugify(s) {
    return (s || "ficha").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "ficha";
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Compressão local de retrato em 160x160 JPEG (~12 KB) para 100% offline + Firestore leve
  function compressAvatarFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Falha ao ler imagem."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Imagem inválida."));
        img.onload = () => {
          const size = 160;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // =========================================================================
  // TEMA OBSIDIANA / PERGAMINHO CLARO
  // =========================================================================
  function applyTheme(theme) {
    const isLight = theme === "light";
    if (isLight) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");

    const btn = $("btn-toggle-theme");
    if (btn) btn.textContent = isLight ? "🌙 Obsidiana" : "☀ Pergaminho";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isLight ? "#f5efe2" : "#0d0f17");
  }


  // =========================================================================
  // EFEITOS SONOROS SINTETIZADOS (WEB AUDIO API — 100% OFFLINE)
  // =========================================================================
  let audioCtx = null;
  function initSound() {
    state.soundEnabled = localStorage.getItem(SOUND_KEY) !== "off";
    const btn = $("btn-toggle-sound");
    if (btn) {
      btn.textContent = state.soundEnabled ? "🔊" : "🔇";
      btn.addEventListener("click", () => {
        state.soundEnabled = !state.soundEnabled;
        localStorage.setItem(SOUND_KEY, state.soundEnabled ? "on" : "off");
        btn.textContent = state.soundEnabled ? "🔊" : "🔇";
        if (state.soundEnabled) playSound("hope");
      });
    }
  }

  function playSound(kind) {
    if (!state.soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      const beep = (freq, start, dur, type = "sine", vol = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(vol, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur);
      };

      if (kind === "crit") { beep(523, 0, 0.14, "triangle", 0.11); beep(659, 0.08, 0.16, "triangle", 0.11); beep(1046, 0.16, 0.3, "sine", 0.12); }
      else if (kind === "hope") { beep(440, 0, 0.12, "sine", 0.08); beep(659, 0.09, 0.2, "sine", 0.09); }
      else if (kind === "fear") { beep(246, 0, 0.15, "sawtooth", 0.05); beep(185, 0.1, 0.25, "triangle", 0.07); }
      else if (kind === "damage") { beep(140, 0, 0.18, "sawtooth", 0.07); }
      else if (kind === "heal") { beep(392, 0, 0.12, "sine", 0.07); beep(523, 0.09, 0.18, "sine", 0.08); }
      else { beep(320, 0, 0.07, "triangle", 0.06); beep(420, 0.05, 0.09, "triangle", 0.06); }
    } catch (_) {}
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(saved);
    $("btn-toggle-theme").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(cur === "light" ? "dark" : "light");
    });
  }

  // =========================================================================
  // CÁLCULOS DERIVADOS DA FICHA
  // =========================================================================
  function computeStats(char) {
    const cls = getClassById(char.classId);
    const sub = getSubclassById(cls, char.subclassId);
    const multiCls = char.multiclassId ? getClassById(char.multiclassId) : null;
    const anc1 = getAncestryById(char.ancestryId);
    const anc2 = char.mixedAncestry ? getAncestryById(char.ancestry2Id) : anc1;
    const armor = getArmor(char.armorId, char);
    const wp = getWeaponPrimary(char.primaryWeaponId, char);
    const ws = getWeaponSecondary(char.secondaryWeaponId, char);
    const level = Number(char.level || 1);
    const tier = getTier(level);

    const ancF1 = anc1.f1;
    const ancF2 = anc2.f2;

    let bonusHp = Number(char.bonusHp || 0);
    let bonusStress = Number(char.bonusStress || 0);
    let bonusEvasion = Number(char.bonusEvasion || 0);
    let bonusThresholds = 0;

    if (ancF1.bonus && ancF1.bonus.hp) bonusHp += ancF1.bonus.hp;
    if (ancF1.bonus && ancF1.bonus.stress) bonusStress += ancF1.bonus.stress;
    if (ancF2.bonus && ancF2.bonus.evasion) bonusEvasion += ancF2.bonus.evasion;
    if (ancF1.bonus && ancF1.bonus.thresholdProf) bonusThresholds += Number(char.proficiency || 1);

    if (sub.id === "discipulo_guerra") bonusHp += 1;
    if (sub.id === "vingador") bonusStress += 1;
    if (sub.id === "baluarte") {
      bonusThresholds += char.subclassTier === "maestria" ? 3 : char.subclassTier === "especializacao" ? 2 : 1;
    }

    let equipEvasionMod = Number(armor.evasionMod || 0);
    if (wp && /–1 em Evasão|-1 em Evasão/i.test(wp.feature)) equipEvasionMod -= 1;
    if (ws && ws.evasionMod) equipEvasionMod += ws.evasionMod;

    const maxHp = cls.hp + bonusHp;
    const maxStress = 6 + bonusStress;
    const maxArmor = (armor.score || 0) + (ws && ws.armorBonus ? ws.armorBonus : 0) + Number(char.bonusArmor || 0);
    const evasion = cls.evasion + bonusEvasion + equipEvasionMod;

    let majorThreshold = armor.id === "arm_sem" ? level : armor.major + level;
    let severeThreshold = armor.id === "arm_sem" ? level * 2 : armor.severe + level;
    majorThreshold += bonusThresholds;
    severeThreshold += bonusThresholds;
    if (sub.id === "sentinela_alada" && char.subclassTier === "maestria") severeThreshold += 4;

    const allowedDomains = [...cls.domains];
    if (char.multiclassDomain && !allowedDomains.includes(char.multiclassDomain)) {
      allowedDomains.push(char.multiclassDomain);
    }

    const maxHope = Math.max(0, 6 - Number(char.scars || 0));

    return {
      cls, sub, multiCls, anc1, anc2, ancF1, ancF2,
      comm: getCommunityById(char.communityId),
      armor, wp, ws, level, tier,
      maxHp, maxStress, maxArmor, evasion,
      majorThreshold, severeThreshold,
      allowedDomains, maxHope
    };
  }

  // =========================================================================
  // PERSISTÊNCIA LOCAL + SINCRONIZAÇÃO FIREBASE + CAMPANHA AO VIVO
  // =========================================================================
  function loadLocalData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) state.characters = parsed;
      }
    } catch (_) { state.characters = []; }

    try {
      const campRaw = localStorage.getItem(CAMPAIGN_LOCAL_KEY);
      if (campRaw) {
        const p = JSON.parse(campRaw);
        if (p.localGm) state.localGm = p.localGm;
        if (p.campaignCode) state.campaignCode = p.campaignCode;
        if (p.campaignLinkedCharId) state.campaignLinkedCharId = p.campaignLinkedCharId;
      }
    } catch (_) {}
    try {
      const hbRaw = localStorage.getItem(HOMEBREW_ADV_KEY);
      if (hbRaw) {
        const arr = JSON.parse(hbRaw);
        if (Array.isArray(arr)) state.homebrewAdversaries = arr;
      }
    } catch (_) {}
  }

  function saveHomebrewAdversaries() {
    try { localStorage.setItem(HOMEBREW_ADV_KEY, JSON.stringify(state.homebrewAdversaries)); } catch (_) {}
  }

  function saveLocalLibrary() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.characters));
    } catch (_) {
      toast("Atenção: armazenamento local cheio.");
    }
  }

  function saveCampaignLocalState() {
    try {
      localStorage.setItem(
        CAMPAIGN_LOCAL_KEY,
        JSON.stringify({
          localGm: state.localGm,
          campaignCode: state.campaignCode,
          campaignLinkedCharId: state.campaignLinkedCharId
        })
      );
    } catch (_) {}
  }

  function saveCharacter(charObj, silent = false, skipUndo = false) {
    const idx = state.characters.findIndex((c) => c.id === charObj.id);
    if (!skipUndo && idx >= 0 && state.activeId === charObj.id) {
      const prevStr = JSON.stringify(state.characters[idx]);
      const nextStr = JSON.stringify(charObj);
      if (prevStr !== nextStr) {
        state.undoStack.push(prevStr);
        if (state.undoStack.length > 15) state.undoStack.shift();
      }
    }
    charObj.updatedAt = Date.now();
    if (idx >= 0) state.characters[idx] = charObj;
    else state.characters.unshift(charObj);

    saveLocalLibrary();
    if (FB && FB.getUser() && navigator.onLine) {
      FB.saveCharacter(charObj).then((res) => {
        if (res.synced && !silent) updateNetStatus();
      });
      if (state.campaignCode && state.campaignLinkedCharId === charObj.id) {
        pushCharToCampaign(charObj);
      }
    }
  }

  function pushCharToCampaign(charObj, lastRollText = null) {
    if (!FB || !FB.getUser() || !navigator.onLine || !state.campaignCode || !charObj) return;
    const st = computeStats(charObj);
    const payload = {
      charId: charObj.id,
      name: charObj.name,
      className: `${st.cls.name}${st.multiCls ? " / " + st.multiCls.name : ""}`,
      subclassName: st.sub.name,
      level: st.level,
      tier: st.tier,
      evasion: st.evasion,
      hpMarked: charObj.hpMarked || 0,
      maxHp: st.maxHp,
      stressMarked: charObj.stressMarked || 0,
      maxStress: st.maxStress,
      armorMarked: charObj.armorMarked || 0,
      maxArmor: st.maxArmor,
      hope: charObj.hope ?? 2,
      maxHope: st.maxHope,
      conditions: charObj.conditions || [],
      avatar: charObj.avatar || "",
      dom1: DATA.domains[st.cls.domains[0]].color,
      dom2: DATA.domains[st.cls.domains[1]].color
    };
    if (lastRollText) payload.lastRoll = lastRollText;
    FB.pushMemberStatus(state.campaignCode, payload);
  }

  function deleteCharacter(charId) {
    state.characters = state.characters.filter((c) => c.id !== charId);
    saveLocalLibrary();
    if (FB && FB.getUser() && navigator.onLine) FB.deleteCharacter(charId);
    if (state.activeId === charId) {
      state.activeId = null;
      showView("library");
    } else {
      renderLibrary();
    }
    toast("Ficha excluída.");
  }

  async function syncWithCloud(showFeedback = false) {
    if (!FB || !FB.getUser() || !navigator.onLine) return;
    setNetStatus("syncing");
    const res = await FB.syncAllCharacters(state.characters);
    if (res.synced) {
      state.characters = res.merged;
      saveLocalLibrary();
      if (state.view === "library") renderLibrary();
      else if (state.view === "sheet") renderSheet();
      const hbRes = await FB.syncHomebrewAdversaries(state.homebrewAdversaries);
      if (hbRes.synced) { state.homebrewAdversaries = hbRes.merged; saveHomebrewAdversaries(); }
      if (showFeedback) toast("Fichas e Bestiário Homebrew sincronizados!");
    } else if (showFeedback) {
      toast("Não foi possível sincronizar agora. Dados mantidos localmente.");
    }
    updateNetStatus();
  }

  // =========================================================================
  // REDE, AUTH GOOGLE & PWA
  // =========================================================================
  function setNetStatus(mode) {
    const pill = $("net-status");
    if (!pill) return;
    pill.className = "status-pill";
    if (mode === "syncing") {
      pill.classList.add("status-syncing");
      pill.textContent = "↻ Sincronizando...";
    } else if (!navigator.onLine) {
      pill.classList.add("status-offline");
      pill.textContent = "● Offline (Local)";
    } else if (FB && FB.getUser()) {
      pill.classList.add("status-online");
      pill.textContent = "● Nuvem Ativa";
    } else {
      pill.classList.add("status-online");
      pill.textContent = "● Online (Local)";
    }
  }

  function updateNetStatus() { setNetStatus("auto"); }

  function renderAuthArea(user) {
    const area = $("auth-area");
    const syncBtn = $("btn-sync-now");
    if (!area) return;

    if (user) {
      const photo = user.photoURL
        ? `<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`
        : `<span>✦</span>`;
      const name = (user.displayName || user.email || "Jogador").split(" ")[0];
      area.innerHTML = `
        <span class="user-chip">${photo}<span>${esc(name)}</span></span>
        <button id="btn-google-logout" class="btn btn-ghost btn-sm">Sair</button>
      `;
      $("btn-google-logout").addEventListener("click", async () => {
        unsubscribeActiveCampaign();
        await FB.signOut();
        toast("Desconectado. Suas fichas continuam salvas localmente.");
      });
      if (syncBtn) syncBtn.classList.remove("hidden");
    } else {
      area.innerHTML = `<button id="btn-google-login" class="btn btn-gold-outline btn-sm">Entrar com Google</button>`;
      $("btn-google-login").addEventListener("click", async () => {
        try { await FB.signInWithGoogle(); }
        catch (err) { toast(err.message || "Não foi possível entrar com Google."); }
      });
      if (syncBtn) syncBtn.classList.add("hidden");
    }
    updateNetStatus();
    if (state.view === "campaign") renderCampaignView();
  }

  function registerPWA() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").then((reg) => {
        const showUpdate = (worker) => {
          const banner = $("pwa-update-banner");
          if (!banner) return;
          banner.classList.remove("hidden");
          $("btn-pwa-reload").onclick = () => {
            worker.postMessage({ type: "SKIP_WAITING" });
          };
        };
        if (reg.waiting) showUpdate(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdate(nw);
          });
        });
      }).catch(() => {});
      let refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!refreshing) { refreshing = true; window.location.reload(); }
      });
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      $("btn-install-pwa").classList.remove("hidden");
    });
    $("btn-install-pwa").addEventListener("click", async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      $("btn-install-pwa").classList.add("hidden");
    });
  }

  // =========================================================================
  // NAVEGAÇÃO ENTRE VIEWS
  // =========================================================================
  function showView(name) {
    state.view = name;
    ["library", "wizard", "sheet", "campaign"].forEach((v) => {
      const el = $("view-" + v);
      if (!el) return;
      if (v === name) { el.classList.remove("hidden"); el.classList.add("active"); }
      else { el.classList.add("hidden"); el.classList.remove("active"); }
    });

    $("btn-nav-library").classList.toggle("nav-active", name === "library" || name === "sheet" || name === "wizard");
    $("btn-nav-campaign").classList.toggle("nav-active", name === "campaign");

    if (name === "sheet") { $("fab-dice").classList.remove("hidden"); $("mobile-bottom-nav").classList.remove("hidden"); }
    else { $("fab-dice").classList.add("hidden"); $("mobile-bottom-nav").classList.add("hidden"); closeDiceDrawer(); }

    if (name === "library") renderLibrary();
    if (name === "wizard") renderWizard();
    if (name === "sheet") renderSheet();
    if (name === "campaign") renderCampaignView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // VIEW 1: BIBLIOTECA DE FICHAS
  // =========================================================================
  function populateClassFilter() {
    const sel = $("lib-filter-class");
    DATA.classes.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      sel.appendChild(opt);
    });
  }

  function renderLibrary() {
    const grid = $("library-grid");
    const empty = $("library-empty");
    const q = state.search.trim().toLowerCase();
    const clsFilter = state.filterClass;

    const list = state.characters
      .slice()
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .filter((c) => {
        if (clsFilter && c.classId !== clsFilter) return false;
        if (!q) return true;
        const st = computeStats(c);
        const hay = `${c.name} ${st.cls.name} ${st.sub.name} ${st.anc1.name} ${st.comm.name}`.toLowerCase();
        return hay.includes(q);
      });

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    grid.innerHTML = list
      .map((c) => {
        const st = computeStats(c);
        const dom1 = DATA.domains[st.cls.domains[0]];
        const dom2 = DATA.domains[st.cls.domains[1]];
        const heritage = c.mixedAncestry ? `${st.anc1.name} / ${st.anc2.name}` : st.anc1.name;
        const monogram = (c.name || "?").trim().charAt(0).toUpperCase() || "✦";
        const avatarHtml = c.avatar ? `<img src="${c.avatar}" alt="">` : esc(monogram);

        return `
        <article class="char-card" style="--card-accent:${dom1.color};--card-accent-2:${dom2.color}">
          <div>
            <div class="char-card-top">
              <div class="char-card-id-wrap">
                <div class="char-monogram" aria-hidden="true">${avatarHtml}</div>
                <div style="min-width:0">
                  <h3 class="char-card-title">${esc(c.name || "Sem Nome")}</h3>
                  <div class="char-card-sub">${esc(st.cls.name)}${st.multiCls ? " / " + esc(st.multiCls.name) : ""} • ${esc(st.sub.name)}</div>
                </div>
              </div>
              <span class="badge badge-gold">Nv. ${st.level} · P${st.tier}</span>
            </div>
            <div class="small muted">${esc(heritage)} • ${esc(st.comm.name)}</div>
            <div class="char-card-meta">
              ${st.allowedDomains.map((dn) => {
                const d = DATA.domains[dn];
                return `<span class="badge badge-domain" style="background:${d.color}">${d.icon} ${d.id}</span>`;
              }).join("")}
            </div>
            <div class="char-card-stats">
              <div><span>Evasão</span><strong>${st.evasion}</strong></div>
              <div><span>PV</span><strong>${st.maxHp - (c.hpMarked || 0)}/${st.maxHp}</strong></div>
              <div><span>PF</span><strong>${c.stressMarked || 0}/${st.maxStress}</strong></div>
              <div><span>Esp.</span><strong>${c.hope ?? 2}/${st.maxHope}</strong></div>
            </div>
          </div>
          <div class="char-card-actions">
            <button class="btn btn-primary btn-sm btn-open" data-action="open" data-id="${c.id}">Abrir Ficha</button>
            <button class="btn btn-ghost btn-sm" data-action="dup" data-id="${c.id}" title="Duplicar ficha">❐</button>
            <button class="btn btn-ghost btn-sm" data-action="export" data-id="${c.id}" title="Exportar JSON">↓</button>
            <button class="btn btn-danger btn-sm" data-action="del" data-id="${c.id}" title="Excluir ficha">🗑</button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const act = btn.dataset.action;
        const target = state.characters.find((x) => x.id === id);
        if (!target) return;

        if (act === "open") {
          state.activeId = id;
          state.undoStack = [];
          state.activeTab = "combate";
          showView("sheet");
        } else if (act === "dup") {
          const copy = JSON.parse(JSON.stringify(target));
          copy.id = uid();
          copy.name = (copy.name || "Personagem") + " (Cópia)";
          saveCharacter(copy);
          renderLibrary();
          toast("Ficha duplicada!");
        } else if (act === "export") {
          downloadJson(target, `daggerheart-${slugify(target.name)}.json`);
        } else if (act === "del") {
          openModal(
            "Excluir Ficha",
            `<p>Deseja excluir permanentemente <strong>${esc(target.name)}</strong>?</p>`,
            `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
             <button class="btn btn-danger" id="confirm-del-btn">Excluir</button>`
          );
          $("confirm-del-btn").addEventListener("click", () => {
            closeModal();
            deleteCharacter(id);
          });
        }
      });
    });
  }

  function createBlankCharacter(overrides = {}) {
    const cls = getClassById(overrides.classId || "guerreiro");
    const sub = getSubclassById(cls, overrides.subclassId);
    return Object.assign(
      {
        id: uid(),
        name: "Novo Aventureiro",
        pronouns: "",
        avatar: "",
        level: 1,
        proficiency: 1,
        classId: cls.id,
        subclassId: sub.id,
        subclassTier: "fundamental",
        multiclassId: "",
        multiclassDomain: "",
        ancestryId: "humano",
        mixedAncestry: false,
        ancestry2Id: "elfo",
        communityId: "nomade",
        attrs: { ...cls.suggestedStats },
        markedAttrs: [],
        hpMarked: 0,
        stressMarked: 0,
        armorMarked: 0,
        hope: 2,
        scars: 0,
        bonusHp: 0,
        bonusStress: 0,
        bonusEvasion: 0,
        bonusArmor: 0,
        conditions: [],
        primaryWeaponId: "wp_espada_longa_1",
        secondaryWeaponId: "",
        armorId: "arm_couro_1",
        customWeaponsPrimary: [],
        customWeaponsSecondary: [],
        customArmors: [],
        gold: { punhados: 1, bolsas: 0, baus: 0 },
        experiences: [
          { name: "Sobrevivente dos Ermos", value: 2 },
          { name: "Olhar Atento", value: 2 }
        ],
        cardsHand: [],
        cardsVault: [],
        items: [
          { id: uid(), name: "Poção de Vida Menor", qty: 1, type: "Consumível", desc: "Recupere 1d4 PV" },
          { id: uid(), name: "Tocha e 15m de corda", qty: 1, type: "Equipamento", desc: "Suprimentos básicos de viagem" },
          { id: uid(), name: cls.classItems, qty: 1, type: "Equipamento", desc: "Item inicial de classe" }
        ],
        inventory: "",
        background: "",
        connections: "",
        notes: "",
        // Extras de classe
        prayerDice: [],
        slayerDice: 0,
        tideTokens: 0,
        strangePattern: 7,
        unstoppableActive: false,
        unstoppableDie: 1,
        rangerFocus: "",
        activeBeastform: "",
        companion: {
          name: "Companheiro",
          species: "Lobo / Falcão",
          evasion: 10,
          stressMarked: 0,
          maxStress: 3,
          damageDie: "d6",
          range: "Corpo a corpo",
          exp1: { name: "Rastrear", value: 2 },
          exp2: { name: "Intimidar", value: 2 },
          notes: ""
        },
        createdAt: Date.now(),
        updatedAt: Date.now()
      },
      overrides
    );
  }

  // =========================================================================
  // VIEW 2: CRIADOR GUIADO (WIZARD 7 PASSOS)
  // =========================================================================
  const WIZARD_STEPS = [
    "1. Classe", "2. Herança", "3. Atributos", "4. Equipamento", "5. Experiências", "6. Cartas", "7. Revisão"
  ];

  function startWizard() {
    const cls = DATA.classes[0];
    state.wizard = {
      step: 0,
      name: "",
      pronouns: "",
      classId: cls.id,
      subclassId: cls.subclasses[0].id,
      ancestryId: "humano",
      mixedAncestry: false,
      ancestry2Id: "elfo",
      communityId: "nomade",
      attrs: { ...cls.suggestedStats },
      primaryWeaponId: "wp_rapieira_1",
      secondaryWeaponId: "",
      armorId: "arm_gibao_1",
      startingPotion: "Poção de Vida Menor",
      exp1Name: "",
      exp2Name: "",
      selectedCards: []
    };
    showView("wizard");
  }

  function renderWizard() {
    const w = state.wizard;
    if (!w) return;

    $("wizard-step-counter").textContent = `Passo ${w.step + 1} de ${WIZARD_STEPS.length}`;
    $("wizard-stepper").innerHTML = WIZARD_STEPS.map(
      (label, i) => `<button class="step-pill ${i === w.step ? "active" : i < w.step ? "done" : ""}" data-step="${i}">${label}</button>`
    ).join("");
    $("wizard-stepper").querySelectorAll(".step-pill").forEach((b) => {
      b.addEventListener("click", () => { w.step = Number(b.dataset.step); renderWizard(); });
    });

    $("btn-wizard-prev").disabled = w.step === 0;
    $("btn-wizard-next").textContent = w.step === WIZARD_STEPS.length - 1 ? "✦ Criar Ficha" : "Próximo →";
    $("wizard-validation-msg").textContent = "";

    const body = $("wizard-body");
    const cls = getClassById(w.classId);

    if (w.step === 0) {
      body.innerHTML = `
        <div class="form-grid-2">
          <div><label class="field-label">Nome do Personagem *</label><input type="text" id="wiz-name" value="${esc(w.name)}" placeholder="Ex: Kaelen, Lyra, Thorne..."></div>
          <div><label class="field-label">Pronomes / Gênero (opcional)</label><input type="text" id="wiz-pronouns" value="${esc(w.pronouns)}" placeholder="Ex: ele/dele, ela/dela"></div>
        </div>
        <h3 style="margin:18px 0 6px;color:var(--gold-bright)">Escolha sua Classe</h3>
        <div class="select-grid">
          ${DATA.classes.map((c) => {
            const d1 = DATA.domains[c.domains[0]], d2 = DATA.domains[c.domains[1]];
            return `<div class="choice-card ${c.id === w.classId ? "selected" : ""}" data-cls="${c.id}">
              <h4>${esc(c.name)}</h4>
              <p>Evasão ${c.evasion} · PV ${c.hp}</p>
              <div style="display:flex;gap:4px;margin-top:6px;flex-wrap:wrap">
                <span class="badge badge-domain" style="background:${d1.color}">${d1.id}</span>
                <span class="badge badge-domain" style="background:${d2.color}">${d2.id}</span>
              </div>
            </div>`;
          }).join("")}
        </div>
        <h3 style="margin:18px 0 6px;color:var(--gold-bright)">Subclasse de ${esc(cls.name)}</h3>
        <div class="form-grid-2">
          ${cls.subclasses.map((s) => `
            <div class="choice-card ${s.id === w.subclassId ? "selected" : ""}" data-sub="${s.id}">
              <h4>${esc(s.name)} ${s.spellcast ? `<span class="badge badge-hope">Conj.: ${esc(s.spellcast)}</span>` : ""}</h4>
              <p>${esc(s.summary)}</p>
              <p style="margin-top:8px;color:var(--text-soft)"><strong>Fundamental:</strong> ${esc(s.fundamental)}</p>
            </div>`).join("")}
        </div>
        <div class="preview-box">
          <h4>Habilidades de ${esc(cls.name)}</h4>
          <p class="small"><strong>Habilidade de Esperança (${cls.hopeFeature.name}):</strong> ${esc(cls.hopeFeature.desc)}</p>
          ${cls.classFeatures.map((f) => `<p class="small"><strong>${esc(f.name)}:</strong> ${esc(f.desc)}</p>`).join("")}
        </div>`;

      $("wiz-name").addEventListener("input", (e) => (w.name = e.target.value));
      $("wiz-pronouns").addEventListener("input", (e) => (w.pronouns = e.target.value));
      body.querySelectorAll("[data-cls]").forEach((el) => el.addEventListener("click", () => {
        w.classId = el.dataset.cls;
        const nc = getClassById(w.classId);
        w.subclassId = nc.subclasses[0].id;
        w.attrs = { ...nc.suggestedStats };
        w.selectedCards = [];
        renderWizard();
      }));
      body.querySelectorAll("[data-sub]").forEach((el) => el.addEventListener("click", () => {
        w.subclassId = el.dataset.sub;
        renderWizard();
      }));
    } else if (w.step === 1) {
      const a1 = getAncestryById(w.ancestryId);
      const a2 = w.mixedAncestry ? getAncestryById(w.ancestry2Id) : a1;
      const cm = getCommunityById(w.communityId);

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <h3 style="margin:0;color:var(--gold-bright)">Ancestralidade</h3>
          <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem">
            <input type="checkbox" id="wiz-mixed" ${w.mixedAncestry ? "checked" : ""}>
            <span>Usar <strong>Ancestralidade Mista</strong> (1ª habilidade de uma + 2ª de outra)</span>
          </label>
        </div>
        <div class="form-grid-2" style="margin-top:12px">
          <div>
            <label class="field-label">${w.mixedAncestry ? "Ancestralidade 1 (1ª Habilidade)" : "Escolha a Ancestralidade"}</label>
            <select id="wiz-anc1">${DATA.ancestries.map((a) => `<option value="${a.id}" ${a.id === w.ancestryId ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select>
          </div>
          ${w.mixedAncestry ? `<div><label class="field-label">Ancestralidade 2 (2ª Habilidade)</label><select id="wiz-anc2">${DATA.ancestries.map((a) => `<option value="${a.id}" ${a.id === w.ancestry2Id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></div>` : `<div></div>`}
        </div>
        <div class="preview-box">
          <h4>${w.mixedAncestry ? `${esc(a1.name)} + ${esc(a2.name)}` : esc(a1.name)}</h4>
          <p class="small"><strong>1ª Habilidade (${esc(a1.f1.name)}):</strong> ${esc(a1.f1.desc)}</p>
          <p class="small"><strong>2ª Habilidade (${esc(a2.f2.name)}):</strong> ${esc(a2.f2.desc)}</p>
        </div>
        <h3 style="margin:20px 0 8px;color:var(--gold-bright)">Comunidade</h3>
        <div class="select-grid">
          ${DATA.communities.map((c) => `<div class="choice-card ${c.id === w.communityId ? "selected" : ""}" data-comm="${c.id}"><h4>${esc(c.name)}</h4><p><strong>${esc(c.feature.name)}:</strong> ${esc(c.feature.desc.slice(0, 95))}...</p></div>`).join("")}
        </div>
        <div class="preview-box">
          <h4>Comunidade ${esc(cm.name)} — ${esc(cm.feature.name)}</h4>
          <p class="small">${esc(cm.feature.desc)}</p>
          <p class="small muted">Traços típicos: ${esc(cm.adjectives)}</p>
        </div>`;

      $("wiz-mixed").addEventListener("change", (e) => { w.mixedAncestry = e.target.checked; renderWizard(); });
      $("wiz-anc1").addEventListener("change", (e) => { w.ancestryId = e.target.value; renderWizard(); });
      if ($("wiz-anc2")) $("wiz-anc2").addEventListener("change", (e) => { w.ancestry2Id = e.target.value; renderWizard(); });
      body.querySelectorAll("[data-comm]").forEach((el) => el.addEventListener("click", () => { w.communityId = el.dataset.comm; renderWizard(); }));
    } else if (w.step === 2) {
      const vals = Object.values(w.attrs).map(Number).sort((a, b) => b - a);
      const validArray = JSON.stringify(vals) === JSON.stringify([2, 1, 1, 0, 0, -1]);
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div>
            <h3 style="margin:0;color:var(--gold-bright)">Distribua seus Atributos</h3>
            <p class="small muted" style="margin:4px 0 0">Conjunto oficial inicial: <strong>+2, +1, +1, 0, 0, –1</strong>.</p>
          </div>
          <button id="wiz-use-suggested" class="btn btn-gold-outline btn-sm">✦ Usar Sugestão de ${esc(cls.name)}</button>
        </div>
        <div class="attr-assign-grid">
          ${DATA.attributes.map((a) => `
            <div class="attr-assign-card">
              <strong>${esc(a.label)}</strong><small>${esc(a.verbs)}</small>
              <select data-attr="${a.key}">${[2, 1, 0, -1].map((v) => `<option value="${v}" ${Number(w.attrs[a.key]) === v ? "selected" : ""}>${fmtMod(v)}</option>`).join("")}</select>
            </div>`).join("")}
        </div>
        <div class="preview-box" style="border-color:${validArray ? "rgba(52,211,153,0.5)" : "rgba(244,63,94,0.5)"}">
          <strong>Status:</strong> ${validArray ? `<span style="color:var(--success)">✔ Distribuição oficial válida.</span>` : `<span style="color:#fda4af">⚠ Atual: [${vals.map(fmtMod).join(", ")}]. Padrão: +2, +1, +1, 0, 0, –1.</span>`}
        </div>`;

      $("wiz-use-suggested").addEventListener("click", () => { w.attrs = { ...cls.suggestedStats }; renderWizard(); });
      body.querySelectorAll("select[data-attr]").forEach((sel) => sel.addEventListener("change", () => { w.attrs[sel.dataset.attr] = Number(sel.value); renderWizard(); }));
    } else if (w.step === 3) {
      const t1Primary = DATA.weaponsPrimary.filter((x) => x.tier === 1);
      const t1Secondary = DATA.weaponsSecondary.filter((x) => x.tier === 1);
      const t1Armors = DATA.armors.filter((x) => x.tier === 1);
      const selWp = getWeaponPrimary(w.primaryWeaponId);
      const twoHanded = selWp && selWp.burden === "Duas mãos" && cls.id !== "guerreiro";

      body.innerHTML = `
        <h3 style="margin:0 0 10px;color:var(--gold-bright)">Equipamento Inicial (1º Patamar)</h3>
        <div class="form-grid-2">
          <div>
            <label class="field-label">Arma Principal</label>
            <select id="wiz-wp">
              <optgroup label="Armas Físicas">${t1Primary.filter((x) => x.category === "Física").map((x) => `<option value="${x.id}" ${x.id === w.primaryWeaponId ? "selected" : ""}>${esc(x.name)} (${x.attr}, ${x.damage} ${x.dmgType}, ${x.burden})</option>`).join("")}</optgroup>
              <optgroup label="Armas Mágicas">${t1Primary.filter((x) => x.category === "Mágica").map((x) => `<option value="${x.id}" ${x.id === w.primaryWeaponId ? "selected" : ""}>${esc(x.name)} (${x.attr}, ${x.damage} ${x.dmgType}, ${x.burden})</option>`).join("")}</optgroup>
            </select>
            ${selWp ? `<p class="small muted" style="margin-top:6px">Alcance: ${esc(selWp.range)} · Habilidade: ${esc(selWp.feature)}</p>` : ""}
          </div>
          <div>
            <label class="field-label">Arma Secundária / Escudo ${twoHanded ? "(Arma de 2 mãos)" : "(Opcional)"}</label>
            <select id="wiz-ws" ${twoHanded ? "disabled" : ""}>
              <option value="">Nenhuma</option>
              ${t1Secondary.map((x) => `<option value="${x.id}" ${x.id === w.secondaryWeaponId && !twoHanded ? "selected" : ""}>${esc(x.name)} (${x.damage} ${x.dmgType}) — ${esc(x.feature)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-grid-2" style="margin-top:14px">
          <div>
            <label class="field-label">Armadura Inicial</label>
            <select id="wiz-armor">${t1Armors.map((a) => `<option value="${a.id}" ${a.id === w.armorId ? "selected" : ""}>${esc(a.name)} — ${a.major}/${a.severe} · PA ${a.score} (${esc(a.feature)})</option>`).join("")}</select>
          </div>
          <div>
            <label class="field-label">Poção Inicial</label>
            <select id="wiz-potion">
              <option value="Poção de Vida Menor" ${w.startingPotion.includes("Vida") ? "selected" : ""}>Poção de Vida Menor (1d4 PV)</option>
              <option value="Poção de Fadiga Menor" ${w.startingPotion.includes("Fadiga") ? "selected" : ""}>Poção de Fadiga Menor (1d4 PF)</option>
            </select>
          </div>
        </div>
        <div class="preview-box">
          <h4>Itens Inclusos na Mochila</h4>
          <p class="small">• Tocha, 15m de corda, suprimentos básicos e <strong>1 punhado de ouro</strong>.</p>
          <p class="small">• Item de Classe (${esc(cls.name)}): <em>${esc(cls.classItems)}</em>.</p>
        </div>`;

      $("wiz-wp").addEventListener("change", (e) => {
        w.primaryWeaponId = e.target.value;
        const nw = getWeaponPrimary(w.primaryWeaponId);
        if (nw && nw.burden === "Duas mãos" && cls.id !== "guerreiro") w.secondaryWeaponId = "";
        renderWizard();
      });
      $("wiz-ws").addEventListener("change", (e) => (w.secondaryWeaponId = e.target.value));
      $("wiz-armor").addEventListener("change", (e) => (w.armorId = e.target.value));
      $("wiz-potion").addEventListener("change", (e) => (w.startingPotion = e.target.value));
    } else if (w.step === 4) {
      const isClank = w.ancestryId === "clank";
      body.innerHTML = `
        <h3 style="margin:0 0 6px;color:var(--gold-bright)">Crie suas 2 Experiências Iniciais</h3>
        <p class="small muted">Cada Experiência começa com <strong>+2</strong>. ${isClank ? "Como <strong>Clank</strong>, a 1ª Experiência recebe +1 adicional (+3)!" : ""}</p>
        <div class="form-grid-2" style="margin-top:14px">
          <div><label class="field-label">Experiência 1 (${isClank ? "+3" : "+2"}) *</label><input type="text" id="wiz-exp1" value="${esc(w.exp1Name)}" placeholder="Ex: Guarda Real, Herborista..."></div>
          <div><label class="field-label">Experiência 2 (+2) *</label><input type="text" id="wiz-exp2" value="${esc(w.exp2Name)}" placeholder="Ex: Negociador Astuto, Sobrevivente..."></div>
        </div>
        <div class="preview-box">
          <h4>Perguntas de Origem (${esc(cls.name)})</h4>
          ${cls.backgroundQuestions.map((q) => `<p class="small">• ${esc(q)}</p>`).join("")}
        </div>`;
      $("wiz-exp1").addEventListener("input", (e) => (w.exp1Name = e.target.value));
      $("wiz-exp2").addEventListener("input", (e) => (w.exp2Name = e.target.value));
    } else if (w.step === 5) {
      const maxCards = w.subclassId === "discipulo_conhecimento" ? 3 : 2;
      const available = DATA.domainCards.filter((c) => c.level === 1 && cls.domains.includes(c.domain));
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
          <div>
            <h3 style="margin:0;color:var(--gold-bright)">Escolha ${maxCards} Cartas de Domínio (1º Nível)</h3>
            <p class="small muted" style="margin:4px 0 0">Domínios: <strong>${cls.domains.join(" e ")}</strong></p>
          </div>
          <span class="badge ${w.selectedCards.length === maxCards ? "badge-hope" : "badge-gold"}">${w.selectedCards.length} / ${maxCards}</span>
        </div>
        <div class="cards-grid">
          ${available.map((card) => {
            const dom = DATA.domains[card.domain];
            const isSel = w.selectedCards.includes(card.id);
            return `<div class="domain-card choice-card ${isSel ? "selected" : ""}" style="--dom-color:${dom.color}" data-card="${card.id}">
              <div>
                <div class="domain-card-head"><h4>${esc(card.name)}</h4><span class="badge badge-domain" style="background:${dom.color}">${dom.icon} ${card.domain}</span></div>
                <div class="domain-card-sub">${esc(card.type)} · Nv. ${card.level} · Troca: ${card.recall} PF</div>
                <p class="domain-card-desc">${esc(card.desc)}</p>
              </div>
              <div class="domain-card-foot"><span class="small">${isSel ? "✔ Selecionada" : "Clique para escolher"}</span></div>
            </div>`;
          }).join("")}
        </div>`;

      body.querySelectorAll("[data-card]").forEach((el) => el.addEventListener("click", () => {
        const cid = el.dataset.card;
        const idx = w.selectedCards.indexOf(cid);
        if (idx >= 0) w.selectedCards.splice(idx, 1);
        else if (w.selectedCards.length < maxCards) w.selectedCards.push(cid);
        else toast(`Limite de ${maxCards} cartas atingido.`);
        renderWizard();
      }));
    } else if (w.step === 6) {
      const previewChar = buildCharacterFromWizard();
      const st = computeStats(previewChar);
      const heritage = previewChar.mixedAncestry ? `${st.anc1.name} / ${st.anc2.name}` : st.anc1.name;
      body.innerHTML = `
        <h3 style="margin:0 0 12px;color:var(--gold-bright)">Revisão do Personagem</h3>
        <div class="preview-box" style="margin-top:0">
          <h4>${esc(previewChar.name)} ${previewChar.pronouns ? `(${esc(previewChar.pronouns)})` : ""}</h4>
          <p class="small"><strong>${esc(st.cls.name)} (${esc(st.sub.name)})</strong> • ${esc(heritage)} • Comunidade ${esc(st.comm.name)}</p>
          <div class="combat-kpis" style="margin-top:12px">
            <div class="kpi-box"><label>Evasão</label><strong>${st.evasion}</strong></div>
            <div class="kpi-box"><label>PV / PF</label><strong>${st.maxHp} / ${st.maxStress}</strong></div>
            <div class="kpi-box"><label>Armadura</label><strong>${st.maxArmor} PA (${st.majorThreshold}/${st.severeThreshold})</strong></div>
          </div>
          <p class="small"><strong>Atributos:</strong> ${DATA.attributes.map((a) => `${a.short} ${fmtMod(previewChar.attrs[a.key])}`).join(" · ")}</p>
          <p class="small"><strong>Experiências:</strong> ${previewChar.experiences.map((e) => `${esc(e.name)} (${fmtMod(e.value)})`).join(" · ")}</p>
          <p class="small"><strong>Cartas:</strong> ${previewChar.cardsHand.map((id) => esc(getCardById(id)?.name || "")).join(", ") || "Nenhuma"}</p>
        </div>`;
    }
  }

  function buildCharacterFromWizard() {
    const w = state.wizard;
    const cls = getClassById(w.classId);
    const isClank = w.ancestryId === "clank";
    const potDesc = w.startingPotion.includes("Vida") ? "Recupere 1d4 PV" : "Recupere 1d4 PF";
    return createBlankCharacter({
      name: w.name.trim() || "Aventureiro Sem Nome",
      pronouns: w.pronouns.trim(),
      classId: w.classId,
      subclassId: w.subclassId,
      ancestryId: w.ancestryId,
      mixedAncestry: w.mixedAncestry,
      ancestry2Id: w.ancestry2Id,
      communityId: w.communityId,
      attrs: { ...w.attrs },
      primaryWeaponId: w.primaryWeaponId,
      secondaryWeaponId: w.secondaryWeaponId,
      armorId: w.armorId,
      experiences: [
        { name: w.exp1Name.trim() || "Experiência 1", value: isClank ? 3 : 2 },
        { name: w.exp2Name.trim() || "Experiência 2", value: 2 }
      ],
      cardsHand: [...w.selectedCards],
      items: [
        { id: uid(), name: w.startingPotion, qty: 1, type: "Consumível", desc: potDesc },
        { id: uid(), name: "Tocha, 15m de corda e suprimentos", qty: 1, type: "Equipamento", desc: "Kit inicial de aventura" },
        { id: uid(), name: cls.classItems, qty: 1, type: "Equipamento", desc: "Item de classe" }
      ]
    });
  }

  function nextWizardStep() {
    const w = state.wizard;
    if (w.step === 0 && !w.name.trim()) { $("wizard-validation-msg").textContent = "Informe o nome do personagem."; return; }
    if (w.step === 4 && (!w.exp1Name.trim() || !w.exp2Name.trim())) { $("wizard-validation-msg").textContent = "Preencha as 2 Experiências iniciais."; return; }
    if (w.step === WIZARD_STEPS.length - 1) {
      const charObj = buildCharacterFromWizard();
      saveCharacter(charObj);
      state.activeId = charObj.id;
      state.activeTab = "combate";
      state.wizard = null;
      toast(`Ficha "${charObj.name}" criada!`);
      showView("sheet");
      return;
    }
    w.step++;
    renderWizard();
  }

  // =========================================================================
  // VIEW 3: FICHA INTERATIVA
  // =========================================================================
  function getActiveChar() {
    return state.characters.find((c) => c.id === state.activeId) || null;
  }

  function renderSheet() {
    const char = getActiveChar();
    if (!char) { showView("library"); return; }
    // Garantir arrays de migração para fichas antigas
    char.conditions = char.conditions || [];
    char.markedAttrs = char.markedAttrs || [];
    char.items = char.items || [];
    char.customWeaponsPrimary = char.customWeaponsPrimary || [];
    char.customWeaponsSecondary = char.customWeaponsSecondary || [];
    char.customArmors = char.customArmors || [];
    char.cardTokens = char.cardTokens || {};
    char.cardsUsed = char.cardsUsed || {};
    char.customCards = char.customCards || [];
    char.macros = char.macros || [];

    const st = computeStats(char);
    const heritage = char.mixedAncestry ? `${st.anc1.name} / ${st.anc2.name}` : st.anc1.name;
    const dom1 = DATA.domains[st.cls.domains[0]];
    const dom2 = DATA.domains[st.cls.domains[1]];
    const crestLetter = (char.name || "?").trim().charAt(0).toUpperCase() || "✦";
    const crestInner = char.avatar ? `<img src="${char.avatar}" alt="${esc(char.name)}">` : esc(crestLetter);

    $("sheet-header").innerHTML = `
      <div class="sheet-header-top" style="--sheet-dom-1:${dom1.color};--sheet-dom-2:${dom2.color}">
        <div class="sheet-identity-row">
          <button id="btn-edit-avatar" class="sheet-crest sheet-crest-btn" title="Alterar retrato do personagem">${crestInner}</button>
          <div class="sheet-identity">
            <h1>${esc(char.name)}</h1>
            <div class="sheet-identity-meta">
              <span class="badge badge-gold">Nível ${st.level} · ${st.tier}º Patamar</span>
              <span class="badge">${esc(st.cls.name)}${st.multiCls ? " / " + esc(st.multiCls.name) : ""} — ${esc(st.sub.name)}</span>
              <span class="badge">${esc(heritage)} · ${esc(st.comm.name)}</span>
              ${st.sub.spellcast ? `<span class="badge badge-hope">Conj.: ${esc(st.sub.spellcast)} (${fmtMod(char.attrs[attrKeyFromLabel(st.sub.spellcast)])})</span>` : ""}
              ${state.campaignCode && state.campaignLinkedCharId === char.id ? `<span class="badge badge-fear">⚔ Mesa ${esc(state.campaignCode)}</span>` : ""}
            </div>
          </div>
        </div>
        <div class="sheet-header-actions">
          <button id="btn-sheet-damage" class="btn btn-danger btn-sm">⚔ Dano</button>
          <button id="btn-sheet-rest" class="btn btn-hope btn-sm">🏕 Repouso</button>
          <button id="btn-sheet-levelup" class="btn btn-gold-outline btn-sm" ${st.level >= 10 ? "disabled" : ""}>⬆ Subir Nível</button>
          <button id="btn-sheet-death" class="btn btn-ghost btn-sm">💀 Morte</button>
          <button id="btn-sheet-undo" class="btn btn-ghost btn-sm" ${state.undoStack.length ? "" : "disabled"} title="Desfazer última alteração">↶ Desfazer</button>
          <button id="btn-sheet-copy" class="btn btn-ghost btn-sm" title="Copiar resumo para WhatsApp / Discord">📋 Copiar</button>
          <button id="btn-sheet-edit" class="btn btn-ghost btn-sm" title="Editar todos os dados da ficha">⚙ Editar</button>
          <button id="btn-sheet-print" class="btn btn-ghost btn-sm" title="Imprimir / Salvar PDF Completo">🖨</button>
        </div>
      </div>`;

    $("btn-edit-avatar").addEventListener("click", () => openAvatarModal(char));
    $("btn-sheet-damage").addEventListener("click", openDamageModal);
    $("btn-sheet-rest").addEventListener("click", openRestModal);
    $("btn-sheet-levelup").addEventListener("click", openLevelUpModal);
    $("btn-sheet-death").addEventListener("click", openDeathModal);
    $("btn-sheet-undo").addEventListener("click", () => {
      if (!state.undoStack.length) return;
      const restored = JSON.parse(state.undoStack.pop());
      saveCharacter(restored, true, true);
      renderSheet();
      toast("Última alteração desfeita!");
    });
    $("btn-sheet-copy").addEventListener("click", () => copyCharacterSummary(char, st));
    $("btn-sheet-edit").addEventListener("click", () => openFullEditModal(char));
    $("btn-sheet-print").addEventListener("click", () => printFullSheet(char));

    const tabs = [
      { id: "combate", label: "⚔ Combate" },
      { id: "cartas", label: `✦ Cartas (${(char.cardsHand || []).length}/5)` },
      { id: "habilidades", label: "📜 Habilidades" },
      { id: "equipamento", label: "🛡 Equipamento & Mochila" },
      { id: "notas", label: "📖 História & Notas" }
    ];
    if (char.classId === "druida" || char.multiclassId === "druida") tabs.push({ id: "fera", label: "🐾 Forma de Fera" });
    if (char.classId === "patrulheiro" && char.subclassId === "treinador") tabs.push({ id: "companheiro", label: "🐺 Companheiro" });

    $("sheet-tabs").innerHTML = tabs
      .map((t) => `<button class="sheet-tab ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`)
      .join("");
    $("sheet-tabs").querySelectorAll(".sheet-tab").forEach((b) => {
      b.addEventListener("click", () => { state.activeTab = b.dataset.tab; renderSheet(); });
    });

    const content = $("sheet-content");
    $("mobile-bottom-nav").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.mtab === state.activeTab));
    if (state.activeTab === "combate") renderTabCombate(content, char, st);
    else if (state.activeTab === "cartas") renderTabCartas(content, char, st);
    else if (state.activeTab === "habilidades") renderTabHabilidades(content, char, st);
    else if (state.activeTab === "equipamento") renderTabEquipamento(content, char, st);
    else if (state.activeTab === "notas") renderTabNotas(content, char, st);
    else if (state.activeTab === "fera") renderTabFera(content, char, st);
    else if (state.activeTab === "companheiro") renderTabCompanheiro(content, char, st);
  }

  function openAvatarModal(char) {
    openModal(
      "Retrato do Personagem",
      `
      <p class="small muted">Envie uma imagem do seu dispositivo. Ela será otimizada automaticamente (160×160) para funcionar 100% offline e sincronizar leve na nuvem.</p>
      <div style="display:flex;align-items:center;gap:16px;margin:14px 0">
        <div class="sheet-crest" id="avatar-preview-box">${char.avatar ? `<img src="${char.avatar}" alt="">` : esc((char.name || "?").charAt(0).toUpperCase())}</div>
        <label class="btn btn-gold-outline file-label">
          📷 Escolher Imagem
          <input type="file" id="input-avatar-file" accept="image/*" hidden>
        </label>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>
       ${char.avatar ? `<button class="btn btn-danger" id="btn-remove-avatar">Remover Foto</button>` : ""}`
    );

    $("input-avatar-file").addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const dataUrl = await compressAvatarFile(f);
        char.avatar = dataUrl;
        saveCharacter(char, true);
        closeModal();
        renderSheet();
        toast("Retrato atualizado!");
      } catch (err) {
        toast(err.message || "Erro ao processar imagem.");
      }
    });

    if ($("btn-remove-avatar")) {
      $("btn-remove-avatar").addEventListener("click", () => {
        char.avatar = "";
        saveCharacter(char, true);
        closeModal();
        renderSheet();
        toast("Retrato removido.");
      });
    }
  }

  // --- ABA 1: COMBATE, CONDIÇÕES & MARCADORES DE CENA ---
  function renderTabCombate(container, char, st) {
    const buildPips = (total, filled, clsName, dataType, scars = 0) => {
      let html = "";
      for (let i = 0; i < total; i++) {
        const isScarred = dataType === "hope" && i >= total - scars;
        const isFilled = !isScarred && i < filled;
        html += `<button class="pip ${isScarred ? "scarred" : isFilled ? clsName : ""}" data-pip="${dataType}" data-idx="${i}" title="${isScarred ? "Cicatriz" : "Clique para marcar/desmarcar"}">${isScarred ? "✕" : isFilled ? "●" : ""}</button>`;
      }
      return html;
    };

    const baseConds = ["Vulnerável", "Oculto", "Contido"];
    const customConds = (char.conditions || []).filter((c) => !baseConds.includes(c));
    const classResourceHtml = buildClassResourceWidget(char, st);

    container.innerHTML = `
      <div class="sheet-grid-main">
        <div>
          <!-- Atributos -->
          <div class="panel">
            <div class="panel-title">
              <span>Atributos (Clique para Rolar 2d12)</span>
              <span class="small muted">Proficiência: <strong style="color:var(--gold-bright)">${char.proficiency || 1}</strong></span>
            </div>
            <div class="attrs-grid">
              ${DATA.attributes.map((a) => `
                <button class="attr-box" data-roll-attr="${a.key}">
                  <div class="attr-name">${esc(a.label)}</div>
                  <div class="attr-val">${fmtMod(char.attrs[a.key])}</div>
                  <div class="attr-verbs">${esc(a.verbs)}</div>
                </button>`).join("")}
            </div>
          </div>

          <!-- Armas Equipadas -->
          <div class="panel">
            <div class="panel-title">
              <span>Armas Ativas</span>
              <button class="btn btn-ghost btn-xs" id="btn-goto-equip">Trocar / Homebrew</button>
            </div>
            ${renderEquippedWeaponRow(st.wp, "Principal", char, st)}
            ${st.ws ? renderEquippedWeaponRow(st.ws, "Secundária", char, st) : ""}
          </div>

          <!-- Experiências -->
          <div class="panel">
            <div class="panel-title">
              <span>Experiências (1 Esperança)</span>
              <button class="btn btn-ghost btn-xs" id="btn-add-exp">+ Nova</button>
            </div>
            ${(char.experiences || []).map((ex, i) => `
              <div class="exp-item">
                <span><strong>${esc(ex.name)}</strong></span>
                <div style="display:flex;align-items:center;gap:6px">
                  <span class="badge badge-gold">${fmtMod(ex.value)}</span>
                  <button class="btn btn-ghost btn-xs" data-edit-exp="${i}">✎</button>
                  <button class="btn btn-danger btn-xs" data-del-exp="${i}">✕</button>
                </div>
              </div>`).join("")}
          </div>

          <!-- Macros / Atalhos de Rolagem Personalizados -->
          <div class="panel">
            <div class="panel-title">
              <span>Macros de Rolagem</span>
              <button class="btn btn-ghost btn-xs" id="btn-add-macro">+ Nova Macro</button>
            </div>
            ${char.macros.length ? `<div class="macros-grid">
              ${char.macros.map((m, i) => `
                <div class="macro-chip">
                  <button class="btn btn-gold-outline btn-xs" data-run-macro="${i}">🎲 ${esc(m.name)} (${esc(m.expr)})</button>
                  <button class="btn btn-danger btn-xs" data-del-macro="${i}" title="Remover">✕</button>
                </div>`).join("")}
            </div>` : `<p class="small muted" style="margin:0">Crie atalhos como <em>Ataque Furtivo (2d6)</em> ou <em>Cura (1d4+2)</em>.</p>`}
          </div>
        </div>

        <div>
          <!-- Defesa, Condições, Limiares & Trackers -->
          <div class="panel">
            <div class="panel-title">
              <span>Saúde, Armadura & Condições</span>
              <span class="small muted">${esc(st.armor.name)}</span>
            </div>

            <!-- Condições de Cena -->
            <div class="cond-bar">
              ${baseConds.map((cond) => {
                const active = (char.conditions || []).includes(cond);
                const cls = active ? (cond === "Oculto" ? "active-buff" : "active") : "";
                return `<button class="cond-chip ${cls}" data-toggle-cond="${esc(cond)}">${active ? "● " : ""}${esc(cond)}</button>`;
              }).join("")}
              ${customConds.map((cond) => `<button class="cond-chip active" data-toggle-cond="${esc(cond)}">● ${esc(cond)} ✕</button>`).join("")}
              <button class="cond-chip" id="btn-add-cond">+ Condição</button>
            </div>

            <div class="combat-kpis">
              <div class="kpi-box"><label>Evasão</label><strong>${st.evasion}</strong></div>
              <div class="kpi-box"><label>Armadura</label><strong>${st.maxArmor - (char.armorMarked || 0)}/${st.maxArmor}</strong></div>
              <div class="kpi-box"><label>Proficiência</label><strong>${char.proficiency || 1}</strong></div>
            </div>

            <div class="thresholds-bar">
              <div class="th-zone"><small>Dano Menor</small><strong>Marque 1 PV</strong></div>
              <div class="th-num">${st.majorThreshold}</div>
              <div class="th-zone"><small>Dano Maior</small><strong>Marque 2 PV</strong></div>
              <div class="th-num">${st.severeThreshold}</div>
              <div class="th-zone"><small>Dano Grave</small><strong>Marque 3 PV</strong></div>
            </div>

            <div class="tracker-row">
              <div class="tracker-head"><strong>Pontos de Vida Marcados</strong><span>${char.hpMarked || 0} / ${st.maxHp}</span></div>
              <div class="tracker-pips">${buildPips(st.maxHp, char.hpMarked || 0, "filled-hp", "hp")}</div>
            </div>
            <div class="tracker-row">
              <div class="tracker-head"><strong>Pontos de Fadiga (PF)</strong><span>${char.stressMarked || 0} / ${st.maxStress}</span></div>
              <div class="tracker-pips">${buildPips(st.maxStress, char.stressMarked || 0, "filled-stress", "stress")}</div>
            </div>
            <div class="tracker-row">
              <div class="tracker-head"><strong>Pontos de Armadura Usados (PA)</strong><span>${char.armorMarked || 0} / ${st.maxArmor}</span></div>
              <div class="tracker-pips">${st.maxArmor > 0 ? buildPips(st.maxArmor, char.armorMarked || 0, "filled-armor", "armor") : `<span class="small muted">Sem armadura</span>`}</div>
            </div>
            <div class="tracker-row">
              <div class="tracker-head"><strong>Esperança ${char.scars ? `(${char.scars} Cicatriz${char.scars > 1 ? "es" : ""})` : ""}</strong><span>${char.hope ?? 2} / ${st.maxHope}</span></div>
              <div class="tracker-pips">${buildPips(6, char.hope ?? 2, "filled-hope", "hope", char.scars || 0)}</div>
            </div>
          </div>

          <!-- Habilidade de Esperança & Marcadores Especiais de Classe -->
          <div class="panel">
            <div class="panel-title">
              <span>Habilidade de Esperança & Classe</span>
              <button class="btn btn-hope btn-xs" id="btn-spend-hope-feat" ${(char.hope ?? 0) < 3 ? "disabled" : ""}>Gastar 3 Esp.</button>
            </div>
            <p class="small" style="margin:0"><strong>${esc(st.cls.hopeFeature.name)}:</strong> ${esc(st.cls.hopeFeature.desc)}</p>
            ${classResourceHtml}
          </div>
        </div>
      </div>`;

    // Eventos Condições
    container.querySelectorAll("[data-toggle-cond]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cond = btn.dataset.toggleCond;
        const idx = char.conditions.indexOf(cond);
        if (idx >= 0) char.conditions.splice(idx, 1);
        else char.conditions.push(cond);
        saveCharacter(char, true);
        renderSheet();
      });
    });
    $("btn-add-cond").addEventListener("click", () => {
      openModal(
        "Adicionar Condição de Cena",
        `<label class="field-label">Nome da Condição</label><input type="text" id="m-cond-input" placeholder="Ex: Envenenado, Em Chamas, Inspirado...">`,
        `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
         <button class="btn btn-primary" id="m-cond-save">Adicionar</button>`
      );
      $("m-cond-save").addEventListener("click", () => {
        const val = $("m-cond-input").value.trim();
        if (val && !char.conditions.includes(val)) {
          char.conditions.push(val);
          saveCharacter(char, true);
          renderSheet();
        }
        closeModal();
      });
    });

    // Atributos & Armas
    container.querySelectorAll("[data-roll-attr]").forEach((btn) => btn.addEventListener("click", () => {
      state.diceSelectedAttr = btn.dataset.rollAttr;
      openDiceDrawer();
    }));
    container.querySelectorAll("[data-atk-attr]").forEach((btn) => btn.addEventListener("click", () => {
      let attr = btn.dataset.atkAttr;
      if (attr === "Conjuração") attr = st.sub.spellcast || "Conhecimento";
      state.diceSelectedAttr = attrKeyFromLabel(attr);
      openDiceDrawer();
    }));
    container.querySelectorAll("[data-dmg-expr]").forEach((btn) => btn.addEventListener("click", () => {
      rollWeaponDamage(btn.dataset.dmgName, btn.dataset.dmgExpr, btn.dataset.dmgType, char, st);
    }));

    // Pips
    container.querySelectorAll("[data-pip]").forEach((pip) => {
      pip.addEventListener("click", () => {
        const type = pip.dataset.pip, idx = Number(pip.dataset.idx);
        if (type === "hp") {
          char.hpMarked = idx + 1 === char.hpMarked ? idx : idx + 1;
          if (char.hpMarked >= st.maxHp) toast("⚠ Todos os PV marcados! Considere um Movimento de Morte.");
        } else if (type === "stress") {
          char.stressMarked = idx + 1 === char.stressMarked ? idx : idx + 1;
          if (char.stressMarked >= st.maxStress && !char.conditions.includes("Vulnerável")) {
            char.conditions.push("Vulnerável");
            toast("⚠ PF esgotados! Condição Vulnerável ativada.");
          }
        } else if (type === "armor") {
          char.armorMarked = idx + 1 === char.armorMarked ? idx : idx + 1;
        } else if (type === "hope") {
          if (idx >= st.maxHope) return;
          char.hope = idx + 1 === char.hope ? idx : idx + 1;
        }
        saveCharacter(char, true);
        renderSheet();
      });
    });

    $("btn-spend-hope-feat").addEventListener("click", () => {
      if ((char.hope ?? 0) < 3) return;
      char.hope -= 3;
      saveCharacter(char, true);
      toast(`Usou "${st.cls.hopeFeature.name}" (–3 Esperança)!`);
      renderSheet();
    });
    $("btn-goto-equip").addEventListener("click", () => { state.activeTab = "equipamento"; renderSheet(); });
    $("btn-add-exp").addEventListener("click", () => openExperienceModal(char, -1));
    container.querySelectorAll("[data-edit-exp]").forEach((b) => b.addEventListener("click", () => openExperienceModal(char, Number(b.dataset.editExp))));
    container.querySelectorAll("[data-del-exp]").forEach((b) => b.addEventListener("click", () => {
      char.experiences.splice(Number(b.dataset.delExp), 1);
      saveCharacter(char, true);
      renderSheet();
    }));
    $("btn-add-macro").addEventListener("click", () => openMacroModal(char));
    container.querySelectorAll("[data-run-macro]").forEach((b) => b.addEventListener("click", () => {
      const m = char.macros[Number(b.dataset.runMacro)];
      if (m) executeMacroRoll(m, char);
    }));
    container.querySelectorAll("[data-del-macro]").forEach((b) => b.addEventListener("click", () => {
      char.macros.splice(Number(b.dataset.delMacro), 1);
      saveCharacter(char, true);
      renderSheet();
    }));

    bindClassResourceEvents(container, char, st);
  }

  function renderEquippedWeaponRow(w, slotLabel, char, st) {
    if (!w) return `<div class="weapon-card"><span class="small muted">Nenhuma arma ${slotLabel.toLowerCase()} equipada.</span></div>`;
    const prof = char.proficiency || 1;
    const dmgDisplay = `${prof}${w.damage} ${w.dmgType}`;
    return `
      <div class="weapon-card">
        <div class="weapon-card-head">
          <div>
            <strong>${esc(w.name)}</strong> <span class="badge">${slotLabel}</span>
            <div class="small muted">${esc(w.attr)} · ${esc(w.range)} · ${esc(w.burden)}</div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-gold-outline btn-xs" data-atk-attr="${esc(w.attr)}">✦ Atacar</button>
            <button class="btn btn-primary btn-xs" data-dmg-name="${esc(w.name)}" data-dmg-expr="${esc(w.damage)}" data-dmg-type="${esc(w.dmgType)}">🎲 ${esc(dmgDisplay)}</button>
          </div>
        </div>
        ${w.feature && w.feature !== "—" ? `<div class="small" style="margin-top:6px;color:var(--text-soft)">${esc(w.feature)}</div>` : ""}
      </div>`;
  }

  function buildClassResourceWidget(char, st) {
    let html = "";
    const hasCls = (id) => char.classId === id || char.multiclassId === id;

    if (hasCls("guardiao")) {
      const maxDie = st.level >= 5 ? 6 : 4;
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <strong class="small" style="color:var(--gold-bright)">Determinação (d${maxDie})</strong>
            <div class="small muted">${char.unstoppableActive ? `Ativa: +${char.unstoppableDie || 1} dano & reduz dano físico` : "Inativa"}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <button class="btn ${char.unstoppableActive ? "btn-danger" : "btn-gold-outline"} btn-xs" id="btn-toggle-unstoppable">${char.unstoppableActive ? "Encerrar" : "Ativar"}</button>
            ${char.unstoppableActive ? `<button class="btn btn-primary btn-xs" id="btn-inc-unstoppable">Dado: ${char.unstoppableDie || 1}/${maxDie} (+1)</button>` : ""}
          </div>
        </div>`;
    }
    if (hasCls("patrulheiro")) {
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)">
          <label class="field-label">Foco do Patrulheiro (Alvo Atual)</label>
          <input type="text" id="input-ranger-focus" value="${esc(char.rangerFocus || "")}" placeholder="Nome da criatura marcada como Foco...">
        </div>`;
    }
    if (hasCls("mago")) {
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px">
          <div>
            <strong class="small" style="color:var(--hope)">Padrões Estranhos (Alerta no 2d12)</strong>
            <div class="small muted">Ao cair este número no 2d12: +1 Esperança ou –1 PF</div>
          </div>
          <select id="select-strange-pattern" style="width:82px">
            ${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${Number(char.strangePattern || 7) === i + 1 ? "selected" : ""}>${i + 1}</option>`).join("")}
          </select>
        </div>`;
    }
    if (hasCls("serafim")) {
      const dice = char.prayerDice || [];
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong class="small" style="color:var(--gold-bright)">Dados de Oração (d4)</strong>
            <button class="btn btn-ghost btn-xs" id="btn-roll-prayer">Rolar Sessão</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${dice.length ? dice.map((v, i) => `<button class="badge badge-gold" data-use-prayer="${i}">d4: ${v} ✕</button>`).join("") : `<span class="small muted">Nenhum dado ativo.</span>`}
          </div>
        </div>`;
    }
    if (char.classId === "guerreiro" && char.subclassId === "escolhido_matanca") {
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
          <strong class="small" style="color:var(--gold-bright)">Dados de Matança (${char.subclassTier === "maestria" ? "d8" : "d6"})</strong>
          <div class="stepper-ctrl">
            <button class="btn btn-ghost btn-xs" id="btn-slayer-dec">–</button>
            <strong>${char.slayerDice || 0} / ${char.proficiency || 1}</strong>
            <button class="btn btn-ghost btn-xs" id="btn-slayer-inc">+</button>
          </div>
        </div>`;
    }
    if (char.communityId === "maritima") {
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
          <strong class="small" style="color:var(--hope)">Marcadores de Maré</strong>
          <div class="stepper-ctrl">
            <button class="btn btn-ghost btn-xs" id="btn-tide-dec">–</button>
            <strong>${char.tideTokens || 0} / ${st.level}</strong>
            <button class="btn btn-ghost btn-xs" id="btn-tide-inc">+</button>
          </div>
        </div>`;
    }
    return html;
  }

  function bindClassResourceEvents(container, char, st) {
    if ($("btn-toggle-unstoppable")) {
      $("btn-toggle-unstoppable").addEventListener("click", () => {
        char.unstoppableActive = !char.unstoppableActive;
        char.unstoppableDie = 1;
        saveCharacter(char, true);
        renderSheet();
      });
    }
    if ($("btn-inc-unstoppable")) {
      $("btn-inc-unstoppable").addEventListener("click", () => {
        const maxDie = st.level >= 5 ? 6 : 4;
        if ((char.unstoppableDie || 1) >= maxDie) {
          char.unstoppableActive = false;
          char.unstoppableDie = 1;
          toast("Dado de Determinação excedeu o máximo — Determinação encerrada!");
        } else {
          char.unstoppableDie = (char.unstoppableDie || 1) + 1;
        }
        saveCharacter(char, true);
        renderSheet();
      });
    }
    if ($("input-ranger-focus")) {
      $("input-ranger-focus").addEventListener("input", (e) => {
        char.rangerFocus = e.target.value;
        saveCharacter(char, true);
      });
    }
    if ($("select-strange-pattern")) {
      $("select-strange-pattern").addEventListener("change", (e) => {
        char.strangePattern = Number(e.target.value);
        saveCharacter(char, true);
        toast(`Padrão Estranho definido para ${char.strangePattern}.`);
      });
    }
    if ($("btn-roll-prayer")) {
      $("btn-roll-prayer").addEventListener("click", () => {
        const count = Math.max(1, Number(char.attrs[attrKeyFromLabel(st.sub.spellcast)] || 1));
        char.prayerDice = Array.from({ length: count }, () => rollDie(4));
        saveCharacter(char, true);
        toast(`Dados de Oração: [${char.prayerDice.join(", ")}]`);
        renderSheet();
      });
    }
    container.querySelectorAll("[data-use-prayer]").forEach((b) => b.addEventListener("click", () => {
      const val = char.prayerDice.splice(Number(b.dataset.usePrayer), 1)[0];
      saveCharacter(char, true);
      toast(`Dado de Oração (${val}) gasto!`);
      renderSheet();
    }));
    if ($("btn-slayer-dec")) {
      $("btn-slayer-dec").addEventListener("click", () => { char.slayerDice = Math.max(0, (char.slayerDice || 0) - 1); saveCharacter(char, true); renderSheet(); });
      $("btn-slayer-inc").addEventListener("click", () => { char.slayerDice = Math.min(char.proficiency || 1, (char.slayerDice || 0) + 1); saveCharacter(char, true); renderSheet(); });
    }
    if ($("btn-tide-dec")) {
      $("btn-tide-dec").addEventListener("click", () => { char.tideTokens = Math.max(0, (char.tideTokens || 0) - 1); saveCharacter(char, true); renderSheet(); });
      $("btn-tide-inc").addEventListener("click", () => { char.tideTokens = Math.min(st.level, (char.tideTokens || 0) + 1); saveCharacter(char, true); renderSheet(); });
    }
  }

  // --- ABA 2: CARTAS DE DOMÍNIO ---
  function renderTabCartas(container, char, st) {
    const hand = (char.cardsHand || []).map(getCardById).filter(Boolean);
    const vault = (char.cardsVault || []).map(getCardById).filter(Boolean);

    const renderCardBox = (card, location) => {
      const dom = DATA.domains[card.domain];
      const tokens = Number((char.cardTokens || {})[card.id] || 0);
      const isUsed = !!(char.cardsUsed || {})[card.id];
      const actionBtn =
        location === "hand"
          ? `<button class="btn btn-ghost btn-xs" data-card-move="toVault" data-cid="${card.id}">Enviar à Reserva</button>`
          : `<button class="btn btn-gold-outline btn-xs" data-card-move="toHand" data-cid="${card.id}">Trazer à Mão (${card.recall} PF)</button>`;
      return `
        <div class="domain-card ${isUsed ? "card-used" : ""}" style="--dom-color:${dom.color}">
          <div>
            <div class="domain-card-head"><h4>${esc(card.name)}</h4><span class="badge badge-domain" style="background:${dom.color}">${dom.icon} ${card.domain}</span></div>
            <div class="domain-card-sub">${esc(card.type)} · Nv. ${card.level} · Troca: <strong>${card.recall} PF</strong></div>
            <p class="domain-card-desc">${esc(card.desc)}</p>
          </div>
          <div>
            <div class="card-tokens-bar">
              <div class="stepper-ctrl">
                <span class="muted">Marcadores:</span>
                <button class="btn btn-ghost btn-xs" data-card-tok="${card.id}" data-d="-1">–</button>
                <strong>${tokens}</strong>
                <button class="btn btn-ghost btn-xs" data-card-tok="${card.id}" data-d="1">+</button>
              </div>
              <button class="btn ${isUsed ? "btn-gold-outline" : "btn-ghost"} btn-xs" data-card-used="${card.id}" title="Marcar carta como usada neste descanso">${isUsed ? "↺ Reativar" : "✓ Usada"}</button>
            </div>
            <div class="domain-card-foot">${actionBtn}<button class="btn btn-danger btn-xs" data-card-remove="${card.id}">✕</button></div>
          </div>
        </div>`;
    };

    container.innerHTML = `
      <div class="panel">
        <div class="panel-title">
          <span>Mão Ativa (${hand.length} / 5 cartas)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-gold-outline btn-sm" id="btn-add-custom-card">✦ Carta Homebrew</button><button class="btn btn-primary btn-sm" id="btn-open-grimoire">+ Grimório</button></div>
        </div>
        ${hand.length ? `<div class="cards-grid">${hand.map((c) => renderCardBox(c, "hand")).join("")}</div>` : `<p class="muted">Nenhuma carta na mão ativa.</p>`}
      </div>
      <div class="panel">
        <div class="panel-title"><span>Reserva (${vault.length} cartas)</span><span class="small muted">Trocar em cena custa o Custo de Troca em PF.</span></div>
        ${vault.length ? `<div class="cards-grid">${vault.map((c) => renderCardBox(c, "vault")).join("")}</div>` : `<p class="muted">Reserva vazia.</p>`}
      </div>`;

    $("btn-open-grimoire").addEventListener("click", () => openGrimoireModal(char, st));
    $("btn-add-custom-card").addEventListener("click", () => openCustomCardModal(char));
    container.querySelectorAll("[data-card-move]").forEach((btn) => btn.addEventListener("click", () => {
      const cid = btn.dataset.cid, card = getCardById(cid);
      if (btn.dataset.cardMove === "toVault") {
        char.cardsHand = char.cardsHand.filter((x) => x !== cid);
        if (!char.cardsVault.includes(cid)) char.cardsVault.push(cid);
        toast(`"${card.name}" movida para a Reserva.`);
      } else {
        if (char.cardsHand.length >= 5) { toast("Mão cheia (máx. 5). Envie uma carta à Reserva primeiro."); return; }
        char.cardsVault = char.cardsVault.filter((x) => x !== cid);
        char.cardsHand.push(cid);
        if (card.recall > 0) char.stressMarked = Math.min(st.maxStress, (char.stressMarked || 0) + card.recall);
        toast(`"${card.name}" trazida à mão (+${card.recall} PF).`);
      }
      saveCharacter(char, true);
      renderSheet();
    }));
    container.querySelectorAll("[data-card-remove]").forEach((btn) => btn.addEventListener("click", () => {
      const cid = btn.dataset.cardRemove;
      char.cardsHand = char.cardsHand.filter((x) => x !== cid);
      char.cardsVault = char.cardsVault.filter((x) => x !== cid);
      saveCharacter(char, true);
      renderSheet();
    }));
    container.querySelectorAll("[data-card-tok]").forEach((btn) => btn.addEventListener("click", () => {
      const cid = btn.dataset.cardTok, d = Number(btn.dataset.d);
      char.cardTokens = char.cardTokens || {};
      char.cardTokens[cid] = Math.max(0, Number(char.cardTokens[cid] || 0) + d);
      saveCharacter(char, true);
      renderSheet();
    }));
    container.querySelectorAll("[data-card-used]").forEach((btn) => btn.addEventListener("click", () => {
      const cid = btn.dataset.cardUsed;
      char.cardsUsed = char.cardsUsed || {};
    char.customCards = char.customCards || [];
    char.macros = char.macros || [];
      char.cardsUsed[cid] = !char.cardsUsed[cid];
      saveCharacter(char, true);
      renderSheet();
    }));
  }

  // --- ABA 3: HABILIDADES (INCLUINDO MULTICLASSE) ---
  function renderTabHabilidades(container, char, st) {
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Habilidades de Classe — ${esc(st.cls.name)}</span></div>
        <div class="feature-block"><h4>✦ Habilidade de Esperança: ${esc(st.cls.hopeFeature.name)} (3 Esp.)</h4><p>${esc(st.cls.hopeFeature.desc)}</p></div>
        ${st.cls.classFeatures.map((f) => `<div class="feature-block"><h4>${esc(f.name)}</h4><p>${esc(f.desc)}</p></div>`).join("")}
      </div>

      ${st.multiCls ? `
      <div class="panel">
        <div class="panel-title">
          <span>Multiclasse — ${esc(st.multiCls.name)}</span>
          <span class="badge badge-gold">Domínio: ${esc(char.multiclassDomain)}</span>
        </div>
        ${st.multiCls.classFeatures.map((f) => `<div class="feature-block"><h4>${esc(f.name)}</h4><p>${esc(f.desc)}</p></div>`).join("")}
      </div>` : ""}

      <div class="panel">
        <div class="panel-title">
          <span>Subclasse — ${esc(st.sub.name)}</span>
          <span class="badge badge-gold">${char.subclassTier === "maestria" ? "Maestria" : char.subclassTier === "especializacao" ? "Especialização" : "Fundamental"}</span>
        </div>
        <div class="feature-block"><h4>Fundamental</h4><p>${esc(st.sub.fundamental)}</p></div>
        <div class="feature-block" style="opacity:${char.subclassTier === "fundamental" ? "0.5" : "1"}"><h4>Especialização</h4><p>${esc(st.sub.especializacao)}</p></div>
        <div class="feature-block" style="opacity:${char.subclassTier === "maestria" ? "1" : "0.5"}"><h4>Maestria</h4><p>${esc(st.sub.maestria)}</p></div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Herança — ${char.mixedAncestry ? `${esc(st.anc1.name)} / ${esc(st.anc2.name)}` : esc(st.anc1.name)} & ${esc(st.comm.name)}</span></div>
        <div class="feature-block"><h4>Ancestralidade (1ª): ${esc(st.ancF1.name)}</h4><p>${esc(st.ancF1.desc)}</p></div>
        <div class="feature-block"><h4>Ancestralidade (2ª): ${esc(st.ancF2.name)}</h4><p>${esc(st.ancF2.desc)}</p></div>
        <div class="feature-block"><h4>Comunidade (${esc(st.comm.name)}): ${esc(st.comm.feature.name)}</h4><p>${esc(st.comm.feature.desc)}</p></div>
      </div>`;
  }

  // --- ABA 4: EQUIPAMENTO, HOMEBREW & MOCHILA ESTRUTURADA ---
  function renderTabEquipamento(container, char, st) {
    const g = char.gold || { punhados: 1, bolsas: 0, baus: 0 };
    const allWp = getAllPrimaryWeapons(char);
    const allWs = getAllSecondaryWeapons(char);
    const allArm = getAllArmors(char);

    const presets = [
      { name: "Poção de Vida Menor", type: "Consumível", desc: "Recupere 1d4 PV" },
      { name: "Poção de Fadiga Menor", type: "Consumível", desc: "Recupere 1d4 PF" },
      { name: "Poção de Vida Maior", type: "Consumível", desc: "Recupere 1d8+2 PV" },
      { name: "Tocha", type: "Equipamento", desc: "Ilumina área próxima" }
    ];

    container.innerHTML = `
      <div class="panel">
        <div class="panel-title">
          <span>Armas & Armadura</span>
          <button class="btn btn-gold-outline btn-xs" id="btn-add-homebrew">✦ Criar Homebrew</button>
        </div>
        <div class="form-grid-3">
          <div>
            <label class="field-label">Arma Principal</label>
            <select id="eq-wp">
              <option value="">Nenhuma</option>
              ${allWp.map((w) => `<option value="${w.id}" ${w.id === char.primaryWeaponId ? "selected" : ""}>${w.homebrew ? "[HB] " : `[P${w.tier}] `}${esc(w.name)} (${w.damage} ${w.dmgType})</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label">Arma Secundária / Escudo</label>
            <select id="eq-ws">
              <option value="">Nenhuma</option>
              ${allWs.map((w) => `<option value="${w.id}" ${w.id === char.secondaryWeaponId ? "selected" : ""}>${w.homebrew ? "[HB] " : `[P${w.tier}] `}${esc(w.name)} (${w.damage} ${w.dmgType})</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label">Armadura Ativa</label>
            <select id="eq-armor">
              ${allArm.map((a) => `<option value="${a.id}" ${a.id === char.armorId ? "selected" : ""}>${a.homebrew ? "[HB] " : `[P${a.tier}] `}${esc(a.name)} (${a.major}/${a.severe} · ${a.score} PA)</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Ouro</span><span class="small muted">10 Punhados = 1 Bolsa · 10 Bolsas = 1 Baú</span></div>
        <div class="gold-grid">
          ${[["punhados", "Punhados"], ["bolsas", "Bolsas"], ["baus", "Baús"]].map(([k, lbl]) => `
            <div class="gold-box">
              <small>${lbl}</small>
              <div class="stepper-ctrl">
                <button class="btn btn-ghost btn-xs" data-gold="${k}" data-delta="-1">–</button>
                <strong>${g[k] || 0}</strong>
                <button class="btn btn-ghost btn-xs" data-gold="${k}" data-delta="1">+</button>
              </div>
            </div>`).join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <span>Mochila & Consumíveis (${char.items.length})</span>
          <button class="btn btn-primary btn-xs" id="btn-add-item">+ Novo Item</button>
        </div>
        <div class="inv-presets">
          ${presets.map((p, i) => `<button class="btn btn-ghost btn-xs" data-preset-item="${i}">+ ${esc(p.name)}</button>`).join("")}
        </div>
        ${char.items.length ? char.items.map((it, i) => `
          <div class="inv-item-row">
            <div class="inv-item-info">
              <strong>${esc(it.name)}</strong> <span class="badge">${esc(it.type)}</span>
              ${it.desc ? `<div class="small muted">${esc(it.desc)}</div>` : ""}
            </div>
            <div class="inv-item-actions">
              <button class="btn btn-ghost btn-xs" data-it-qty="${i}" data-d="-1">–</button>
              <strong>${it.qty || 1}</strong>
              <button class="btn btn-ghost btn-xs" data-it-qty="${i}" data-d="1">+</button>
              ${it.type === "Consumível" ? `<button class="btn btn-hope btn-xs" data-it-use="${i}">✦ Usar</button>` : ""}
              <button class="btn btn-danger btn-xs" data-it-del="${i}">✕</button>
            </div>
          </div>`).join("") : `<p class="small muted">Mochila vazia. Use os atalhos acima ou clique em "+ Novo Item".</p>`}
        <label class="field-label" style="margin-top:14px">Anotações Livres de Inventário / Tesouros</label>
        <textarea id="eq-inv" rows="3" placeholder="Detalhes extras de itens...">${esc(char.inventory || "")}</textarea>
      </div>`;

    $("eq-wp").addEventListener("change", (e) => { char.primaryWeaponId = e.target.value; saveCharacter(char, true); renderSheet(); });
    $("eq-ws").addEventListener("change", (e) => { char.secondaryWeaponId = e.target.value; saveCharacter(char, true); renderSheet(); });
    $("eq-armor").addEventListener("change", (e) => { char.armorId = e.target.value; char.armorMarked = 0; saveCharacter(char, true); renderSheet(); });
    $("btn-add-homebrew").addEventListener("click", () => openHomebrewModal(char));

    container.querySelectorAll("[data-gold]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.gold, d = Number(b.dataset.delta);
      char.gold = char.gold || { punhados: 0, bolsas: 0, baus: 0 };
      char.gold[k] = Math.max(0, (char.gold[k] || 0) + d);
      saveCharacter(char, true);
      renderSheet();
    }));

    container.querySelectorAll("[data-preset-item]").forEach((b) => b.addEventListener("click", () => {
      const p = presets[Number(b.dataset.presetItem)];
      const existing = char.items.find((x) => x.name === p.name);
      if (existing) existing.qty = (existing.qty || 1) + 1;
      else char.items.push({ id: uid(), name: p.name, qty: 1, type: p.type, desc: p.desc });
      saveCharacter(char, true);
      renderSheet();
      toast(`${p.name} adicionado!`);
    }));

    $("btn-add-item").addEventListener("click", () => {
      openModal(
        "Novo Item na Mochila",
        `
        <div class="form-grid-2">
          <div><label class="field-label">Nome *</label><input type="text" id="it-name" placeholder="Ex: Antídoto, Amuleto..."></div>
          <div><label class="field-label">Tipo</label><select id="it-type"><option>Consumível</option><option>Equipamento</option><option>Tesouro</option></select></div>
        </div>
        <div class="form-grid-2" style="margin-top:10px">
          <div><label class="field-label">Quantidade</label><input type="number" id="it-qty" value="1" min="1"></div>
          <div><label class="field-label">Efeito / Descrição</label><input type="text" id="it-desc" placeholder="Ex: Recupere 1d4 PV"></div>
        </div>`,
        `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
         <button class="btn btn-primary" id="it-save">Adicionar</button>`
      );
      $("it-save").addEventListener("click", () => {
        const name = $("it-name").value.trim();
        if (!name) return;
        char.items.push({ id: uid(), name, type: $("it-type").value, qty: Number($("it-qty").value || 1), desc: $("it-desc").value.trim() });
        saveCharacter(char, true);
        closeModal();
        renderSheet();
      });
    });

    container.querySelectorAll("[data-it-qty]").forEach((b) => b.addEventListener("click", () => {
      const it = char.items[Number(b.dataset.itQty)];
      it.qty = Math.max(0, (it.qty || 1) + Number(b.dataset.d));
      if (it.qty === 0) char.items.splice(Number(b.dataset.itQty), 1);
      saveCharacter(char, true);
      renderSheet();
    }));

    container.querySelectorAll("[data-it-use]").forEach((b) => b.addEventListener("click", () => {
      const idx = Number(b.dataset.itUse);
      const it = char.items[idx];
      let msg = `Usou ${it.name}!`;
      if (/vida/i.test(it.name) || /pv/i.test(it.desc || "")) {
        const heal = /maior/i.test(it.name) ? rollDie(8) + 2 : rollDie(4);
        char.hpMarked = Math.max(0, (char.hpMarked || 0) - heal);
        msg = `Usou ${it.name}: recuperou ${heal} PV!`;
      } else if (/fadiga/i.test(it.name) || /pf/i.test(it.desc || "")) {
        const heal = rollDie(4);
        char.stressMarked = Math.max(0, (char.stressMarked || 0) - heal);
        msg = `Usou ${it.name}: recuperou ${heal} PF!`;
      }
      it.qty = (it.qty || 1) - 1;
      if (it.qty <= 0) char.items.splice(idx, 1);
      saveCharacter(char, true);
      renderSheet();
      toast(msg);
    }));

    container.querySelectorAll("[data-it-del]").forEach((b) => b.addEventListener("click", () => {
      char.items.splice(Number(b.dataset.itDel), 1);
      saveCharacter(char, true);
      renderSheet();
    }));

    $("eq-inv").addEventListener("input", (e) => { char.inventory = e.target.value; saveCharacter(char, true); });
  }

  function openHomebrewModal(char) {
    openModal(
      "Criar Equipamento Customizado (Homebrew)",
      `
      <div class="form-grid-2">
        <div>
          <label class="field-label">Tipo</label>
          <select id="hb-kind">
            <option value="wp">Arma Principal</option>
            <option value="ws">Arma Secundária / Escudo</option>
            <option value="arm">Armadura</option>
          </select>
        </div>
        <div><label class="field-label">Nome *</label><input type="text" id="hb-name" placeholder="Ex: Lâmina do Crepúsculo"></div>
      </div>
      <div id="hb-weapon-fields" class="form-grid-3" style="margin-top:10px">
        <div><label class="field-label">Atributo</label><select id="hb-attr">${DATA.attributes.map((a) => `<option>${a.label}</option>`).join("")}</select></div>
        <div><label class="field-label">Dano (ex: d10+4)</label><input type="text" id="hb-dmg" value="d8+2"></div>
        <div><label class="field-label">Tipo de Dano</label><select id="hb-dmgtype"><option value="fís">Físico</option><option value="mág">Mágico</option></select></div>
        <div><label class="field-label">Alcance</label><select id="hb-range"><option>Corpo a corpo</option><option>Muito próximo</option><option>Próximo</option><option>Distante</option><option>Muito distante</option></select></div>
        <div><label class="field-label">Empunhadura</label><select id="hb-burden"><option>Uma mão</option><option>Duas mãos</option></select></div>
        <div><label class="field-label">Habilidade</label><input type="text" id="hb-feat" placeholder="Opcional"></div>
      </div>
      <div id="hb-armor-fields" class="form-grid-3 hidden" style="margin-top:10px">
        <div><label class="field-label">Limiar Maior Base</label><input type="number" id="hb-maj" value="8"></div>
        <div><label class="field-label">Limiar Grave Base</label><input type="number" id="hb-sev" value="18"></div>
        <div><label class="field-label">Armadura Base (PA)</label><input type="number" id="hb-pa" value="4"></div>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="hb-save">✦ Salvar & Equipar</button>`
    );

    $("hb-kind").addEventListener("change", (e) => {
      const isArm = e.target.value === "arm";
      $("hb-weapon-fields").classList.toggle("hidden", isArm);
      $("hb-armor-fields").classList.toggle("hidden", !isArm);
    });

    $("hb-save").addEventListener("click", () => {
      const kind = $("hb-kind").value;
      const name = $("hb-name").value.trim();
      if (!name) { toast("Informe um nome."); return; }
      const id = "hb_" + uid();

      if (kind === "arm") {
        char.customArmors.push({ id, name, tier: 1, major: Number($("hb-maj").value || 7), severe: Number($("hb-sev").value || 15), score: Number($("hb-pa").value || 4), evasionMod: 0, feature: "Homebrew", homebrew: true });
        char.armorId = id;
        char.armorMarked = 0;
      } else {
        const obj = { id, name, tier: 1, category: $("hb-dmgtype").value === "mág" ? "Mágica" : "Física", attr: $("hb-attr").value, range: $("hb-range").value, damage: $("hb-dmg").value.trim() || "d8", dmgType: $("hb-dmgtype").value, burden: $("hb-burden").value, feature: $("hb-feat").value.trim() || "Homebrew", homebrew: true };
        if (kind === "wp") { char.customWeaponsPrimary.push(obj); char.primaryWeaponId = id; }
        else { char.customWeaponsSecondary.push(obj); char.secondaryWeaponId = id; }
      }
      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`"${name}" criado e equipado!`);
    });
  }

  // --- ABA 5: HISTÓRIA & NOTAS ---
  function renderTabNotas(container, char, st) {
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Identidade & Ajustes Rápidos</span><button class="btn btn-gold-outline btn-xs" id="btn-note-avatar">📷 Retrato</button></div>
        <div class="form-grid-3">
          <div><label class="field-label">Nome</label><input type="text" id="note-name" value="${esc(char.name)}"></div>
          <div><label class="field-label">Pronomes</label><input type="text" id="note-pronouns" value="${esc(char.pronouns || "")}"></div>
          <div><label class="field-label">Cicatrizes (0–6)</label><input type="number" id="note-scars" min="0" max="6" value="${char.scars || 0}"></div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-title"><span>Origem & Perguntas da Classe</span></div>
        <p class="small muted">${st.cls.backgroundQuestions.map((q) => `• ${esc(q)}`).join("<br>")}</p>
        <textarea id="note-bg" rows="4" placeholder="História do personagem...">${esc(char.background || "")}</textarea>
      </div>
      <div class="panel">
        <div class="panel-title"><span>Vínculos com o Grupo</span></div>
        <p class="small muted">${st.cls.connections.map((q) => `• ${esc(q)}`).join("<br>")}</p>
        <textarea id="note-conn" rows="4" placeholder="Vínculos...">${esc(char.connections || "")}</textarea>
      </div>
      <div class="panel">
        <div class="panel-title"><span>Anotações de Campanha</span></div>
        <textarea id="note-misc" rows="5" placeholder="NPCs, pistas, locais...">${esc(char.notes || "")}</textarea>
      </div>`;

    $("btn-note-avatar").addEventListener("click", () => openAvatarModal(char));
    $("note-name").addEventListener("change", (e) => { char.name = e.target.value.trim() || "Sem Nome"; saveCharacter(char, true); renderSheet(); });
    $("note-pronouns").addEventListener("change", (e) => { char.pronouns = e.target.value.trim(); saveCharacter(char, true); renderSheet(); });
    $("note-scars").addEventListener("change", (e) => {
      char.scars = Math.max(0, Math.min(6, Number(e.target.value) || 0));
      char.hope = Math.min(char.hope ?? 2, 6 - char.scars);
      saveCharacter(char, true);
      renderSheet();
    });
    $("note-bg").addEventListener("input", (e) => { char.background = e.target.value; saveCharacter(char, true); });
    $("note-conn").addEventListener("input", (e) => { char.connections = e.target.value; saveCharacter(char, true); });
    $("note-misc").addEventListener("input", (e) => { char.notes = e.target.value; saveCharacter(char, true); });
  }

  // --- ABAS CONDICIONAIS: FORMA DE FERA & COMPANHEIRO ---
  function renderTabFera(container, char, st) {
    const forms = DATA.beastforms.filter((f) => f.tier <= st.tier);
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title">
          <span>Formas de Fera (até ${st.tier}º Patamar)</span>
          ${char.activeBeastform ? `<button class="btn btn-danger btn-xs" id="btn-revert-form">Reverter Forma</button>` : `<span class="small muted">Marque 1 PF para se transformar</span>`}
        </div>
        <div class="select-grid">
          ${forms.map((f) => `
            <div class="choice-card ${char.activeBeastform === f.name ? "selected" : ""}" data-bf="${esc(f.name)}">
              <h4>${esc(f.name)} <span class="badge badge-gold">P${f.tier}</span></h4>
              <p><strong>${esc(f.attr)}</strong> · Evasão ${esc(f.evasion)}</p>
              <p>${esc(f.attack)}</p>
              <p class="muted" style="margin-top:4px">${esc(f.notes)}</p>
            </div>`).join("")}
        </div>
      </div>`;
    if ($("btn-revert-form")) $("btn-revert-form").addEventListener("click", () => { char.activeBeastform = ""; saveCharacter(char, true); renderSheet(); });
    container.querySelectorAll("[data-bf]").forEach((el) => el.addEventListener("click", () => {
      char.activeBeastform = el.dataset.bf;
      char.stressMarked = Math.min(st.maxStress, (char.stressMarked || 0) + 1);
      saveCharacter(char, true);
      toast(`Forma de Fera: ${el.dataset.bf} (+1 PF)!`);
      renderSheet();
    }));
  }

  function renderTabCompanheiro(container, char) {
    const cp = char.companion || { name: "Companheiro", species: "Lobo", evasion: 10, stressMarked: 0, maxStress: 3, damageDie: "d6", range: "Corpo a corpo", exp1: { name: "Rastrear", value: 2 }, exp2: { name: "Intimidar", value: 2 }, notes: "" };
    char.companion = cp;
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Companheiro Animal</span></div>
        <div class="form-grid-3">
          <div><label class="field-label">Nome</label><input type="text" id="cp-name" value="${esc(cp.name)}"></div>
          <div><label class="field-label">Espécie</label><input type="text" id="cp-species" value="${esc(cp.species)}"></div>
          <div><label class="field-label">Evasão</label><input type="number" id="cp-ev" value="${cp.evasion}"></div>
        </div>
        <div class="form-grid-3" style="margin-top:12px">
          <div><label class="field-label">Dado de Dano</label><select id="cp-die">${["d6", "d8", "d10", "d12"].map((d) => `<option value="${d}" ${cp.damageDie === d ? "selected" : ""}>${d}</option>`).join("")}</select></div>
          <div><label class="field-label">Exp. 1 (+${cp.exp1.value})</label><input type="text" id="cp-e1" value="${esc(cp.exp1.name)}"></div>
          <div><label class="field-label">Exp. 2 (+${cp.exp2.value})</label><input type="text" id="cp-e2" value="${esc(cp.exp2.name)}"></div>
        </div>
        <div style="margin-top:12px">
          <label class="field-label">PF do Companheiro (${cp.stressMarked}/${cp.maxStress})</label>
          <div class="tracker-pips">${Array.from({ length: cp.maxStress }, (_, i) => `<button class="pip ${i < cp.stressMarked ? "filled-stress" : ""}" data-cp-pip="${i}">${i < cp.stressMarked ? "●" : ""}</button>`).join("")}</div>
        </div>
        <div style="margin-top:12px"><label class="field-label">Anotações</label><textarea id="cp-notes" rows="3">${esc(cp.notes || "")}</textarea></div>
      </div>`;
    $("cp-name").addEventListener("input", (e) => { cp.name = e.target.value; saveCharacter(char, true); });
    $("cp-species").addEventListener("input", (e) => { cp.species = e.target.value; saveCharacter(char, true); });
    $("cp-ev").addEventListener("change", (e) => { cp.evasion = Number(e.target.value) || 10; saveCharacter(char, true); });
    $("cp-die").addEventListener("change", (e) => { cp.damageDie = e.target.value; saveCharacter(char, true); });
    $("cp-e1").addEventListener("input", (e) => { cp.exp1.name = e.target.value; saveCharacter(char, true); });
    $("cp-e2").addEventListener("input", (e) => { cp.exp2.name = e.target.value; saveCharacter(char, true); });
    $("cp-notes").addEventListener("input", (e) => { cp.notes = e.target.value; saveCharacter(char, true); });
    container.querySelectorAll("[data-cp-pip]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.cpPip);
      cp.stressMarked = i + 1 === cp.stressMarked ? i : i + 1;
      saveCharacter(char, true);
      renderSheet();
    }));
  }

  // =========================================================================
  // VIEW 4: MODO MESA / MESTRE (TEMPO REAL FIREBASE + MODO LOCAL OFFLINE)
  // =========================================================================
  function unsubscribeActiveCampaign() {
    if (state.campaignUnsub) {
      state.campaignUnsub();
      state.campaignUnsub = null;
    }
  }

  function connectCampaignRealtime(code) {
    unsubscribeActiveCampaign();
    if (!code || !FB || !FB.getUser() || !navigator.onLine) return;
    state.campaignCode = code.trim().toUpperCase();
    saveCampaignLocalState();

    state.campaignUnsub = FB.subscribeCampaign(
      state.campaignCode,
      (campData) => {
        state.campaignData = campData;
        if (state.view === "campaign") renderCampaignView();
      },
      (members) => {
        state.campaignMembers = members;
        if (state.view === "campaign") renderCampaignView();
      },
      (rolls) => {
        state.campaignRolls = rolls;
        if (state.view === "campaign") renderCampaignView();
      }
    );
  }

  function renderCampaignView() {
    const box = $("campaign-content");
    const user = FB ? FB.getUser() : null;
    const isOnlineCamp = !!(user && navigator.onLine && state.campaignCode && state.campaignData);
    const activeData = isOnlineCamp ? state.campaignData : state.localGm;
    const isGm = !isOnlineCamp || (user && state.campaignData && state.campaignData.gmUid === user.uid);
    const fearCount = Number(activeData.fearPool || 0);
    const countdowns = activeData.countdowns || [];

    box.innerHTML = `
      <div class="campaign-hero">
        <div>
          <h1>${isOnlineCamp ? `⚔ ${esc(state.campaignData.name)}` : "⚔ Mesa & Escudo do Mestre"}</h1>
          <p class="small muted">${
            isOnlineCamp
              ? `Mestre: ${esc(state.campaignData.gmName)} · Sincronização ao vivo ativa`
              : "Use a Pilha de Medo e Contagens Dinâmicas offline agora mesmo, ou crie/entre em uma Mesa Online com o Google."
          }</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          ${
            isOnlineCamp
              ? `<button class="campaign-code-pill" id="btn-copy-code" title="Clique para copiar o código">${esc(state.campaignCode)} ❐</button>
                 <button class="btn btn-danger btn-sm" id="btn-leave-camp">Sair da Mesa</button>`
              : `<button class="btn btn-primary btn-sm" id="btn-create-camp">✦ Criar Mesa Online</button>
                 <button class="btn btn-gold-outline btn-sm" id="btn-join-camp">🔗 Entrar por Código</button>`
          }
        </div>
      </div>

      ${
        isOnlineCamp
          ? `<div class="panel">
              <div class="panel-title"><span>Vincular Personagem à Mesa</span></div>
              <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
                <select id="camp-link-char" style="max-width:340px">
                  <option value="">— Apenas assistir / Modo Mestre —</option>
                  ${state.characters.map((c) => `<option value="${c.id}" ${c.id === state.campaignLinkedCharId ? "selected" : ""}>${esc(c.name)} (Nv. ${c.level || 1})</option>`).join("")}
                </select>
                <span class="small muted">Ao vincular, alterações de PV, PF, Esperança, Condições e Rolagens aparecem ao vivo para o grupo!</span>
              </div>
            </div>`
          : ""
      }

      <div class="sheet-grid-main">
        <!-- Pilha de Pontos de Medo do Mestre -->
        <div class="panel">
          <div class="panel-title">
            <span>Pilha de Pontos de Medo (${fearCount} / 12)</span>
            ${isGm ? `<div style="display:flex;gap:6px"><button class="btn btn-ghost btn-xs" id="btn-fear-dec">–1</button><button class="btn btn-gold-outline btn-xs" id="btn-fear-inc">+1 Medo</button></div>` : `<span class="badge badge-fear">Controlado pelo Mestre</span>`}
          </div>
          <div class="fear-pool-row">
            ${Array.from({ length: 12 }, (_, i) => `<button class="fear-pip ${i < fearCount ? "filled" : ""}" data-fear-pip="${i}" ${isGm ? "" : "disabled"} title="${i + 1} Medo">${i < fearCount ? "✦" : ""}</button>`).join("")}
          </div>
        </div>

        <!-- Contagens Dinâmicas (Clocks) -->
        <div class="panel">
          <div class="panel-title">
            <span>Contagens Dinâmicas (${countdowns.length})</span>
            ${isGm ? `<button class="btn btn-primary btn-xs" id="btn-add-clock">+ Nova Contagem</button>` : ""}
          </div>
          ${countdowns.length ? countdowns.map((cl, i) => `
            <div class="countdown-card">
              <div>
                <strong>${esc(cl.name)}</strong> <span class="badge badge-gold">${cl.current} / ${cl.max}</span>
                <div class="countdown-pips">
                  ${Array.from({ length: cl.max }, (_, k) => `<button class="clock-pip ${k < cl.current ? "filled" : ""}" data-clock-idx="${i}" data-clock-pip="${k}" ${isGm ? "" : "disabled"}></button>`).join("")}
                </div>
              </div>
              ${isGm ? `<button class="btn btn-danger btn-xs" data-del-clock="${i}">✕</button>` : ""}
            </div>`).join("") : `<p class="small muted">Nenhuma contagem ativa (ex: "Ritual dos Cultistas 0/6", "Reforços Chegando 0/4").</p>`}
        </div>
      </div>

      <div class="sheet-grid-main">
        <!-- Rastreador de Encontro (Bestiário Oficial) -->
        <div class="panel">
          <div class="panel-title">
            <span>Rastreador de Encontro (${(activeData.encounter || []).length})</span>
            ${isGm ? `<div style="display:flex;gap:6px"><button class="btn btn-primary btn-xs" id="btn-open-bestiary">+ Bestiário</button><button class="btn btn-secondary btn-xs" id="btn-add-hb-adv">+ Inimigo</button><button class="btn btn-gold-outline btn-xs" id="btn-open-treasure">🎁 Tesouros</button></div>` : `<button class="btn btn-gold-outline btn-xs" id="btn-open-treasure">🎁 Tesouros</button>`}
          </div>
          ${(() => {
            const pCount = Number(activeData.playerCount || Math.max(1, state.campaignMembers.length || 4));
            const budget = pCount * 3 + 2;
            const costOf = (t) => /solo/i.test(t) ? 5 : /líder|brutamonte|atirador/i.test(t) ? 3 : /lacaio/i.test(t) ? 1 : 2;
            const spent = (activeData.encounter || []).reduce((acc, e) => acc + costOf(e.type || ""), 0);
            const ratio = spent / Math.max(1, budget);
            const diffBadge = spent === 0 ? "Sem inimigos" : ratio <= 0.7 ? "Leve" : ratio <= 1.05 ? "Equilibrado" : ratio <= 1.35 ? "Intenso" : "Mortal";
            const badgeCls = ratio > 1.35 ? "badge-fear" : ratio > 0.7 ? "badge-gold" : "badge-hope";
            return `<div class="budget-bar">
              <div><strong>Pontos de Batalha:</strong> ${spent} / ${budget} <span class="badge ${badgeCls}">${diffBadge}</span></div>
              ${isGm ? `<div class="stepper-ctrl"><span class="muted">Jogadores:</span><button class="btn btn-ghost btn-xs" id="btn-bp-dec">–</button><strong>${pCount}</strong><button class="btn btn-ghost btn-xs" id="btn-bp-inc">+</button></div>` : ""}
            </div>`;
          })()}
          ${(activeData.encounter || []).length ? (activeData.encounter || []).map((en, i) => `
            <div class="encounter-card">
              <div class="encounter-head">
                <div>
                  <strong>${esc(en.name)}</strong> <span class="badge badge-gold">P${en.tier} · ${esc(en.type)}</span>
                  <div class="small muted">Dif. <strong>${en.difficulty}</strong> · Limiares <strong>${esc(en.thresholds)}</strong> · ATQ <strong>${esc(en.atkMod)}</strong> (${esc(en.atkDmg)})</div>
                </div>
                ${isGm ? `<button class="btn btn-danger btn-xs" data-del-enc="${i}">✕</button>` : ""}
              </div>
              <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">
                <div class="stepper-ctrl">
                  <span class="small muted">PV:</span>
                  ${isGm ? `<button class="btn btn-ghost btn-xs" data-enc-hp="${i}" data-d="-1">–</button>` : ""}
                  <strong>${en.hpMarked || 0}/${en.hp}</strong>
                  ${isGm ? `<button class="btn btn-danger btn-xs" data-enc-hp="${i}" data-d="1">+</button>` : ""}
                </div>
                <div class="stepper-ctrl">
                  <span class="small muted">PF:</span>
                  ${isGm ? `<button class="btn btn-ghost btn-xs" data-enc-pf="${i}" data-d="-1">–</button>` : ""}
                  <strong>${en.stressMarked || 0}/${en.stress}</strong>
                  ${isGm ? `<button class="btn btn-gold-outline btn-xs" data-enc-pf="${i}" data-d="1">+</button>` : ""}
                </div>
                ${isGm ? `<div style="display:flex;gap:5px;margin-left:auto;flex-wrap:wrap"><button class="btn btn-ghost btn-xs" data-enc-tierup="${i}" ${en.tier >= 4 ? "disabled" : ""} title="Subir 1 Patamar">⬆ P${Math.min(4, Number(en.tier || 1) + 1)}</button><button class="btn btn-gold-outline btn-xs" data-enc-atk="${i}" title="Rolar 1d20 + ATQ">🎲 Atacar</button><button class="btn btn-danger btn-xs" data-enc-dmg="${i}" title="Rolar dano do inimigo">⚔ Dano</button></div>` : ""}
              </div>
              ${(en.experiences || (en.features && en.features.length) || en.motives) ? `
              <details class="enc-details">
                <summary>Ver Experiências & Habilidades (${(en.features || []).length})</summary>
                <div style="margin-top:6px">
                  ${en.motives ? `<p class="adv-motives"><strong>Motivações:</strong> ${esc(en.motives)}</p>` : ""}
                  ${en.experiences ? `<div class="adv-exp-tag"><strong>Experiências:</strong> ${esc(en.experiences)}</div>` : ""}
                  ${renderAdversaryFeaturesHtml(en.features)}
                </div>
              </details>` : ""}
            </div>`).join("") : `<p class="small muted">Nenhum adversário na cena. Clique em <strong>+ Bestiário</strong> para adicionar dos 111 inimigos oficiais.</p>`}

          <!-- Ambiente da Cena -->
          <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border)">
            <label class="field-label">Ambiente Ativo da Cena (${(DATA.environments || []).length} Oficiais)</label>
            <select id="camp-env-sel" ${isGm ? "" : "disabled"}>
              <option value="">— Nenhum ambiente selecionado —</option>
              ${(DATA.environments || []).map((ev) => `<option value="${ev.id}" ${ev.id === activeData.activeEnvironmentId ? "selected" : ""}>[P${ev.tier}] ${esc(ev.name)} (${ev.type} · Dif. ${ev.difficulty})</option>`).join("")}
            </select>
            ${(() => {
              const ev = (DATA.environments || []).find((x) => x.id === activeData.activeEnvironmentId);
              return ev ? `<div class="preview-box" style="margin-top:8px"><strong>${esc(ev.name)}</strong> (Dif. ${ev.difficulty})<p class="small" style="margin:4px 0 6px">${esc(ev.desc)}</p>${ev.impulses ? `<p class="small muted" style="margin:0 0 8px"><strong>Impulsos:</strong> ${esc(ev.impulses)}</p>` : ""}${renderAdversaryFeaturesHtml(ev.features)}</div>` : "";
            })()}
          </div>
        </div>

        <!-- Feed de Rolagens Compartilhado em Tempo Real -->
        <div class="panel">
          <div class="panel-title"><span>Feed de Rolagens ao Vivo</span><span class="small muted">${isOnlineCamp ? "Sincronizado" : "Entre em uma Mesa Online"}</span></div>
          <div class="feed-list">
            ${isOnlineCamp && state.campaignRolls.length ? state.campaignRolls.map((r) => `
              <div class="feed-item feed-${esc(r.kind || "hope")}">
                <div><strong>${esc(r.charName || r.playerName)}</strong>: ${esc(r.summary)}</div>
                ${isGm && r.kind === "fear" ? `<button class="btn btn-gold-outline btn-xs" data-add-fear-roll="1">+1 Medo</button>` : ""}
              </div>`).join("") : `<p class="small muted">Quando jogadores vinculados rolarem 2d12 ou Dano, as rolagens aparecerão aqui em tempo real.</p>`}
          </div>
        </div>
      </div>

      ${
        isOnlineCamp
          ? `<div class="panel">
              <div class="panel-title">
                <span>Grupo na Mesa & Holofote (${state.campaignMembers.length})</span>
                ${isGm ? `<button class="btn btn-ghost btn-xs" id="btn-reset-spotlight">↺ Zerar Holofotes da Cena</button>` : ""}
              </div>
              ${
                state.campaignMembers.length
                  ? `<div class="party-grid">
                      ${state.campaignMembers.map((m) => {
                        const isSpot = activeData.spotlightUid === m.uid;
                        const acts = Number((activeData.spotlightCounts || {})[m.uid] || 0);
                        return `
                        <div class="party-card ${isSpot ? "in-spotlight" : ""}">
                          <div class="char-card-id-wrap" style="margin-bottom:10px">
                            <div class="char-monogram" style="--card-accent:${m.dom1 || "#e5b84b"};--card-accent-2:${m.dom2 || "#5ce1e6"}">${m.avatar ? `<img src="${m.avatar}" alt="">` : esc((m.name || "?").charAt(0).toUpperCase())}</div>
                            <div style="flex:1;min-width:0">
                              <strong>${esc(m.name)}</strong> <span class="badge badge-gold">Nv. ${m.level}</span> ${isSpot ? `<span class="badge badge-hope">✦ Em Foco</span>` : ""}
                              <div class="small muted">${esc(m.className)} · ${esc(m.playerName)}</div>
                            </div>
                          </div>
                          <div class="char-card-stats" style="margin-bottom:8px">
                            <div><span>Evasão</span><strong>${m.evasion}</strong></div>
                            <div><span>PV</span><strong>${m.maxHp - (m.hpMarked || 0)}/${m.maxHp}</strong></div>
                            <div><span>PF</span><strong>${m.stressMarked || 0}/${m.maxStress}</strong></div>
                            <div><span>Esp.</span><strong>${m.hope ?? 0}/${m.maxHope}</strong></div>
                          </div>
                          ${(m.conditions || []).length ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px">${m.conditions.map((cd) => `<span class="badge badge-fear">${esc(cd)}</span>`).join("")}</div>` : ""}
                          ${m.lastRoll ? `<div class="log-entry" style="margin-bottom:8px">🎲 ${esc(m.lastRoll)}</div>` : ""}
                          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                            <span class="small muted">Ações na cena: <strong>${acts}</strong></span>
                            ${isGm ? `<button class="btn ${isSpot ? "btn-primary" : "btn-gold-outline"} btn-xs" data-spot-uid="${esc(m.uid)}">✦ ${isSpot ? "Agir Novamente" : "Dar Foco"}</button>` : ""}
                          </div>
                        </div>`;
                      }).join("")}
                    </div>`
                  : `<p class="small muted">Nenhum jogador vinculou personagem ainda. Compartilhe o código <strong>${esc(state.campaignCode)}</strong> com a mesa!</p>`
              }
            </div>`
          : ""
      }

      <!-- Caderno da Campanha: Notas do Mestre / Quadro Público / Diário de Sessões -->
      <div class="sheet-grid-main">
        <div class="panel">
          <div class="panel-title"><span>Diário de Sessões (${(activeData.sessionLog || []).length})</span>${isGm ? `<button class="btn btn-primary btn-xs" id="btn-add-session">+ Nova Sessão</button>` : ""}</div>
          ${(activeData.sessionLog || []).length ? (activeData.sessionLog || []).map((s, i) => `
            <div class="session-entry">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <strong>${esc(s.title)}</strong>
                <div style="display:flex;gap:6px;align-items:center">
                  <span class="small muted">${esc(s.date || "")}</span>
                  ${isGm ? `<button class="btn btn-danger btn-xs" data-del-sess="${i}">✕</button>` : ""}
                </div>
              </div>
              <p class="small" style="margin:5px 0 0;white-space:pre-line">${esc(s.text)}</p>
            </div>`).join("") : `<p class="small muted">Registre o resumo de cada sessão, decisões e marcos do grupo.</p>`}
        </div>

        <div class="panel">
          <div class="panel-title"><span>NPCs & Anotações da Campanha</span></div>
          <label class="field-label">Quadro Público (Visível para o Grupo)</label>
          <textarea id="camp-public-board" rows="3" ${isGm ? "" : "readonly"} placeholder="Objetivos atuais, rumores, NPCs conhecidos...">${esc(activeData.publicBoard || "")}</textarea>
          ${isGm ? `<label class="field-label" style="margin-top:10px">Notas Privadas do Mestre (NPCs, Segredos & Ganchos)</label>
          <textarea id="camp-gm-notes" rows="4" placeholder="Segredos de vilões, pistas ocultas, preparo da próxima sessão...">${esc(activeData.gmNotes || "")}</textarea>
          <button class="btn btn-gold-outline btn-xs" id="btn-save-camp-notes" style="margin-top:8px">💾 Salvar Notas</button>` : ""}
        </div>
      </div>`;

    // Bindings de Mesa
    const saveGmPatch = (newFear, newClocks, newEncounter = activeData.encounter || [], newEnv = activeData.activeEnvironmentId || "", extra = {}) => {
      const patch = Object.assign({
        fearPool: newFear,
        countdowns: newClocks,
        encounter: newEncounter,
        activeEnvironmentId: newEnv,
        playerCount: activeData.playerCount || 4,
        gmNotes: activeData.gmNotes || "",
        publicBoard: activeData.publicBoard || "",
        sessionLog: activeData.sessionLog || [],
        spotlightUid: activeData.spotlightUid || "",
        spotlightCounts: activeData.spotlightCounts || {}
      }, extra);
      if (isOnlineCamp) {
        FB.updateCampaignState(state.campaignCode, patch);
      } else {
        state.localGm = patch;
        saveCampaignLocalState();
        renderCampaignView();
      }
    };
    if ($("btn-open-treasure")) $("btn-open-treasure").addEventListener("click", openTreasureModal);
    if (isGm) {
      if ($("btn-open-bestiary")) {
        $("btn-open-bestiary").addEventListener("click", () => {
          openBestiaryModal((adv) => {
            const next = [...(activeData.encounter || []), { ...adv, instId: uid(), hpMarked: 0, stressMarked: 0 }];
            saveGmPatch(fearCount, countdowns, next);
            toast(`${adv.name} adicionado ao encontro!`);
          });
        });
      }
      box.querySelectorAll("[data-enc-hp]").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.encHp), d = Number(b.dataset.d);
        const next = (activeData.encounter || []).map((e, idx) => idx === i ? { ...e, hpMarked: Math.max(0, Math.min(e.hp, (e.hpMarked || 0) + d)) } : e);
        saveGmPatch(fearCount, countdowns, next);
      }));
      box.querySelectorAll("[data-enc-pf]").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.encPf), d = Number(b.dataset.d);
        const next = (activeData.encounter || []).map((e, idx) => idx === i ? { ...e, stressMarked: Math.max(0, Math.min(e.stress, (e.stressMarked || 0) + d)) } : e);
        saveGmPatch(fearCount, countdowns, next);
      }));
      box.querySelectorAll("[data-del-enc]").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.delEnc);
        saveGmPatch(fearCount, countdowns, (activeData.encounter || []).filter((_, idx) => idx !== i));
      }));
      if ($("btn-add-hb-adv")) {
        $("btn-add-hb-adv").addEventListener("click", () => {
          openHomebrewAdversaryModal((adv) => {
            const next = [...(activeData.encounter || []), { ...adv, instId: uid(), hpMarked: 0, stressMarked: 0 }];
            saveGmPatch(fearCount, countdowns, next);
            toast(`${adv.name} adicionado ao encontro!`);
          });
        });
      }
      box.querySelectorAll("[data-enc-atk]").forEach((b) => b.addEventListener("click", () => {
        const en = (activeData.encounter || [])[Number(b.dataset.encAtk)];
        if (!en) return;
        const mod = parseInt(String(en.atkMod || "0").replace("−", "-"), 10) || 0;
        const d20 = rollDie(20);
        const tot = d20 + mod;
        const isCrit = d20 === 20;
        playSound(isCrit ? "crit" : "fear");
        const summary = `Ataque ${en.atkName}: ${tot} (d20:${d20} ${fmtMod(mod)})${isCrit ? " — CRÍTICO!" : ""}`;
        toast(`${en.name} → ${summary}`);
        if (isOnlineCamp) FB.pushCampaignRoll(state.campaignCode, { charName: en.name, kind: isCrit ? "crit" : "fear", summary });
      }));
      box.querySelectorAll("[data-enc-dmg]").forEach((b) => b.addEventListener("click", () => {
        const en = (activeData.encounter || [])[Number(b.dataset.encDmg)];
        if (!en) return;
        const m = String(en.atkDmg || "1d6").match(/(\d*)d(\d+)(?:\s*([+\-−])\s*(\d+))?/i);
        const cnt = m && m[1] ? Number(m[1]) : 1;
        const sides = m ? Number(m[2]) : 6;
        const flat = m && m[4] ? Number(m[4]) * (m[3] === "-" || m[3] === "−" ? -1 : 1) : 0;
        const rolls = Array.from({ length: cnt }, () => rollDie(sides));
        const tot = rolls.reduce((a, x) => a + x, 0) + flat;
        playSound("damage");
        const summary = `Dano (${en.atkDmg}): ${tot} [${rolls.join("+")}${flat ? fmtMod(flat) : ""}]`;
        toast(`${en.name} → ${summary}`);
        if (isOnlineCamp) FB.pushCampaignRoll(state.campaignCode, { charName: en.name, kind: "damage", summary });
      }));
      box.querySelectorAll("[data-enc-tierup]").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.encTierup);
        const cur = (activeData.encounter || [])[i];
        const up = cur ? scaleAdversaryTierUp(cur) : null;
        if (!up) return;
        up.hpMarked = cur.hpMarked || 0;
        up.stressMarked = cur.stressMarked || 0;
        const next = (activeData.encounter || []).map((e, idx) => idx === i ? up : e);
        playSound("hope");
        saveGmPatch(fearCount, countdowns, next);
        toast(`${up.name} elevado ao ${up.tier}º Patamar!`);
      }));
      if ($("camp-env-sel")) {
        $("camp-env-sel").addEventListener("change", (e) => saveGmPatch(fearCount, countdowns, activeData.encounter || [], e.target.value));
      }
      box.querySelectorAll("[data-add-fear-roll]").forEach((b) => b.addEventListener("click", () => {
        playSound("fear");
        saveGmPatch(Math.min(12, fearCount + 1), countdowns);
        toast("+1 Ponto de Medo adicionado à Pilha!");
      }));
      if ($("btn-bp-dec")) $("btn-bp-dec").addEventListener("click", () => saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", { playerCount: Math.max(1, Number(activeData.playerCount || 4) - 1) }));
      if ($("btn-bp-inc")) $("btn-bp-inc").addEventListener("click", () => saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", { playerCount: Math.min(8, Number(activeData.playerCount || 4) + 1) }));
      box.querySelectorAll("[data-spot-uid]").forEach((b) => b.addEventListener("click", () => {
        const uidT = b.dataset.spotUid;
        const counts = Object.assign({}, activeData.spotlightCounts || {});
        counts[uidT] = Number(counts[uidT] || 0) + 1;
        playSound("hope");
        saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", { spotlightUid: uidT, spotlightCounts: counts });
      }));
      if ($("btn-reset-spotlight")) $("btn-reset-spotlight").addEventListener("click", () => {
        saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", { spotlightUid: "", spotlightCounts: {} });
        toast("Contagem de holofotes zerada!");
      });
      if ($("btn-add-session")) $("btn-add-session").addEventListener("click", () => {
        const num = (activeData.sessionLog || []).length + 1;
        openModal(
          "Registrar Sessão no Diário",
          `<div class="form-grid-2">
            <div><label class="field-label">Título</label><input type="text" id="sess-title" value="Sessão ${num}"></div>
            <div><label class="field-label">Data</label><input type="text" id="sess-date" value="${new Date().toLocaleDateString("pt-BR")}"></div>
          </div>
          <label class="field-label" style="margin-top:10px">Resumo da Sessão</label>
          <textarea id="sess-text" rows="4" placeholder="O que aconteceu, NPCs encontrados, tesouros..."></textarea>`,
          `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
           <button class="btn btn-primary" id="sess-save">Salvar Sessão</button>`
        );
        $("sess-save").addEventListener("click", () => {
          const text = $("sess-text").value.trim();
          if (!text) return;
          const nextLog = [{ id: uid(), title: $("sess-title").value.trim() || `Sessão ${num}`, date: $("sess-date").value.trim(), text }, ...(activeData.sessionLog || [])];
          closeModal();
          saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", { sessionLog: nextLog });
          toast("Sessão registrada no Diário!");
        });
      });
      box.querySelectorAll("[data-del-sess]").forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.delSess);
        saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", { sessionLog: (activeData.sessionLog || []).filter((_, i) => i !== idx) });
      }));
      if ($("btn-save-camp-notes")) $("btn-save-camp-notes").addEventListener("click", () => {
        saveGmPatch(fearCount, countdowns, activeData.encounter || [], activeData.activeEnvironmentId || "", {
          publicBoard: $("camp-public-board").value,
          gmNotes: $("camp-gm-notes").value
        });
        toast("Notas da campanha salvas!");
      });
    }

    if ($("btn-copy-code")) {
      $("btn-copy-code").addEventListener("click", () => {
        navigator.clipboard?.writeText(state.campaignCode);
        toast(`Código ${state.campaignCode} copiado!`);
      });
    }
    if ($("btn-leave-camp")) {
      $("btn-leave-camp").addEventListener("click", async () => {
        await FB.removeMemberFromCampaign(state.campaignCode);
        unsubscribeActiveCampaign();
        state.campaignCode = "";
        state.campaignData = null;
        state.campaignMembers = [];
        state.campaignLinkedCharId = "";
        saveCampaignLocalState();
        renderCampaignView();
        toast("Você saiu da mesa online.");
      });
    }
    if ($("btn-create-camp")) {
      $("btn-create-camp").addEventListener("click", () => {
        if (!FB || !FB.getUser() || !navigator.onLine) {
          toast("Entre com o Google (no topo) e esteja online para criar uma mesa.");
          return;
        }
        openModal(
          "Criar Mesa Compartilhada",
          `<label class="field-label">Nome da Campanha</label><input type="text" id="new-camp-name" placeholder="Ex: Crônicas da Terra do Viço">`,
          `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
           <button class="btn btn-primary" id="btn-confirm-camp">✦ Criar Mesa</button>`
        );
        $("btn-confirm-camp").addEventListener("click", async () => {
          try {
            const doc = await FB.createCampaign($("new-camp-name").value);
            closeModal();
            connectCampaignRealtime(doc.code);
            toast(`Mesa criada! Código: ${doc.code}`);
          } catch (err) { toast(err.message); }
        });
      });
    }
    if ($("btn-join-camp")) {
      $("btn-join-camp").addEventListener("click", () => {
        if (!FB || !FB.getUser() || !navigator.onLine) {
          toast("Entre com o Google e esteja online para entrar em uma mesa.");
          return;
        }
        openModal(
          "Entrar em Mesa por Código",
          `<label class="field-label">Código da Mesa (ex: DH-482K)</label><input type="text" id="join-camp-code" placeholder="DH-XXXX" style="text-transform:uppercase">`,
          `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
           <button class="btn btn-primary" id="btn-confirm-join">Entrar</button>`
        );
        $("btn-confirm-join").addEventListener("click", async () => {
          try {
            const code = $("join-camp-code").value.trim().toUpperCase();
            await FB.getCampaign(code);
            closeModal();
            connectCampaignRealtime(code);
            toast(`Conectado à mesa ${code}!`);
          } catch (err) { toast(err.message); }
        });
      });
    }
    if ($("camp-link-char")) {
      $("camp-link-char").addEventListener("change", (e) => {
        state.campaignLinkedCharId = e.target.value;
        saveCampaignLocalState();
        const ch = state.characters.find((x) => x.id === state.campaignLinkedCharId);
        if (ch) {
          pushCharToCampaign(ch);
          toast(`${ch.name} vinculado à mesa!`);
        } else {
          FB.removeMemberFromCampaign(state.campaignCode);
        }
      });
    }

    if (isGm) {
      if ($("btn-fear-dec")) $("btn-fear-dec").addEventListener("click", () => saveGmPatch(Math.max(0, fearCount - 1), countdowns));
      if ($("btn-fear-inc")) $("btn-fear-inc").addEventListener("click", () => saveGmPatch(Math.min(12, fearCount + 1), countdowns));
      box.querySelectorAll("[data-fear-pip]").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.fearPip);
        saveGmPatch(i + 1 === fearCount ? i : i + 1, countdowns);
      }));
      if ($("btn-add-clock")) {
        $("btn-add-clock").addEventListener("click", () => {
          openModal(
            "Nova Contagem Dinâmica",
            `<div class="form-grid-2">
              <div><label class="field-label">Nome</label><input type="text" id="cl-name" placeholder="Ex: Ritual Sombrio"></div>
              <div><label class="field-label">Segmentos (2–12)</label><input type="number" id="cl-max" value="6" min="2" max="12"></div>
            </div>`,
            `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
             <button class="btn btn-primary" id="cl-save">Criar</button>`
          );
          $("cl-save").addEventListener("click", () => {
            const name = $("cl-name").value.trim();
            const max = Math.max(2, Math.min(12, Number($("cl-max").value || 6)));
            if (!name) return;
            const next = [...countdowns, { id: uid(), name, current: 0, max }];
            closeModal();
            saveGmPatch(fearCount, next);
          });
        });
      }
      box.querySelectorAll("[data-clock-pip]").forEach((b) => b.addEventListener("click", () => {
        const ci = Number(b.dataset.clockIdx), pi = Number(b.dataset.clockPip);
        const next = countdowns.map((c, idx) => idx === ci ? { ...c, current: pi + 1 === c.current ? pi : pi + 1 } : c);
        saveGmPatch(fearCount, next);
      }));
      box.querySelectorAll("[data-del-clock]").forEach((b) => b.addEventListener("click", () => {
        const ci = Number(b.dataset.delClock);
        saveGmPatch(fearCount, countdowns.filter((_, idx) => idx !== ci));
      }));
    }
  }

  // =========================================================================
  // ROLADOR DE DADOS DE DUALIDADE (2d12) + PADRÕES ESTRANHOS + DANO
  // =========================================================================
  function openDiceDrawer() {
    state.diceOpen = true;
    $("dice-drawer").classList.remove("hidden");
    renderDiceControls();
    renderDiceLog();
  }

  function closeDiceDrawer() {
    state.diceOpen = false;
    $("dice-drawer").classList.add("hidden");
  }

  function renderDiceControls() {
    const char = getActiveChar();
    if (!char) return;
    const exps = char.experiences || [];
    $("dice-controls").innerHTML = `
      <div class="form-grid-2" style="gap:8px;margin-bottom:8px">
        <div>
          <label class="field-label">Atributo</label>
          <select id="dice-attr">${DATA.attributes.map((a) => `<option value="${a.key}" ${a.key === state.diceSelectedAttr ? "selected" : ""}>${esc(a.label)} (${fmtMod(char.attrs[a.key])})</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Mod. Extra</label><input type="number" id="dice-extra" value="0"></div>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <select id="dice-adv"><option value="0">Normal</option><option value="1">Vantagem (+1d6)</option><option value="-1">Desvantagem (–1d6)</option></select>
        ${exps.length ? `<select id="dice-exp"><option value="-1">Sem Experiência</option>${exps.map((e, i) => `<option value="${i}">${esc(e.name)} (${fmtMod(e.value)} · 1 Esp.)</option>`).join("")}</select>` : ""}
      </div>
      <button id="btn-roll-duality" class="btn btn-primary" style="width:100%">✦ Rolar Dados de Dualidade (2d12)</button>
      <div class="free-dice-row">
        ${[4, 6, 8, 10, 12, 20, 100].map((s) => `<button class="btn btn-ghost btn-xs" data-free-die="${s}">d${s}</button>`).join("")}
      </div>`;

    $("dice-attr").addEventListener("change", (e) => (state.diceSelectedAttr = e.target.value));
    $("btn-roll-duality").addEventListener("click", executeDualityRoll);
    $("dice-controls").querySelectorAll("[data-free-die]").forEach((b) => b.addEventListener("click", () => {
      const s = Number(b.dataset.freeDie);
      const r = rollDie(s);
      playSound("roll");
      const banner = $("dice-result-banner");
      banner.className = "dice-result-banner res-hope";
      banner.innerHTML = `<div class="small"><strong>Dado Livre (1d${s})</strong></div><div class="dice-total-big">${r}</div>`;
      state.rollLog.unshift({ time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), text: `1d${s}: <strong>${r}</strong>` });
      if (state.rollLog.length > 20) state.rollLog.pop();
      renderDiceLog();
    }));
  }

  function executeDualityRoll() {
    const char = getActiveChar();
    if (!char) return;
    const st = computeStats(char);

    const attrKey = $("dice-attr").value;
    const attrMeta = DATA.attributes.find((a) => a.key === attrKey);
    const attrVal = Number(char.attrs[attrKey] || 0);
    const extra = Number($("dice-extra").value || 0);
    const advMode = Number($("dice-adv").value || 0);
    const expIdx = $("dice-exp") ? Number($("dice-exp").value) : -1;

    let expBonus = 0, expLabel = "";
    if (expIdx >= 0 && char.experiences[expIdx]) {
      if ((char.hope ?? 0) < 1) { toast("Você precisa de 1 Esperança para usar Experiência."); return; }
      char.hope -= 1;
      expBonus = Number(char.experiences[expIdx].value || 2);
      expLabel = ` + ${char.experiences[expIdx].name} (${fmtMod(expBonus)})`;
    }

    const hopeDie = rollDie(12);
    const fearDie = rollDie(12);
    const advDie = advMode !== 0 ? rollDie(6) * advMode : 0;
    const total = hopeDie + fearDie + attrVal + extra + expBonus + advDie;

    let outcome = "", bannerCls = "";
    if (hopeDie === fearDie) {
      outcome = "SUCESSO CRÍTICO!";
      bannerCls = "res-crit";
      char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1);
      char.stressMarked = Math.max(0, (char.stressMarked || 0) - 1);
    } else if (hopeDie > fearDie) {
      outcome = "Com Esperança (+1 Esp.)";
      bannerCls = "res-hope";
      char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1);
    } else {
      outcome = "Com Medo";
      bannerCls = "res-fear";
    }

    // Gatilho automático de Padrões Estranhos (Mago)
    const isWizard = char.classId === "mago" || char.multiclassId === "mago";
    const patternNum = Number(char.strangePattern || 7);
    const patternTriggered = isWizard && (hopeDie === patternNum || fearDie === patternNum);

    saveCharacter(char, true);
    playSound(hopeDie === fearDie ? "crit" : hopeDie > fearDie ? "hope" : "fear");
    if (state.campaignCode && state.campaignLinkedCharId === char.id) {
      const summary = `${attrMeta.short} ${total} (${outcome} · Esp ${hopeDie}/Medo ${fearDie})`;
      pushCharToCampaign(char, summary);
      FB.pushCampaignRoll(state.campaignCode, {
        charName: char.name,
        kind: hopeDie === fearDie ? "crit" : hopeDie > fearDie ? "hope" : "fear",
        summary
      });
    }
    renderSheet();

    const banner = $("dice-result-banner");
    banner.className = `dice-result-banner ${bannerCls}`;
    banner.innerHTML = `
      <div class="small"><strong>${esc(attrMeta.label)}</strong>${esc(expLabel)}</div>
      <div class="dice-total-big">${total}</div>
      <div style="font-weight:700;font-size:0.9rem">${outcome}</div>
      <div class="dice-pills">
        <span class="badge badge-hope">Esperança: ${hopeDie}</span>
        <span class="badge badge-fear">Medo: ${fearDie}</span>
        ${advDie !== 0 ? `<span class="badge">${advDie > 0 ? "Vant." : "Desv."}: ${fmtMod(advDie)}</span>` : ""}
        <span class="badge">Mod: ${fmtMod(attrVal + extra + expBonus)}</span>
      </div>
      ${
        patternTriggered
          ? `<div style="margin-top:10px;padding:8px;border-radius:8px;background:rgba(251,191,36,0.18);border:1px solid var(--gold)">
              <div class="small" style="font-weight:700;color:var(--gold-bright)">✦ Padrão Estranho (${patternNum}) ativado!</div>
              <div style="display:flex;gap:6px;justify-content:center;margin-top:6px">
                <button class="btn btn-hope btn-xs" id="btn-sp-hope">+1 Esperança</button>
                <button class="btn btn-gold-outline btn-xs" id="btn-sp-pf">–1 PF</button>
              </div>
            </div>`
          : ""
      }`;

    if (patternTriggered) {
      $("btn-sp-hope").addEventListener("click", () => {
        char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1);
        saveCharacter(char, true); renderSheet(); toast("Padrão Estranho: +1 Esperança!");
      });
      $("btn-sp-pf").addEventListener("click", () => {
        char.stressMarked = Math.max(0, (char.stressMarked || 0) - 1);
        saveCharacter(char, true); renderSheet(); toast("Padrão Estranho: –1 PF!");
      });
    }

    state.rollLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      text: `${attrMeta.short}: <strong>${total}</strong> (${outcome}) — Esp ${hopeDie} / Medo ${fearDie}`
    });
    if (state.rollLog.length > 20) state.rollLog.pop();
    renderDiceLog();
  }

  function rollWeaponDamage(name, expr, dmgType, char, st) {
    const m = String(expr).match(/d(\d+)(?:\s*\+\s*(\d+))?/i);
    const sides = m ? Number(m[1]) : 6;
    const flat = m && m[2] ? Number(m[2]) : 0;
    const prof = Number(char.proficiency || 1);
    const rolls = Array.from({ length: prof }, () => rollDie(sides));
    let bonus = flat;
    const notes = [];
    if ((char.classId === "guerreiro" || char.multiclassId === "guerreiro") && dmgType.includes("fís")) {
      bonus += st.level;
      notes.push(`+${st.level} Guerreiro`);
    }
    if (char.unstoppableActive) {
      bonus += Number(char.unstoppableDie || 1);
      notes.push(`+${char.unstoppableDie || 1} Determinação`);
    }
    const total = rolls.reduce((a, b) => a + b, 0) + bonus;

    playSound("damage");
    openDiceDrawer();
    const banner = $("dice-result-banner");
    banner.className = "dice-result-banner res-crit";
    banner.innerHTML = `
      <div class="small"><strong>Dano: ${esc(name)}</strong> (${prof}d${sides}${flat ? "+" + flat : ""} ${esc(dmgType)})</div>
      <div class="dice-total-big">${total}</div>
      <div class="small">Dados: [${rolls.join(", ")}] ${bonus ? `+ ${bonus}` : ""} ${notes.length ? `(${notes.join(", ")})` : ""}</div>`;

    if (state.campaignCode && state.campaignLinkedCharId === char.id) {
      const dsum = `Dano ${name}: ${total} ${dmgType}`;
      pushCharToCampaign(char, dsum);
      FB.pushCampaignRoll(state.campaignCode, { charName: char.name, kind: "damage", summary: dsum });
    }
    state.rollLog.unshift({
      time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      text: `Dano ${esc(name)}: <strong>${total} ${esc(dmgType)}</strong> [${rolls.join("+")}${bonus ? "+" + bonus : ""}]`
    });
    if (state.rollLog.length > 20) state.rollLog.pop();
    renderDiceLog();
  }

  function renderDiceLog() {
    const log = $("dice-log");
    if (!state.rollLog.length) {
      log.innerHTML = `<p class="small muted" style="text-align:center;margin:10px 0">Clique em um Atributo ou em Rolar para ver o histórico.</p>`;
      return;
    }
    log.innerHTML = state.rollLog.map((l) => `<div class="log-entry"><span class="muted">${l.time}</span> · ${l.text}</div>`).join("");
  }

  // =========================================================================
  // MODAIS (DANO, REPOUSO, SUBIR DE NÍVEL COM MULTICLASSE, GRIMÓRIO, MORTE)
  // =========================================================================
  function openModal(title, bodyHtml, footerHtml = "", wide = false) {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-footer").innerHTML = footerHtml;
    const card = $("modal-backdrop").querySelector(".modal-card");
    if (card) card.classList.toggle("modal-wide", !!wide);
    $("modal-backdrop").classList.remove("hidden");
  }
  function closeModal() { $("modal-backdrop").classList.add("hidden"); }
  window.__closeModal = closeModal;

  function openDamageModal() {
    const char = getActiveChar(), st = computeStats(char);
    const availArmor = st.maxArmor - (char.armorMarked || 0);
    openModal(
      "Aplicar Dano",
      `<p class="small muted">Limiares: <strong>Menor &lt; ${st.majorThreshold}</strong> (1 PV) · <strong>Maior ${st.majorThreshold}–${st.severeThreshold - 1}</strong> (2 PV) · <strong>Grave ≥ ${st.severeThreshold}</strong> (3 PV).</p>
      <div class="form-grid-2">
        <div><label class="field-label">Dano Recebido</label><input type="number" id="dmg-in" min="1" value="${st.majorThreshold}"></div>
        <div style="display:flex;align-items:flex-end">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem">
            <input type="checkbox" id="dmg-use-armor" ${availArmor <= 0 ? "disabled" : ""}>
            <span>Marcar 1 PA para reduzir 1 limiar (${availArmor} PA disp.)</span>
          </label>
        </div>
      </div>
      <div id="dmg-preview" class="preview-box"></div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-danger" id="btn-apply-dmg">Marcar PV</button>`
    );

    const calc = () => {
      const val = Number($("dmg-in").value || 0);
      const usePa = $("dmg-use-armor").checked;
      let hpLoss = val >= st.severeThreshold ? 3 : val >= st.majorThreshold ? 2 : val > 0 ? 1 : 0;
      const baseLbl = hpLoss === 3 ? "Grave (3 PV)" : hpLoss === 2 ? "Maior (2 PV)" : "Menor (1 PV)";
      if (usePa && hpLoss > 0) hpLoss -= 1;
      $("dmg-preview").innerHTML = `<strong>Gravidade:</strong> ${baseLbl} ${usePa ? "→ reduzido com 1 PA" : ""} ⇒ <strong>Marcar ${hpLoss} PV</strong>.`;
      return { hpLoss, usePa };
    };
    $("dmg-in").addEventListener("input", calc);
    $("dmg-use-armor").addEventListener("change", calc);
    calc();

    $("btn-apply-dmg").addEventListener("click", () => {
      const { hpLoss, usePa } = calc();
      char.hpMarked = Math.min(st.maxHp, (char.hpMarked || 0) + hpLoss);
      if (usePa) char.armorMarked = Math.min(st.maxArmor, (char.armorMarked || 0) + 1);
      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`Dano aplicado: +${hpLoss} PV${usePa ? " e 1 PA" : ""}.`);
    });
  }

  function openRestModal() {
    const char = getActiveChar(), st = computeStats(char);
    const maxMoves = st.ancF2.name === "Transe Celestial" ? 3 : 2;
    openModal(
      "Repouso (Descanso Curto ou Longo)",
      `<div style="display:flex;gap:8px;margin-bottom:14px">
        <button class="btn btn-gold-outline btn-sm" id="rest-tab-curto">☀ Descanso Curto</button>
        <button class="btn btn-secondary btn-sm" id="rest-tab-longo">🌙 Descanso Longo</button>
      </div>
      <p class="small muted">Escolha até <strong>${maxMoves} movimentos</strong>:</p>
      <div id="rest-moves-list"></div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>
       <button class="btn btn-primary" id="btn-apply-rest">Executar Repouso</button>`
    );

    let mode = "curto";
    const renderMoves = () => {
      $("rest-moves-list").innerHTML = DATA.restMoves[mode].map((m, i) => `
        <label class="exp-item" style="cursor:pointer">
          <span><strong>${esc(m.name)}</strong><br><small class="muted">${esc(m.desc)}</small></span>
          <input type="checkbox" class="rest-chk" value="${i}">
        </label>`).join("");
    };
    renderMoves();
    $("rest-tab-curto").addEventListener("click", () => { mode = "curto"; $("rest-tab-curto").className = "btn btn-gold-outline btn-sm"; $("rest-tab-longo").className = "btn btn-secondary btn-sm"; renderMoves(); });
    $("rest-tab-longo").addEventListener("click", () => { mode = "longo"; $("rest-tab-longo").className = "btn btn-gold-outline btn-sm"; $("rest-tab-curto").className = "btn btn-secondary btn-sm"; renderMoves(); });

    $("btn-apply-rest").addEventListener("click", () => {
      const checked = Array.from(document.querySelectorAll(".rest-chk:checked")).map((c) => Number(c.value));
      if (!checked.length) { toast("Selecione ao menos um movimento."); return; }
      const log = [];
      checked.forEach((idx) => {
        if (mode === "curto") {
          const heal = rollDie(4) + st.tier;
          if (idx === 0) { char.hpMarked = Math.max(0, (char.hpMarked || 0) - heal); log.push(`–${heal} PV`); }
          if (idx === 1) { char.stressMarked = Math.max(0, (char.stressMarked || 0) - heal); log.push(`–${heal} PF`); }
          if (idx === 2) { char.armorMarked = Math.max(0, (char.armorMarked || 0) - heal); log.push(`–${heal} PA`); }
          if (idx === 3) { char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1); log.push("+1 Esp."); }
        } else {
          if (idx === 0) { char.hpMarked = 0; log.push("PV restaurados"); }
          if (idx === 1) { char.stressMarked = 0; log.push("PF restaurados"); }
          if (idx === 2) { char.armorMarked = 0; log.push("PA restaurados"); }
          if (idx === 3) { char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1); log.push("+1 Esp."); }
          if (idx === 4) { log.push("Projeto avançado"); }
        }
      });
      if (char.communityId === "maritima") char.tideTokens = 0;
      char.unstoppableActive = false;
      if (mode === "longo") char.cardsUsed = {};
      playSound("heal");
      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`Repouso ${mode}: ${log.join(", ")}!`);
    });
  }

  function openLevelUpModal() {
    const char = getActiveChar(), st = computeStats(char);
    if (st.level >= 10) return;

    const nextLevel = st.level + 1;
    const nextTier = getTier(nextLevel);
    const isMilestone = [2, 5, 8].includes(nextLevel);
    const clearsMarked = [5, 8].includes(nextLevel);
    const marked = clearsMarked ? [] : (char.markedAttrs || []);
    const unmarkedAttrs = DATA.attributes.filter((a) => !marked.includes(a.key));
    const canMulticlass = nextLevel >= 5 && !char.multiclassId;
    const otherClasses = DATA.classes.filter((c) => c.id !== char.classId);

    openModal(
      `Subir para o Nível ${nextLevel} (${nextTier}º Patamar)`,
      `
      ${
        isMilestone
          ? `<div class="preview-box" style="margin-top:0;margin-bottom:14px">
              <h4>✦ Conquista de Patamar (${nextTier}º Patamar)</h4>
              <p class="small">Automático: <strong>+1 Proficiência</strong> (vai para ${(char.proficiency || 1) + 1}), <strong>+1 Experiência (+2)</strong>${clearsMarked ? " e <strong>marcações de atributos zeradas</strong>" : ""}.</p>
              <input type="text" id="lvl-new-exp" placeholder="Nome da nova Experiência (+2)" style="margin-top:6px">
            </div>`
          : `<p class="small muted">Limiares de dano sobem +1 automaticamente. Atributos já marcados neste patamar: <strong>${marked.length ? marked.join(", ") : "nenhum"}</strong>.</p>`
      }
      <label class="field-label">Escolha até 2 pontos de Avanço:</label>
      <div id="lvl-adv-list">
        <label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="1" value="hp"> <span>+1 Espaço de Ponto de Vida (1 pt)</span></label>
        <label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="1" value="stress"> <span>+1 Espaço de Ponto de Fadiga (1 pt)</span></label>
        <label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="1" value="evasion"> <span>+1 permanente em Evasão (1 pt)</span></label>
        <label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="1" value="exp"> <span>+1 em duas Experiências existentes (1 pt)</span></label>
        ${unmarkedAttrs.length >= 2 ? `<label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="1" value="attr"> <span>+1 em dois Atributos não marcados (1 pt)</span></label>` : ""}
        ${nextTier >= 3 && char.subclassTier !== "maestria" ? `<label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="1" value="subclass"> <span>Aprimorar Subclasse → ${char.subclassTier === "fundamental" ? "Especialização" : "Maestria"} (1 pt)</span></label>` : ""}
        ${nextTier >= 3 ? `<label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="2" value="prof"> <span>+1 em Proficiência adicional (2 pts)</span></label>` : ""}
        ${canMulticlass ? `<label class="exp-item"><input type="checkbox" class="lvl-chk" data-cost="2" value="multiclass"> <span><strong>✦ Multiclasse</strong>: 2ª Classe + 3º Domínio (2 pts)</span></label>` : ""}
      </div>

      ${unmarkedAttrs.length >= 2 ? `
      <div class="form-grid-2" style="margin-top:8px">
        <select id="lvl-a1">${unmarkedAttrs.map((a) => `<option value="${a.key}">Atributo 1: ${a.label}</option>`).join("")}</select>
        <select id="lvl-a2">${unmarkedAttrs.map((a, i) => `<option value="${a.key}" ${i === 1 ? "selected" : ""}>Atributo 2: ${a.label}</option>`).join("")}</select>
      </div>` : ""}

      ${canMulticlass ? `
      <div id="lvl-multi-box" class="preview-box hidden">
        <h4>Escolha sua Multiclasse</h4>
        <div class="form-grid-2">
          <div><label class="field-label">Classe Secundária</label><select id="lvl-mc-cls">${otherClasses.map((c) => `<option value="${c.id}">${esc(c.name)} (${c.domains.join(" / ")})</option>`).join("")}</select></div>
          <div><label class="field-label">Domínio Desbloqueado</label><select id="lvl-mc-dom"></select></div>
        </div>
      </div>` : ""}
      `,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-lvl">✦ Confirmar Nível ${nextLevel}</button>`
    );

    if (canMulticlass) {
      const updateMcDomains = () => {
        const mc = getClassById($("lvl-mc-cls").value);
        $("lvl-mc-dom").innerHTML = mc.domains.map((d) => `<option value="${d}">${d}</option>`).join("");
      };
      $("lvl-mc-cls").addEventListener("change", updateMcDomains);
      updateMcDomains();
      const mcChk = document.querySelector('.lvl-chk[value="multiclass"]');
      mcChk.addEventListener("change", () => $("lvl-multi-box").classList.toggle("hidden", !mcChk.checked));
    }

    $("btn-confirm-lvl").addEventListener("click", () => {
      const checkedEls = Array.from(document.querySelectorAll(".lvl-chk:checked"));
      const totalCost = checkedEls.reduce((acc, el) => acc + Number(el.dataset.cost || 1), 0);
      if (totalCost > 2) { toast("Você pode gastar no máximo 2 pontos de avanço por nível."); return; }

      char.level = nextLevel;
      if (clearsMarked) char.markedAttrs = [];
      if (isMilestone) {
        char.proficiency = (char.proficiency || 1) + 1;
        const expName = ($("lvl-new-exp")?.value || "").trim() || `Experiência Nv. ${nextLevel}`;
        char.experiences.push({ name: expName, value: 2 });
      }

      checkedEls.forEach((el) => {
        const p = el.value;
        if (p === "hp") char.bonusHp = (char.bonusHp || 0) + 1;
        if (p === "stress") char.bonusStress = (char.bonusStress || 0) + 1;
        if (p === "evasion") char.bonusEvasion = (char.bonusEvasion || 0) + 1;
        if (p === "prof") char.proficiency = (char.proficiency || 1) + 1;
        if (p === "exp") {
          if (char.experiences[0]) char.experiences[0].value += 1;
          if (char.experiences[1]) char.experiences[1].value += 1;
        }
        if (p === "attr" && $("lvl-a1")) {
          const a1 = $("lvl-a1").value, a2 = $("lvl-a2").value;
          char.attrs[a1] = Number(char.attrs[a1] || 0) + 1;
          if (!char.markedAttrs.includes(a1)) char.markedAttrs.push(a1);
          if (a2 !== a1) {
            char.attrs[a2] = Number(char.attrs[a2] || 0) + 1;
            if (!char.markedAttrs.includes(a2)) char.markedAttrs.push(a2);
          }
        }
        if (p === "subclass") char.subclassTier = char.subclassTier === "fundamental" ? "especializacao" : "maestria";
        if (p === "multiclass" && $("lvl-mc-cls")) {
          char.multiclassId = $("lvl-mc-cls").value;
          char.multiclassDomain = $("lvl-mc-dom").value;
        }
      });

      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`Parabéns! ${char.name} subiu para o Nível ${nextLevel}!`);
    });
  }

  function openGrimoireModal(char, st) {
    openModal(
      "Grimório de Cartas de Domínio (189 Oficiais)",
      `<div class="form-grid-3" style="margin-bottom:12px">
        <input type="search" id="grim-q" placeholder="Buscar carta...">
        <select id="grim-dom">
          <option value="allowed">Domínios Permitidos (${st.allowedDomains.join(", ")})</option>
          <option value="all">Todos os 9 Domínios</option>
          ${Object.keys(DATA.domains).map((d) => `<option value="${d}">${d}</option>`).join("")}
        </select>
        <select id="grim-lv">
          <option value="eligible">Até Nível ${st.level}</option>
          <option value="all">Todos os Níveis (1–10)</option>
          ${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">Nível ${i + 1}</option>`).join("")}
        </select>
      </div>
      <div id="grim-list" class="cards-grid"></div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>`
    );

    const renderList = () => {
      const q = $("grim-q").value.trim().toLowerCase();
      const domF = $("grim-dom").value;
      const lvF = $("grim-lv").value;
      const owned = new Set([...(char.cardsHand || []), ...(char.cardsVault || [])]);

      const filtered = DATA.domainCards.filter((c) => {
        if (domF === "allowed" && !st.allowedDomains.includes(c.domain)) return false;
        if (domF !== "allowed" && domF !== "all" && c.domain !== domF) return false;
        if (lvF === "eligible" && c.level > st.level) return false;
        if (lvF !== "eligible" && lvF !== "all" && c.level !== Number(lvF)) return false;
        if (q && !`${c.name} ${c.desc} ${c.domain}`.toLowerCase().includes(q)) return false;
        return true;
      });

      $("grim-list").innerHTML = filtered.slice(0, 60).map((c) => {
        const dom = DATA.domains[c.domain];
        const has = owned.has(c.id);
        return `<div class="domain-card" style="--dom-color:${dom.color}">
          <div>
            <div class="domain-card-head"><h4>${esc(c.name)}</h4><span class="badge badge-domain" style="background:${dom.color}">${c.domain}</span></div>
            <div class="domain-card-sub">${esc(c.type)} · Nv. ${c.level} · Troca: ${c.recall} PF</div>
            <p class="domain-card-desc">${esc(c.desc)}</p>
          </div>
          <div class="domain-card-foot">${has ? `<span class="badge badge-hope">✔ Já possui</span>` : `<button class="btn btn-primary btn-xs" data-add-cid="${c.id}">+ Adicionar</button>`}</div>
        </div>`;
      }).join("") || `<p class="muted">Nenhuma carta encontrada.</p>`;

      $("grim-list").querySelectorAll("[data-add-cid]").forEach((b) => b.addEventListener("click", () => {
        const cid = b.dataset.addCid;
        if ((char.cardsHand || []).length < 5) char.cardsHand.push(cid);
        else char.cardsVault.push(cid);
        saveCharacter(char, true);
        toast(`Carta "${getCardById(cid).name}" adicionada!`);
        renderList();
        renderSheet();
      }));
    };
    $("grim-q").addEventListener("input", renderList);
    $("grim-dom").addEventListener("change", renderList);
    $("grim-lv").addEventListener("change", renderList);
    renderList();
  }

  function openDeathModal() {
    const char = getActiveChar(), st = computeStats(char);
    openModal(
      "Movimentos de Morte",
      `<p class="small muted">Ao marcar seu último Ponto de Vida, escolha um Movimento de Morte:</p>
      ${DATA.deathMoves.map((m) => `<div class="feature-block"><h4>${esc(m.name)}</h4><p>${esc(m.desc)}</p></div>`).join("")}
      <div id="death-roll-out" class="preview-box hidden"></div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>
       <button class="btn btn-gold-outline" id="btn-roll-avoid">🎲 Evitar a Morte (1d12)</button>
       <button class="btn btn-danger" id="btn-roll-risk">🎲 Arriscar Tudo (2d12)</button>`
    );

    $("btn-roll-avoid").addEventListener("click", () => {
      const d = rollDie(12);
      const gotScar = d <= st.level;
      if (gotScar) {
        char.scars = Math.min(6, (char.scars || 0) + 1);
        char.hope = Math.min(char.hope ?? 0, 6 - char.scars);
        saveCharacter(char, true); renderSheet();
      }
      const out = $("death-roll-out");
      out.classList.remove("hidden");
      out.innerHTML = `<strong>Evitar a Morte:</strong> Dado = <strong>${d}</strong> (Nível ${st.level}). ${gotScar ? `<span style="color:#fda4af">Recebeu 1 Cicatriz (${char.scars}/6)!</span>` : `<span style="color:var(--success)">Escapou sem Cicatriz!</span>`}`;
    });

    $("btn-roll-risk").addEventListener("click", () => {
      const h = rollDie(12), f = rollDie(12);
      const out = $("death-roll-out");
      out.classList.remove("hidden");
      if (h === f) {
        char.hpMarked = 0; char.stressMarked = 0;
        saveCharacter(char, true); renderSheet();
        out.innerHTML = `<strong>Arriscar Tudo (${h}/${f}):</strong> <span style="color:var(--crit)">CRÍTICO! Todos os PV e PF recuperados!</span>`;
      } else if (h > f) {
        out.innerHTML = `<strong>Arriscar Tudo (Esp ${h} / Medo ${f}):</strong> <span style="color:var(--hope)">Sobrevive e recupera ${h} PV ou PF!</span>`;
      } else {
        out.innerHTML = `<strong>Arriscar Tudo (Esp ${h} / Medo ${f}):</strong> <span style="color:#fda4af">Rolou com Medo — o personagem perece.</span>`;
      }
    });
  }

  function openExperienceModal(char, idx) {
    const existing = idx >= 0 ? char.experiences[idx] : { name: "", value: 2 };
    openModal(
      idx >= 0 ? "Editar Experiência" : "Nova Experiência",
      `<div class="form-grid-2">
        <div><label class="field-label">Descrição</label><input type="text" id="m-exp-name" value="${esc(existing.name)}" placeholder="Ex: Membro da Guilda"></div>
        <div><label class="field-label">Bônus</label><input type="number" id="m-exp-val" value="${existing.value}" min="1" max="10"></div>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="m-exp-save">Salvar</button>`
    );
    $("m-exp-save").addEventListener("click", () => {
      const name = $("m-exp-name").value.trim();
      const value = Number($("m-exp-val").value || 2);
      if (!name) return;
      if (idx >= 0) char.experiences[idx] = { name, value };
      else char.experiences.push({ name, value });
      saveCharacter(char, true);
      closeModal();
      renderSheet();
    });
  }


  // =========================================================================
  // EDITOR COMPLETO DA FICHA (GERENCIAR QUALQUER CAMPO LIVREMENTE)
  // =========================================================================
  function openFullEditModal(char) {
    const cls = getClassById(char.classId);
    const otherClasses = DATA.classes.filter((c) => c.id !== char.classId);
    openModal(
      "⚙ Editar Ficha Completa",
      `
      <div class="form-grid-3">
        <div><label class="field-label">Nome</label><input type="text" id="fe-name" value="${esc(char.name)}"></div>
        <div><label class="field-label">Nível (1–10)</label><input type="number" id="fe-level" min="1" max="10" value="${char.level || 1}"></div>
        <div><label class="field-label">Proficiência</label><input type="number" id="fe-prof" min="1" max="6" value="${char.proficiency || 1}"></div>
      </div>
      <div class="form-grid-3" style="margin-top:10px">
        <div>
          <label class="field-label">Classe</label>
          <select id="fe-cls">${DATA.classes.map((c) => `<option value="${c.id}" ${c.id === char.classId ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
        </div>
        <div>
          <label class="field-label">Subclasse</label>
          <select id="fe-sub">${cls.subclasses.map((s) => `<option value="${s.id}" ${s.id === char.subclassId ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select>
        </div>
        <div>
          <label class="field-label">Patamar Subclasse</label>
          <select id="fe-subtier">
            <option value="fundamental" ${char.subclassTier === "fundamental" ? "selected" : ""}>Fundamental</option>
            <option value="especializacao" ${char.subclassTier === "especializacao" ? "selected" : ""}>Especialização</option>
            <option value="maestria" ${char.subclassTier === "maestria" ? "selected" : ""}>Maestria</option>
          </select>
        </div>
      </div>
      <div class="form-grid-3" style="margin-top:10px">
        <div>
          <label class="field-label">Ancestralidade 1</label>
          <select id="fe-anc1">${DATA.ancestries.map((a) => `<option value="${a.id}" ${a.id === char.ancestryId ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select>
        </div>
        <div>
          <label class="field-label">Ancestralidade 2 (Mista)</label>
          <select id="fe-anc2">
            <option value="">— Não é Mista —</option>
            ${DATA.ancestries.map((a) => `<option value="${a.id}" ${char.mixedAncestry && a.id === char.ancestry2Id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="field-label">Comunidade</label>
          <select id="fe-comm">${DATA.communities.map((c) => `<option value="${c.id}" ${c.id === char.communityId ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
        </div>
      </div>
      <div class="form-grid-2" style="margin-top:10px">
        <div>
          <label class="field-label">Multiclasse (Opcional)</label>
          <select id="fe-mc">
            <option value="">Nenhuma</option>
            ${otherClasses.map((c) => `<option value="${c.id}" ${c.id === char.multiclassId ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="field-label">3º Domínio (Multiclasse)</label>
          <select id="fe-mcdom">
            <option value="">Nenhum</option>
            ${Object.keys(DATA.domains).map((d) => `<option value="${d}" ${d === char.multiclassDomain ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
      </div>
      <label class="field-label" style="margin-top:12px">Atributos</label>
      <div class="form-grid-3">
        ${DATA.attributes.map((a) => `<div><small class="muted">${a.label}</small><input type="number" id="fe-attr-${a.key}" value="${char.attrs[a.key] || 0}" min="-3" max="10"></div>`).join("")}
      </div>
      <label class="field-label" style="margin-top:12px">Bônus Manuais Permanentes</label>
      <div class="form-grid-2">
        <div><small class="muted">Bônus PV Máx</small><input type="number" id="fe-bhp" value="${char.bonusHp || 0}"></div>
        <div><small class="muted">Bônus PF Máx</small><input type="number" id="fe-bpf" value="${char.bonusStress || 0}"></div>
        <div><small class="muted">Bônus Evasão</small><input type="number" id="fe-bev" value="${char.bonusEvasion || 0}"></div>
        <div><small class="muted">Bônus Armadura (PA)</small><input type="number" id="fe-bpa" value="${char.bonusArmor || 0}"></div>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="fe-save">✦ Salvar Alterações</button>`
    );

    $("fe-cls").addEventListener("change", (e) => {
      const nc = getClassById(e.target.value);
      $("fe-sub").innerHTML = nc.subclasses.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("");
    });

    $("fe-save").addEventListener("click", () => {
      char.name = $("fe-name").value.trim() || "Sem Nome";
      char.level = Math.max(1, Math.min(10, Number($("fe-level").value || 1)));
      char.proficiency = Math.max(1, Number($("fe-prof").value || 1));
      char.classId = $("fe-cls").value;
      char.subclassId = $("fe-sub").value;
      char.subclassTier = $("fe-subtier").value;
      char.ancestryId = $("fe-anc1").value;
      const a2 = $("fe-anc2").value;
      char.mixedAncestry = !!a2;
      if (a2) char.ancestry2Id = a2;
      char.communityId = $("fe-comm").value;
      char.multiclassId = $("fe-mc").value;
      char.multiclassDomain = $("fe-mcdom").value;
      DATA.attributes.forEach((a) => { char.attrs[a.key] = Number($("fe-attr-" + a.key).value || 0); });
      char.bonusHp = Number($("fe-bhp").value || 0);
      char.bonusStress = Number($("fe-bpf").value || 0);
      char.bonusEvasion = Number($("fe-bev").value || 0);
      char.bonusArmor = Number($("fe-bpa").value || 0);
      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast("Ficha atualizada com sucesso!");
    });
  }

  // =========================================================================
  // FOLHA DE IMPRESSÃO / PDF CONSOLIDADA
  // =========================================================================
  function printFullSheet(char) {
    const st = computeStats(char);
    const heritage = char.mixedAncestry ? `${st.anc1.name} / ${st.anc2.name}` : st.anc1.name;
    const hand = (char.cardsHand || []).map(getCardById).filter(Boolean);
    const g = char.gold || { punhados: 0, bolsas: 0, baus: 0 };

    $("print-sheet-container").innerHTML = `
      <div class="print-header">
        <div>
          <h1 style="margin:0;font-size:20pt">${esc(char.name)} ${char.pronouns ? `<small style="font-size:10pt">(${esc(char.pronouns)})</small>` : ""}</h1>
          <div><strong>${esc(st.cls.name)}${st.multiCls ? " / " + esc(st.multiCls.name) : ""} (${esc(st.sub.name)})</strong> · ${esc(heritage)} · Comunidade ${esc(st.comm.name)}</div>
        </div>
        <div style="text-align:right">
          <div><strong>Nível ${st.level} (${st.tier}º Patamar)</strong> · Proficiência ${char.proficiency || 1}</div>
          <div>Evasão: <strong>${st.evasion}</strong> · Armadura: <strong>${st.maxArmor} PA</strong> · Limiares: <strong>${st.majorThreshold} / ${st.severeThreshold}</strong></div>
        </div>
      </div>

      <div class="print-grid-6">
        ${DATA.attributes.map((a) => `<div class="print-box" style="margin:0"><strong>${a.short}</strong><div style="font-size:15pt;font-weight:800">${fmtMod(char.attrs[a.key])}</div><small>${a.label}</small></div>`).join("")}
      </div>

      <div class="print-grid-2">
        <div class="print-box">
          <h3>Recursos & Combate</h3>
          <div><strong>PV:</strong> ${st.maxHp - (char.hpMarked || 0)} / ${st.maxHp} &nbsp;|&nbsp; <strong>PF:</strong> ${char.stressMarked || 0} / ${st.maxStress} &nbsp;|&nbsp; <strong>PA Usados:</strong> ${char.armorMarked || 0} / ${st.maxArmor}</div>
          <div><strong>Esperança:</strong> ${char.hope ?? 2} / ${st.maxHope} ${char.scars ? `(${char.scars} Cicatrizes)` : ""} &nbsp;|&nbsp; <strong>Ouro:</strong> ${g.punhados}P · ${g.bolsas}B · ${g.baus}Baú</div>
          <div style="margin-top:6px"><strong>Arma Principal:</strong> ${st.wp ? `${esc(st.wp.name)} (${char.proficiency || 1}${st.wp.damage} ${st.wp.dmgType}, ${st.wp.range})` : "Nenhuma"}</div>
          ${st.ws ? `<div><strong>Arma Secundária:</strong> ${esc(st.ws.name)} (${char.proficiency || 1}${st.ws.damage} ${st.ws.dmgType})</div>` : ""}
          <div><strong>Armadura:</strong> ${esc(st.armor.name)} (${st.armor.major}/${st.armor.severe} · ${st.armor.score} PA)</div>
        </div>

        <div class="print-box">
          <h3>Experiências & Mochila</h3>
          <div>${(char.experiences || []).map((e) => `• <strong>${esc(e.name)}</strong> (${fmtMod(e.value)})`).join("<br>")}</div>
          <div style="margin-top:6px"><strong>Itens:</strong> ${(char.items || []).map((i) => `${esc(i.name)} (×${i.qty})`).join(", ") || "—"}</div>
          ${char.inventory ? `<div style="margin-top:4px">${esc(char.inventory)}</div>` : ""}
        </div>
      </div>

      <div class="print-box">
        <h3>Habilidades (${esc(st.cls.name)} / ${esc(st.sub.name)} / ${esc(heritage)} / ${esc(st.comm.name)})</h3>
        <div><strong>Esperança (${esc(st.cls.hopeFeature.name)}):</strong> ${esc(st.cls.hopeFeature.desc)}</div>
        ${st.cls.classFeatures.map((f) => `<div><strong>${esc(f.name)}:</strong> ${esc(f.desc)}</div>`).join("")}
        <div><strong>Subclasse (${esc(st.sub.name)}):</strong> ${esc(st.sub.fundamental)}</div>
        <div><strong>Ancestralidade:</strong> ${esc(st.ancF1.name)} — ${esc(st.ancF1.desc)} | ${esc(st.ancF2.name)} — ${esc(st.ancF2.desc)}</div>
        <div><strong>Comunidade (${esc(st.comm.feature.name)}):</strong> ${esc(st.comm.feature.desc)}</div>
      </div>

      <div class="print-box">
        <h3>Cartas de Domínio Ativas (${hand.length}/5)</h3>
        ${hand.map((c) => `<div style="margin-bottom:5px"><strong>${esc(c.name)}</strong> (${c.domain} Nv.${c.level} · Troca ${c.recall} PF${(char.cardTokens || {})[c.id] ? ` · Marcadores: ${char.cardTokens[c.id]}` : ""}): ${esc(c.desc)}</div>`).join("") || "Nenhuma carta na mão."}
      </div>

      ${(char.background || char.connections || char.notes) ? `
      <div class="print-box">
        <h3>História, Vínculos & Anotações</h3>
        ${char.background ? `<div><strong>Origem:</strong> ${esc(char.background)}</div>` : ""}
        ${char.connections ? `<div><strong>Vínculos:</strong> ${esc(char.connections)}</div>` : ""}
        ${char.notes ? `<div><strong>Notas:</strong> ${esc(char.notes)}</div>` : ""}
      </div>` : ""}
    `;
    window.print();
  }

  // =========================================================================
  // BESTIÁRIO, AMBIENTES, TESOUROS & FEED NO MODO MESA / MESTRE
  // =========================================================================
  function scaleAdversaryTierUp(adv) {
    const curTier = Number(adv.tier || 1);
    if (curTier >= 4) return null;
    const nextTier = curTier + 1;
    const clone = JSON.parse(JSON.stringify(adv));
    clone.tier = nextTier;
    clone.difficulty = Number(clone.difficulty || 12) + 2;

    // Escala de Limiares por Patamar (mantém "nenhum" para Lacaios)
    const thMatch = String(clone.thresholds || "").match(/(\d+)\s*\/\s*(\d+)/);
    if (thMatch) {
      const majStep = nextTier === 2 ? 4 : nextTier === 3 ? 6 : 8;
      const sevStep = majStep * 2;
      clone.thresholds = `${Number(thMatch[1]) + majStep}/${Number(thMatch[2]) + sevStep}`;
    }

    // PV (+1 exceto Lacaio) e PF (+1)
    if (!/lacaio/i.test(clone.type || "")) clone.hp = Number(clone.hp || 4) + 1;
    clone.stress = Number(clone.stress || 2) + 1;

    // ATQ (+1)
    const atkNum = parseInt(String(clone.atkMod || "0").replace("−", "-"), 10) || 0;
    clone.atkMod = fmtMod(atkNum + 1);

    // Dano (+1 dado e +2 fixo)
    const dm = String(clone.atkDmg || "1d6 fís").match(/^(\d*)d(\d+)(?:\s*([+\-−])\s*(\d+))?(.*)$/i);
    if (dm) {
      const cnt = (dm[1] ? Number(dm[1]) : 1) + 1;
      const sides = Number(dm[2]);
      const curFlat = dm[4] ? Number(dm[4]) * (dm[3] === "-" || dm[3] === "−" ? -1 : 1) : 0;
      const newFlat = curFlat + 2;
      const suffix = (dm[5] || "").trim();
      clone.atkDmg = `${cnt}d${sides}${newFlat > 0 ? "+" + newFlat : newFlat < 0 ? newFlat : ""}${suffix ? " " + suffix : ""}`;
    }

    clone.scaledFrom = clone.scaledFrom || curTier;
    return clone;
  }

  function renderAdversaryFeaturesHtml(features) {
    if (!features || !features.length) return "";
    return `<div class="adv-features-list">
      ${features.map((f) => {
        if (typeof f === "string") return `<div class="adv-feat-item"><strong>${esc(f)}</strong></div>`;
        return `<div class="adv-feat-item"><strong>${esc(f.name)} (${esc(f.kind || "Passiva")}):</strong> ${esc(f.desc)}</div>`;
      }).join("")}
    </div>`;
  }

  function openBestiaryModal(onAddEnemy) {
    // Mapa temporário para pré-visualizar inimigos com patamar elevado dentro do modal
    const previewOverrides = new Map();

    openModal(
      `Bestiário Completo (${(DATA.adversaries || []).length} Oficiais + ${state.homebrewAdversaries.length} Homebrew)`,
      `<div class="form-grid-3" style="margin-bottom:12px">
        <input type="search" id="best-q" placeholder="Buscar nome, habilidade, experiência...">
        <select id="best-tier">
          <option value="all">Todos os Patamares (1–4)</option>
          <option value="1">1º Patamar (Nv. 1)</option>
          <option value="2">2º Patamar (Nv. 2–4)</option>
          <option value="3">3º Patamar (Nv. 5–7)</option>
          <option value="4">4º Patamar (Nv. 8–10)</option>
        </select>
        <div style="display:flex;gap:6px">
          <select id="best-source" style="flex:1">
            <option value="all">Todos (Oficiais + HB)</option>
            <option value="official">Apenas Oficiais</option>
            <option value="homebrew">Apenas Homebrew</option>
          </select>
          <button class="btn btn-gold-outline btn-sm" id="btn-best-new-hb" title="Criar inimigo customizado">✦ Novo HB</button>
        </div>
      </div>
      <div id="best-list" class="bestiary-grid"></div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>`,
      true
    );

    const renderList = () => {
      const q = $("best-q").value.trim().toLowerCase();
      const t = $("best-tier").value;
      const src = $("best-source").value;
      const allList = [
        ...state.homebrewAdversaries.map((x) => ({ ...x, homebrew: true })),
        ...(DATA.adversaries || [])
      ];

      const list = allList
        .map((base) => previewOverrides.get(base.id) || base)
        .filter((a) => {
          if (src === "official" && a.homebrew) return false;
          if (src === "homebrew" && !a.homebrew) return false;
          if (t !== "all" && Number(a.tier) !== Number(t)) return false;
          if (q) {
            const featTxt = (a.features || []).map((f) => typeof f === "string" ? f : `${f.name} ${f.desc}`).join(" ");
            const hay = `${a.name} ${a.type} ${a.desc || ""} ${a.motives || ""} ${a.experiences || ""} ${featTxt}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

      $("best-list").innerHTML = list.slice(0, 48).map((a) => `
        <article class="adv-card ${a.homebrew ? "adv-homebrew" : ""}">
          <div>
            <div class="adv-card-head">
              <h4>${esc(a.name)}</h4>
              <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end">
                <span class="badge badge-gold">P${a.tier}${a.scaledFrom ? ` (↑P${a.scaledFrom})` : ""}</span>
                <span class="badge">${esc(a.type)}</span>
                ${a.homebrew ? `<span class="badge badge-fear">HB</span>` : ""}
              </div>
            </div>
            ${a.desc ? `<p class="adv-desc">${esc(a.desc)}</p>` : ""}
            ${a.motives ? `<p class="adv-motives"><strong>Motivações:</strong> ${esc(a.motives)}</p>` : ""}
            <div class="adv-stats-strip">
              <div><span>Dif.</span><strong>${a.difficulty}</strong></div>
              <div><span>Limiares</span><strong>${esc(a.thresholds)}</strong></div>
              <div><span>PV</span><strong>${a.hp}</strong></div>
              <div><span>PF</span><strong>${a.stress}</strong></div>
            </div>
            <div class="adv-atk-line">
              <strong>ATQ ${esc(a.atkMod)}</strong> · ${esc(a.atkName)} · <strong>${esc(a.atkDmg)}</strong>
            </div>
            ${a.experiences ? `<div class="adv-exp-tag"><strong>Experiências:</strong> ${esc(a.experiences)}</div>` : ""}
            ${renderAdversaryFeaturesHtml(a.features)}
          </div>
          <div class="adv-card-foot">
            <div style="display:flex;gap:5px">
              <button class="btn btn-gold-outline btn-xs" data-scale-adv="${a.id}" ${a.tier >= 4 ? "disabled" : ""} title="Subir 1 Patamar automaticamente">⬆ Subir Patamar</button>
              ${a.scaledFrom ? `<button class="btn btn-ghost btn-xs" data-reset-adv="${a.id}" title="Voltar ao patamar original">↺</button>` : ""}
              ${a.homebrew ? `<button class="btn btn-danger btn-xs" data-del-hb="${a.id}" title="Excluir Homebrew">🗑</button>` : ""}
            </div>
            <button class="btn btn-primary btn-xs" data-pick-adv="${a.id}">+ Adicionar à Cena</button>
          </div>
        </article>`).join("") || `<p class="muted">Nenhum adversário encontrado com esses filtros.</p>`;

      $("best-list").querySelectorAll("[data-pick-adv]").forEach((b) => b.addEventListener("click", () => {
        const id = b.dataset.pickAdv;
        const base = [...state.homebrewAdversaries, ...(DATA.adversaries || [])].find((x) => x.id === id);
        const adv = previewOverrides.get(id) || base;
        if (adv) onAddEnemy(adv);
      }));

      $("best-list").querySelectorAll("[data-scale-adv]").forEach((b) => b.addEventListener("click", () => {
        const id = b.dataset.scaleAdv;
        const base = [...state.homebrewAdversaries, ...(DATA.adversaries || [])].find((x) => x.id === id);
        const cur = previewOverrides.get(id) || base;
        const up = scaleAdversaryTierUp(cur);
        if (up) {
          previewOverrides.set(id, up);
          playSound("hope");
          toast(`${up.name} escalado para o ${up.tier}º Patamar!`);
          renderList();
        }
      }));

      $("best-list").querySelectorAll("[data-reset-adv]").forEach((b) => b.addEventListener("click", () => {
        previewOverrides.delete(b.dataset.resetAdv);
        renderList();
      }));

      $("best-list").querySelectorAll("[data-del-hb]").forEach((b) => b.addEventListener("click", () => {
        const delId = b.dataset.delHb;
        state.homebrewAdversaries = state.homebrewAdversaries.filter((x) => x.id !== delId);
        saveHomebrewAdversaries();
        if (FB && FB.getUser() && navigator.onLine) FB.deleteHomebrewAdversary(delId);
        renderList();
        toast("Inimigo Homebrew removido.");
      }));
    };

    $("btn-best-new-hb").addEventListener("click", () => {
      openHomebrewAdversaryModal((adv) => {
        onAddEnemy(adv);
      });
    });
    $("best-q").addEventListener("input", renderList);
    $("best-tier").addEventListener("change", renderList);
    $("best-source").addEventListener("change", renderList);
    renderList();
  }

  function openTreasureModal() {
    const allTr = DATA.treasures || [];
    openModal(
      `Tesouros & Consumíveis Oficiais (${allTr.length})`,
      `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <button class="btn btn-primary btn-sm" id="btn-roll-item">🎲 Sortear Item Mágico</button>
        <button class="btn btn-hope btn-sm" id="btn-roll-cons">🧪 Sortear Consumível</button>
      </div>
      <div id="tr-rolled-box" class="preview-box hidden" style="margin-top:0;margin-bottom:12px"></div>
      <input type="search" id="tr-search" placeholder="Buscar no catálogo de tesouros..." style="margin-bottom:10px">
      <div id="tr-list" style="max-height:320px;overflow-y:auto"></div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>`
    );

    const sendToChar = (tr) => {
      const ch = getActiveChar() || state.characters[0];
      if (!ch) { toast("Crie uma ficha primeiro para receber itens."); return; }
      ch.items = ch.items || [];
      ch.items.push({ id: uid(), name: tr.name, qty: 1, type: tr.kind === "Consumível" ? "Consumível" : "Tesouro", desc: tr.desc });
      saveCharacter(ch, true);
      toast(`"${tr.name}" enviado para a mochila de ${ch.name}!`);
    };

    const showRolled = (kind) => {
      const pool = allTr.filter((x) => x.kind === kind);
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      playSound("hope");
      const box = $("tr-rolled-box");
      box.classList.remove("hidden");
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <h4>✦ ${esc(pick.name)} <span class="badge">${esc(pick.kind)} #${pick.roll}</span></h4>
          <button class="btn btn-gold-outline btn-xs" id="btn-send-rolled">+ Enviar p/ Mochila</button>
        </div>
        <p class="small" style="margin:4px 0 0">${esc(pick.desc)}</p>`;
      $("btn-send-rolled").addEventListener("click", () => sendToChar(pick));
    };

    $("btn-roll-item").addEventListener("click", () => showRolled("Item"));
    $("btn-roll-cons").addEventListener("click", () => showRolled("Consumível"));

    const renderList = () => {
      const q = $("tr-search").value.trim().toLowerCase();
      const filtered = allTr.filter((x) => !q || `${x.name} ${x.desc} ${x.kind}`.toLowerCase().includes(q));
      $("tr-list").innerHTML = filtered.slice(0, 40).map((t) => `
        <div class="inv-item-row">
          <div class="inv-item-info">
            <strong>${esc(t.name)}</strong> <span class="badge">${esc(t.kind)}</span>
            <div class="small muted">${esc(t.desc)}</div>
          </div>
          <button class="btn btn-ghost btn-xs" data-send-tr="${t.id}">+ Mochila</button>
        </div>`).join("");
      $("tr-list").querySelectorAll("[data-send-tr]").forEach((b) => b.addEventListener("click", () => {
        const tr = allTr.find((x) => x.id === b.dataset.sendTr);
        if (tr) sendToChar(tr);
      }));
    };
    $("tr-search").addEventListener("input", renderList);
    renderList();
  }


  // =========================================================================
  // CARTAS DE DOMÍNIO HOMEBREW, ADVERSÁRIO HOMEBREW & ESCUDO DE REGRAS
  // =========================================================================
  function openCustomCardModal(char) {
    openModal(
      "✦ Criar Carta de Domínio Homebrew",
      `
      <div class="form-grid-2">
        <div><label class="field-label">Nome da Carta *</label><input type="text" id="cc-name" placeholder="Ex: Lâmina Astral"></div>
        <div><label class="field-label">Domínio</label><select id="cc-dom">${Object.keys(DATA.domains).map((d) => `<option>${d}</option>`).join("")}</select></div>
      </div>
      <div class="form-grid-3" style="margin-top:10px">
        <div><label class="field-label">Tipo</label><select id="cc-type"><option>Feitiço</option><option>Talento</option><option>Grimório</option></select></div>
        <div><label class="field-label">Nível (1–10)</label><input type="number" id="cc-lvl" min="1" max="10" value="${char.level || 1}"></div>
        <div><label class="field-label">Custo de Troca (PF)</label><input type="number" id="cc-rec" min="0" max="5" value="1"></div>
      </div>
      <div style="margin-top:10px">
        <label class="field-label">Descrição / Efeito *</label>
        <textarea id="cc-desc" rows="4" placeholder="Descreva os custos em Esperança/PF, testes e efeitos..."></textarea>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="cc-save">✦ Criar & Adicionar</button>`
    );
    $("cc-save").addEventListener("click", () => {
      const name = $("cc-name").value.trim(), desc = $("cc-desc").value.trim();
      if (!name || !desc) { toast("Preencha o nome e a descrição da carta."); return; }
      const card = {
        id: "cc_" + uid(),
        name,
        domain: $("cc-dom").value,
        type: $("cc-type").value,
        level: Math.max(1, Math.min(10, Number($("cc-lvl").value || 1))),
        recall: Math.max(0, Number($("cc-rec").value || 0)),
        desc,
        homebrew: true
      };
      char.customCards = char.customCards || [];
    char.macros = char.macros || [];
      char.customCards.push(card);
      if ((char.cardsHand || []).length < 5) char.cardsHand.push(card.id);
      else char.cardsVault.push(card.id);
      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`Carta "${name}" criada!`);
    });
  }

  function openHomebrewAdversaryModal(onSave) {
    const draftFeats = [];
    openModal(
      "✦ Criador de Inimigo Homebrew",
      `
      <div class="form-grid-3">
        <div><label class="field-label">Nome *</label><input type="text" id="ha-name" placeholder="Ex: Cavaleiro da Umbra"></div>
        <div><label class="field-label">Patamar</label><select id="ha-tier"><option value="1">1º Patamar</option><option value="2">2º Patamar</option><option value="3">3º Patamar</option><option value="4">4º Patamar</option></select></div>
        <div><label class="field-label">Tipo</label><select id="ha-type"><option>Comum</option><option>Lacaio</option><option>Oportunista</option><option>Brutamonte</option><option>Atirador</option><option>Assistente</option><option>Manipulador</option><option>Líder</option><option>Solo</option></select></div>
      </div>
      <div class="form-grid-2" style="margin-top:10px">
        <div><label class="field-label">Descrição Curta</label><input type="text" id="ha-desc" placeholder="Ex: Um guerreiro envolto em névoa sombria."></div>
        <div><label class="field-label">Motivações e Táticas</label><input type="text" id="ha-motives" placeholder="Ex: cercar, intimidar, proteger o altar"></div>
      </div>
      <div class="form-grid-3" style="margin-top:10px">
        <div><label class="field-label">Dificuldade</label><input type="number" id="ha-diff" value="13"></div>
        <div><label class="field-label">Limiares (ex: 8/16 ou nenhum)</label><input type="text" id="ha-th" value="8/16"></div>
        <div><label class="field-label">PV / PF</label><div style="display:flex;gap:6px"><input type="number" id="ha-hp" value="6" title="PV"><input type="number" id="ha-pf" value="3" title="PF"></div></div>
      </div>
      <div class="form-grid-3" style="margin-top:10px">
        <div><label class="field-label">ATQ (ex: +3)</label><input type="text" id="ha-atk" value="+2"></div>
        <div><label class="field-label">Ataque & Alcance</label><input type="text" id="ha-aname" value="Espada sombria: corpo a corpo"></div>
        <div><label class="field-label">Dano (ex: 2d8+4 fís)</label><input type="text" id="ha-dmg" value="1d10+3 fís"></div>
      </div>
      <div style="margin-top:10px">
        <label class="field-label">Experiências (ex: Rastrear +3, Intimidar +2)</label>
        <input type="text" id="ha-exp" placeholder="Opcional">
      </div>

      <div class="preview-box" style="margin-top:12px">
        <h4>Habilidades da Criatura</h4>
        <div id="ha-feats-list"></div>
        <div class="form-grid-3" style="margin-top:8px">
          <input type="text" id="ha-fn" placeholder="Nome da habilidade">
          <select id="ha-fk"><option>Passiva</option><option>Ação</option><option>Reação</option></select>
          <button class="btn btn-gold-outline btn-sm" id="ha-add-feat" type="button">+ Adicionar Habilidade</button>
        </div>
        <textarea id="ha-fd" rows="2" placeholder="Descrição mecânica da habilidade..." style="margin-top:6px"></textarea>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-gold-outline" id="ha-save-only">💾 Salvar no Bestiário</button>
       <button class="btn btn-primary" id="ha-save-add">✦ Salvar & Adicionar à Cena</button>`,
      true
    );

    const renderDraftFeats = () => {
      $("ha-feats-list").innerHTML = draftFeats.length
        ? draftFeats.map((f, i) => `<div class="adv-feat-item" style="display:flex;justify-content:space-between;gap:8px;margin-bottom:5px"><span><strong>${esc(f.name)} (${esc(f.kind)}):</strong> ${esc(f.desc)}</span><button class="btn btn-danger btn-xs" data-rm-hf="${i}">✕</button></div>`).join("")
        : `<p class="small muted" style="margin:0">Nenhuma habilidade adicionada ainda.</p>`;
      $("ha-feats-list").querySelectorAll("[data-rm-hf]").forEach((b) => b.addEventListener("click", () => {
        draftFeats.splice(Number(b.dataset.rmHf), 1);
        renderDraftFeats();
      }));
    };
    renderDraftFeats();

    $("ha-add-feat").addEventListener("click", () => {
      const fn = $("ha-fn").value.trim(), fd = $("ha-fd").value.trim();
      if (!fn || !fd) { toast("Informe o nome e a descrição da habilidade."); return; }
      draftFeats.push({ name: fn, kind: $("ha-fk").value, desc: fd });
      $("ha-fn").value = "";
      $("ha-fd").value = "";
      renderDraftFeats();
    });

    const buildAdv = () => {
      const name = $("ha-name").value.trim();
      if (!name) { toast("Informe o nome do adversário."); return null; }
      return {
        id: "hb_adv_" + uid(),
        name,
        tier: Number($("ha-tier").value || 1),
        type: $("ha-type").value,
        desc: $("ha-desc").value.trim(),
        motives: $("ha-motives").value.trim(),
        difficulty: Number($("ha-diff").value || 12),
        thresholds: $("ha-th").value.trim() || "7/14",
        hp: Number($("ha-hp").value || 5),
        stress: Number($("ha-pf").value || 3),
        atkMod: $("ha-atk").value.trim() || "+1",
        atkName: $("ha-aname").value.trim() || "Ataque",
        atkDmg: $("ha-dmg").value.trim() || "1d8 fís",
        experiences: $("ha-exp").value.trim(),
        features: [...draftFeats],
        homebrew: true
      };
    };

    $("ha-save-only").addEventListener("click", () => {
      const adv = buildAdv();
      if (!adv) return;
      adv.updatedAt = Date.now();
      state.homebrewAdversaries.unshift(adv);
      saveHomebrewAdversaries();
      if (FB && FB.getUser() && navigator.onLine) FB.saveHomebrewAdversary(adv);
      closeModal();
      toast(`"${adv.name}" salvo no seu Bestiário Homebrew!`);
    });

    $("ha-save-add").addEventListener("click", () => {
      const adv = buildAdv();
      if (!adv) return;
      adv.updatedAt = Date.now();
      state.homebrewAdversaries.unshift(adv);
      saveHomebrewAdversaries();
      if (FB && FB.getUser() && navigator.onLine) FB.saveHomebrewAdversary(adv);
      closeModal();
      if (onSave) onSave(adv);
    });
  }

  function openRulesReferenceModal() {
    openModal(
      "📖 Escudo de Referência Rápida — Daggerheart (PT-BR)",
      `
      <h4 style="margin:0 0 6px;color:var(--gold-bright)">Dados de Dualidade (2d12)</h4>
      <table class="rules-table">
        <tr><th>Resultado</th><th>Efeito</th></tr>
        <tr><td><strong>Crítico (Iguais)</strong></td><td>Sucesso automático, +1 Esperança, –1 PF. No dano: valor máximo dos dados + rolagem normal.</td></tr>
        <tr><td><strong>Sucesso c/ Esperança</strong></td><td>Ação bem-sucedida e você ganha <strong>+1 Esperança</strong>.</td></tr>
        <tr><td><strong>Sucesso c/ Medo</strong></td><td>Você consegue, mas com custo/complicação; o Mestre ganha <strong>+1 Medo</strong>.</td></tr>
        <tr><td><strong>Falha c/ Esperança</strong></td><td>Algo dá errado, mas você ganha <strong>+1 Esperança</strong>.</td></tr>
        <tr><td><strong>Falha c/ Medo</strong></td><td>Consequência severa e o Mestre ganha <strong>+1 Medo</strong>.</td></tr>
      </table>

      <h4 style="margin:12px 0 6px;color:var(--gold-bright)">Alcances & Dificuldades</h4>
      <div class="form-grid-2">
        <table class="rules-table">
          <tr><th>Alcance</th><th>Referência</th></tr>
          <tr><td>Corpo a corpo</td><td>Toque / ~1,5 m</td></tr>
          <tr><td>Muito próximo</td><td>Até ~3 m</td></tr>
          <tr><td>Próximo</td><td>Até ~9 m</td></tr>
          <tr><td>Distante</td><td>Até ~30 m</td></tr>
          <tr><td>Muito distante</td><td>Além de 30 m</td></tr>
        </table>
        <table class="rules-table">
          <tr><th>Dificuldade</th><th>Nível</th></tr>
          <tr><td><strong>5</strong></td><td>Fácil</td></tr>
          <tr><td><strong>10</strong></td><td>Moderada</td></tr>
          <tr><td><strong>15</strong></td><td>Difícil</td></tr>
          <tr><td><strong>20</strong></td><td>Muito Difícil</td></tr>
          <tr><td><strong>25 / 30</strong></td><td>Quase Impossível / Lendária</td></tr>
        </table>
      </div>

      <h4 style="margin:8px 0 6px;color:var(--gold-bright)">Trabalho em Equipe & Ações</h4>
      <p class="small" style="margin:0">
        • <strong>Ajudar um Aliado:</strong> gaste <strong>1 Esperança</strong> para conceder <strong>+1d6</strong> de vantagem.<br>
        • <strong>Teste em Dupla (Tag Team):</strong> 1x por sessão, gaste <strong>3 Esperança</strong> para agir junto com um aliado, escolhendo o melhor resultado e somando os danos.<br>
        • <strong>Atalhos no Desktop:</strong> pressione <code>R</code> na ficha para abrir/fechar os dados e <code>Esc</code> para fechar janelas.
      </p>
      <h4 style="margin:14px 0 6px;color:var(--gold-bright)">6 Cenários de Campanha Oficiais (Sessão Zero)</h4>
      <div class="adv-features-list">
        ${(DATA.campaignFrames || []).map((cf) => `<div class="adv-feat-item"><strong>${esc(cf.name)}</strong> (${esc(cf.complexity)} · ${esc(cf.tone)}): ${esc(cf.desc)}</div>`).join("")}
      </div>`,
      `<button class="btn btn-primary" onclick="window.__closeModal()">Fechar</button>`,
      true
    );
  }


  // =========================================================================
  // GERADOR ALEATÓRIO (1º NÍVEL), COPIAR RESUMO & MACROS PERSONALIZADAS
  // =========================================================================
  function generateRandomCharacter() {
    const names = ["Kaelen", "Lyra", "Thorne", "Vesper", "Bram", "Isolde", "Orin", "Sera", "Rowan", "Nyra", "Garrick", "Talia", "Dorian", "Mira", "Zephyr", "Caelum"];
    const expPool = ["Batedor das Fronteiras", "Sobrevivente Teimoso", "Mãos Leves", "Estudioso de Ruínas", "Voz Persuasiva", "Olhar de Falcão", "Veterano de Guilda", "Coração Valente", "Herborista Errante", "Nascido nas Sombras"];
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const cls = pick(DATA.classes);
    const sub = pick(cls.subclasses);
    const anc = pick(DATA.ancestries);
    const comm = pick(DATA.communities);
    const t1Wp = DATA.weaponsPrimary.filter((w) => w.tier === 1 && (sub.spellcast ? true : w.category === "Física"));
    const wp = pick(t1Wp);
    const t1Arm = DATA.armors.filter((a) => a.tier === 1 && a.id !== "arm_sem");
    const arm = pick(t1Arm);
    const lv1Cards = DATA.domainCards.filter((c) => c.level === 1 && cls.domains.includes(c.domain));
    const shuffled = lv1Cards.slice().sort(() => Math.random() - 0.5);
    const maxC = sub.id === "discipulo_conhecimento" ? 3 : 2;
    const e1 = pick(expPool);
    const e2 = pick(expPool.filter((x) => x !== e1));

    const ch = createBlankCharacter({
      name: pick(names),
      classId: cls.id,
      subclassId: sub.id,
      ancestryId: anc.id,
      communityId: comm.id,
      attrs: { ...cls.suggestedStats },
      primaryWeaponId: wp.id,
      secondaryWeaponId: "",
      armorId: arm.id,
      experiences: [
        { name: e1, value: anc.id === "clank" ? 3 : 2 },
        { name: e2, value: 2 }
      ],
      cardsHand: shuffled.slice(0, maxC).map((c) => c.id)
    });
    saveCharacter(ch);
    state.activeId = ch.id;
    state.undoStack = [];
    state.activeTab = "combate";
    playSound("hope");
    toast(`Aventureiro "${ch.name}" (${cls.name} ${anc.name}) gerado!`);
    showView("sheet");
  }

  function copyCharacterSummary(char, st) {
    const heritage = char.mixedAncestry ? `${st.anc1.name}/${st.anc2.name}` : st.anc1.name;
    const hand = (char.cardsHand || []).map((id) => getCardById(id, char)?.name).filter(Boolean);
    const attrsLine = DATA.attributes.map((a) => `${a.short} ${fmtMod(char.attrs[a.key])}`).join(" | ");
    const txt = [
      `✦ *${char.name}* — Nv. ${st.level} (${st.tier}º Patamar)`,
      `📜 ${st.cls.name}${st.multiCls ? " / " + st.multiCls.name : ""} (${st.sub.name}) · ${heritage} · ${st.comm.name}`,
      `🛡 Evasão: ${st.evasion} | Armadura: ${st.maxArmor - (char.armorMarked || 0)}/${st.maxArmor} PA | Limiares: ${st.majorThreshold}/${st.severeThreshold}`,
      `❤ PV: ${st.maxHp - (char.hpMarked || 0)}/${st.maxHp} | ⚡ PF: ${char.stressMarked || 0}/${st.maxStress} | ✨ Esperança: ${char.hope ?? 2}/${st.maxHope}`,
      `🎲 ${attrsLine}`,
      `⚔ Armas: ${st.wp ? `${st.wp.name} (${char.proficiency || 1}${st.wp.damage} ${st.wp.dmgType})` : "—"}${st.ws ? ` + ${st.ws.name}` : ""}`,
      `🃏 Cartas Ativas: ${hand.join(", ") || "Nenhuma"}`
    ].join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast("Resumo copiado para WhatsApp / Discord!"));
    } else {
      openModal("Copiar Resumo", `<textarea rows="8" readonly>${esc(txt)}</textarea>`, `<button class="btn btn-primary" onclick="window.__closeModal()">Fechar</button>`);
    }
  }

  function openMacroModal(char) {
    openModal(
      "Nova Macro de Rolagem",
      `<div class="form-grid-3">
        <div><label class="field-label">Nome *</label><input type="text" id="mc-name" placeholder="Ex: Ataque Furtivo"></div>
        <div><label class="field-label">Dados (ex: 2d6+3)</label><input type="text" id="mc-expr" value="2d6"></div>
        <div><label class="field-label">Tipo</label><select id="mc-kind"><option value="damage">Dano</option><option value="heal">Cura</option><option value="hope">Livre</option></select></div>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="mc-save">Salvar Macro</button>`
    );
    $("mc-save").addEventListener("click", () => {
      const name = $("mc-name").value.trim(), expr = $("mc-expr").value.trim();
      if (!name || !expr) return;
      char.macros = char.macros || [];
      char.macros.push({ id: uid(), name, expr, kind: $("mc-kind").value });
      saveCharacter(char, true);
      closeModal();
      renderSheet();
    });
  }

  function executeMacroRoll(macro, char) {
    const m = String(macro.expr || "1d6").match(/^(\d*)d(\d+)(?:\s*([+\-−])\s*(\d+))?/i);
    const cnt = m && m[1] ? Number(m[1]) : 1;
    const sides = m ? Number(m[2]) : 6;
    const flat = m && m[4] ? Number(m[4]) * (m[3] === "-" || m[3] === "−" ? -1 : 1) : 0;
    const rolls = Array.from({ length: cnt }, () => rollDie(sides));
    const total = rolls.reduce((a, b) => a + b, 0) + flat;
    playSound(macro.kind === "heal" ? "heal" : macro.kind === "damage" ? "damage" : "roll");
    openDiceDrawer();
    const banner = $("dice-result-banner");
    banner.className = `dice-result-banner ${macro.kind === "damage" ? "res-crit" : "res-hope"}`;
    banner.innerHTML = `<div class="small"><strong>Macro: ${esc(macro.name)}</strong> (${esc(macro.expr)})</div><div class="dice-total-big">${total}</div><div class="small">Dados: [${rolls.join(", ")}]${flat ? " " + fmtMod(flat) : ""}</div>`;
    const summary = `${macro.name} (${macro.expr}): ${total}`;
    state.rollLog.unshift({ time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), text: `<strong>${esc(macro.name)}</strong>: <strong>${total}</strong> [${rolls.join("+")}${flat ? fmtMod(flat) : ""}]` });
    if (state.rollLog.length > 20) state.rollLog.pop();
    renderDiceLog();
    if (state.campaignCode && state.campaignLinkedCharId === char.id) {
      FB.pushCampaignRoll(state.campaignCode, { charName: char.name, kind: macro.kind, summary });
    }
  }

  // =========================================================================
  // INICIALIZAÇÃO
  // =========================================================================
  function initApp() {
    initTheme();
    initSound();
    loadLocalData();
    populateClassFilter();

    $("btn-home").addEventListener("click", () => showView("library"));
    $("btn-nav-library").addEventListener("click", () => showView("library"));
    $("btn-nav-campaign").addEventListener("click", () => showView("campaign"));
    $("btn-open-rules").addEventListener("click", openRulesReferenceModal);
    $("mobile-bottom-nav").querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        const t = b.dataset.mtab;
        if (t === "dice") { state.diceOpen ? closeDiceDrawer() : openDiceDrawer(); return; }
        state.activeTab = t;
        renderSheet();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("modal-backdrop").classList.contains("hidden")) closeModal();
        else if (state.diceOpen) closeDiceDrawer();
      } else if ((e.key === "r" || e.key === "R") && state.view === "sheet") {
        const tag = (document.activeElement?.tagName || "").toLowerCase();
        if (!["input", "textarea", "select"].includes(tag)) {
          state.diceOpen ? closeDiceDrawer() : openDiceDrawer();
        }
      }
    });
    $("btn-new-wizard").addEventListener("click", startWizard);
    $("btn-new-random").addEventListener("click", generateRandomCharacter);
    $("btn-empty-new").addEventListener("click", startWizard);
    $("btn-new-quick").addEventListener("click", () => {
      const ch = createBlankCharacter();
      saveCharacter(ch);
      state.activeId = ch.id;
      state.activeTab = "combate";
      toast("Ficha rápida criada!");
      showView("sheet");
    });

    $("lib-search").addEventListener("input", (e) => { state.search = e.target.value; renderLibrary(); });
    $("lib-filter-class").addEventListener("change", (e) => { state.filterClass = e.target.value; renderLibrary(); });
    $("btn-sync-now").addEventListener("click", () => syncWithCloud(true));
    $("btn-export-all").addEventListener("click", () => {
      if (!state.characters.length) { toast("Nenhuma ficha para exportar."); return; }
      downloadJson({ app: "daggerheart-pwa", exportedAt: new Date().toISOString(), characters: state.characters }, "daggerheart-biblioteca-backup.json");
      toast("Backup JSON exportado!");
    });
    $("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const incoming = Array.isArray(parsed) ? parsed : Array.isArray(parsed.characters) ? parsed.characters : parsed && parsed.name ? [parsed] : [];
          if (!incoming.length) throw new Error("inválido");
          incoming.forEach((c) => { c.id = c.id || uid(); saveCharacter(c, true); });
          renderLibrary();
          toast(`${incoming.length} ficha(s) importada(s)!`);
        } catch { toast("Arquivo JSON inválido."); }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    $("btn-wizard-cancel").addEventListener("click", () => showView("library"));
    $("btn-wizard-prev").addEventListener("click", () => { if (state.wizard && state.wizard.step > 0) { state.wizard.step--; renderWizard(); } });
    $("btn-wizard-next").addEventListener("click", nextWizardStep);

    $("fab-dice").addEventListener("click", () => (state.diceOpen ? closeDiceDrawer() : openDiceDrawer()));
    $("btn-close-dice").addEventListener("click", closeDiceDrawer);
    $("btn-clear-log").addEventListener("click", () => { state.rollLog = []; renderDiceLog(); });
    $("btn-modal-close").addEventListener("click", closeModal);
    $("modal-backdrop").addEventListener("click", (e) => { if (e.target === $("modal-backdrop")) closeModal(); });

    window.addEventListener("online", () => {
      updateNetStatus();
      toast("Conexão restaurada!");
      if (FB && FB.getUser()) {
        syncWithCloud(false);
        if (state.campaignCode) connectCampaignRealtime(state.campaignCode);
      }
    });
    window.addEventListener("offline", () => {
      updateNetStatus();
      toast("Modo Offline ativo — alterações salvas localmente.");
    });

    if (FB) {
      FB.init();
      FB.onAuthChange((user) => {
        renderAuthArea(user);
        if (user && navigator.onLine) {
          syncWithCloud(true);
          if (state.campaignCode) connectCampaignRealtime(state.campaignCode);
        }
      });
      renderAuthArea(FB.getUser());
    }

    registerPWA();
    updateNetStatus();
    showView("library");
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
