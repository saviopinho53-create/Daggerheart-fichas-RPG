/* ==========================================================================
   DAGGERHEART — APP CONTROLLER (PWA OFFLINE-FIRST + FIREBASE SYNC)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.DH_DATA;
  const FB = window.DH_FIREBASE;
  const STORAGE_KEY = "daggerheart_library_v1";

  // Estado Global do App
  const state = {
    view: "library", // "library" | "wizard" | "sheet"
    characters: [],
    activeId: null,
    activeTab: "combate",
    search: "",
    filterClass: "",
    wizard: null,
    rollLog: [],
    deferredInstallPrompt: null,
    diceOpen: false,
    diceSelectedAttr: "agilidade"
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

  function getWeaponPrimary(id) {
    return DATA.weaponsPrimary.find((w) => w.id === id) || null;
  }

  function getWeaponSecondary(id) {
    return DATA.weaponsSecondary.find((w) => w.id === id) || null;
  }

  function getArmor(id) {
    return DATA.armors.find((a) => a.id === id) || DATA.armors[0];
  }

  function getCardById(id) {
    return DATA.domainCards.find((c) => c.id === id) || null;
  }

  function toast(msg) {
    const box = $("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  // =========================================================================
  // CÁLCULOS DERIVADOS DA FICHA (REGRAS OFICIAIS DAGGERHEART PT-BR)
  // =========================================================================
  function computeStats(char) {
    const cls = getClassById(char.classId);
    const sub = getSubclassById(cls, char.subclassId);
    const anc1 = getAncestryById(char.ancestryId);
    const anc2 = char.mixedAncestry ? getAncestryById(char.ancestry2Id) : anc1;
    const armor = getArmor(char.armorId);
    const wp = getWeaponPrimary(char.primaryWeaponId);
    const ws = getWeaponSecondary(char.secondaryWeaponId);
    const level = Number(char.level || 1);
    const tier = getTier(level);

    // Habilidades de Ancestralidade (simples ou mista: f1 da anc1 + f2 da anc2)
    const ancF1 = anc1.f1;
    const ancF2 = anc2.f2;

    // Bônus automáticos de Ancestralidade & Subclasse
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

    // Penalidades/bônus de equipamento na Evasão
    let equipEvasionMod = Number(armor.evasionMod || 0);
    if (wp && /–1 em Evasão|-1 em Evasão/i.test(wp.feature)) equipEvasionMod -= 1;
    if (ws && ws.evasionMod) equipEvasionMod += ws.evasionMod;

    const maxHp = cls.hp + bonusHp;
    const maxStress = 6 + bonusStress;
    const maxArmor = (armor.score || 0) + (ws && ws.armorBonus ? ws.armorBonus : 0) + Number(char.bonusArmor || 0);
    const evasion = cls.evasion + bonusEvasion + equipEvasionMod;

    // Limiares de Dano (Base Armadura + Nível; Sem Armadura = Nível / 2x Nível)
    let majorThreshold = armor.id === "arm_sem" ? level : armor.major + level;
    let severeThreshold = armor.id === "arm_sem" ? level * 2 : armor.severe + level;
    majorThreshold += bonusThresholds;
    severeThreshold += bonusThresholds;
    if (sub.id === "sentinela_alada" && char.subclassTier === "maestria") {
      severeThreshold += 4;
    }

    // Domínios permitidos (classe + eventual multiclasse)
    const allowedDomains = [...cls.domains];
    if (char.multiclassDomain && !allowedDomains.includes(char.multiclassDomain)) {
      allowedDomains.push(char.multiclassDomain);
    }

    const maxHope = Math.max(0, 6 - Number(char.scars || 0));

    return {
      cls, sub, anc1, anc2, ancF1, ancF2,
      comm: getCommunityById(char.communityId),
      armor, wp, ws, level, tier,
      maxHp, maxStress, maxArmor, evasion,
      majorThreshold, severeThreshold,
      allowedDomains, maxHope
    };
  }

  // =========================================================================
  // PERSISTÊNCIA LOCAL + SINCRONIZAÇÃO FIREBASE
  // =========================================================================
  function loadLocalLibrary() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.characters = parsed;
          return;
        }
      }
    } catch (e) {
      console.warn("Erro ao ler localStorage:", e);
    }
    state.characters = [];
  }

  function saveLocalLibrary() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.characters));
    } catch (e) {
      console.error("Erro ao salvar no localStorage:", e);
      toast("Atenção: espaço de armazenamento local cheio.");
    }
  }

  function saveCharacter(charObj, silent = false) {
    charObj.updatedAt = Date.now();
    const idx = state.characters.findIndex((c) => c.id === charObj.id);
    if (idx >= 0) state.characters[idx] = charObj;
    else state.characters.unshift(charObj);

    saveLocalLibrary();
    if (FB && FB.getUser() && navigator.onLine) {
      FB.saveCharacter(charObj).then((res) => {
        if (res.synced && !silent) updateNetStatus();
      });
    }
  }

  function deleteCharacter(charId) {
    state.characters = state.characters.filter((c) => c.id !== charId);
    saveLocalLibrary();
    if (FB && FB.getUser() && navigator.onLine) {
      FB.deleteCharacter(charId);
    }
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
      if (showFeedback) toast("Biblioteca sincronizada com o Google!");
    } else if (showFeedback) {
      toast("Não foi possível sincronizar agora. Dados mantidos localmente.");
    }
    updateNetStatus();
  }

  // =========================================================================
  // STATUS DE REDE, AUTH GOOGLE & PWA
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

  function updateNetStatus() {
    setNetStatus("auto");
  }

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
        await FB.signOut();
        toast("Desconectado. Suas fichas continuam salvas localmente.");
      });
      if (syncBtn) syncBtn.classList.remove("hidden");
    } else {
      area.innerHTML = `<button id="btn-google-login" class="btn btn-gold-outline btn-sm">Entrar com Google</button>`;
      $("btn-google-login").addEventListener("click", async () => {
        try {
          await FB.signInWithGoogle();
        } catch (err) {
          toast(err.message || "Não foi possível entrar com Google.");
        }
      });
      if (syncBtn) syncBtn.classList.add("hidden");
    }
    updateNetStatus();
  }

  function registerPWA() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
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
    ["library", "wizard", "sheet"].forEach((v) => {
      const el = $("view-" + v);
      if (v === name) {
        el.classList.remove("hidden");
        el.classList.add("active");
      } else {
        el.classList.add("hidden");
        el.classList.remove("active");
      }
    });

    if (name === "sheet") {
      $("fab-dice").classList.remove("hidden");
    } else {
      $("fab-dice").classList.add("hidden");
      closeDiceDrawer();
    }

    if (name === "library") renderLibrary();
    if (name === "wizard") renderWizard();
    if (name === "sheet") renderSheet();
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
        const heritage = c.mixedAncestry
          ? `${st.anc1.name} / ${st.anc2.name}`
          : st.anc1.name;

        const monogram = (c.name || "?").trim().charAt(0).toUpperCase() || "✦";
        return `
        <article class="char-card" style="--card-accent:${dom1.color};--card-accent-2:${dom2.color}">
          <div>
            <div class="char-card-top">
              <div class="char-card-id-wrap">
                <div class="char-monogram" aria-hidden="true">${esc(monogram)}</div>
                <div style="min-width:0">
                  <h3 class="char-card-title">${esc(c.name || "Sem Nome")}</h3>
                  <div class="char-card-sub">${esc(st.cls.name)} • ${esc(st.sub.name)}</div>
                </div>
              </div>
              <span class="badge badge-gold">Nv. ${st.level} · P${st.tier}</span>
            </div>
            <div class="small muted">${esc(heritage)} • ${esc(st.comm.name)}</div>
            <div class="char-card-meta">
              <span class="badge badge-domain" style="background:${dom1.color}">${dom1.icon} ${dom1.id}</span>
              <span class="badge badge-domain" style="background:${dom2.color}">${dom2.icon} ${dom2.id}</span>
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

  function createBlankCharacter(overrides = {}) {
    const cls = getClassById(overrides.classId || "guerreiro");
    const sub = getSubclassById(cls, overrides.subclassId);
    return Object.assign(
      {
        id: uid(),
        name: "Novo Aventureiro",
        pronouns: "",
        level: 1,
        proficiency: 1,
        classId: cls.id,
        subclassId: sub.id,
        subclassTier: "fundamental", // fundamental | especializacao | maestria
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
        primaryWeaponId: "wp_espada_longa_1",
        secondaryWeaponId: "",
        armorId: "arm_couro_1",
        gold: { punhados: 1, bolsas: 0, baus: 0 },
        experiences: [
          { name: "Sobrevivente dos Ermos", value: 2 },
          { name: "Olhar Atento", value: 2 }
        ],
        cardsHand: [],
        cardsVault: [],
        inventory: [
          "Tocha, 15m de corda, suprimentos básicos",
          "Poção de Vida Menor (1d4 PV)",
          cls.classItems
        ].join("\n"),
        background: "",
        connections: "",
        notes: "",
        // Extras de classe
        prayerDice: [],
        slayerDice: 0,
        tideTokens: 0,
        strangePattern: 7,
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
    "1. Classe",
    "2. Herança",
    "3. Atributos",
    "4. Equipamento",
    "5. Experiências",
    "6. Cartas",
    "7. Revisão"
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
      startingPotion: "Poção de Vida Menor (recupere 1d4 PV)",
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
      (label, i) =>
        `<button class="step-pill ${i === w.step ? "active" : i < w.step ? "done" : ""}" data-step="${i}">${label}</button>`
    ).join("");
    $("wizard-stepper").querySelectorAll(".step-pill").forEach((b) => {
      b.addEventListener("click", () => {
        w.step = Number(b.dataset.step);
        renderWizard();
      });
    });

    $("btn-wizard-prev").disabled = w.step === 0;
    $("btn-wizard-next").textContent = w.step === WIZARD_STEPS.length - 1 ? "✦ Criar Ficha" : "Próximo →";
    $("wizard-validation-msg").textContent = "";

    const body = $("wizard-body");
    const cls = getClassById(w.classId);
    const sub = getSubclassById(cls, w.subclassId);

    // PASSO 0: Conceito, Classe & Subclasse
    if (w.step === 0) {
      body.innerHTML = `
        <div class="form-grid-2">
          <div>
            <label class="field-label">Nome do Personagem *</label>
            <input type="text" id="wiz-name" value="${esc(w.name)}" placeholder="Ex: Kaelen, Lyra, Thorne...">
          </div>
          <div>
            <label class="field-label">Pronomes / Gênero (opcional)</label>
            <input type="text" id="wiz-pronouns" value="${esc(w.pronouns)}" placeholder="Ex: ele/dele, ela/dela, elu/delu">
          </div>
        </div>
        <h3 style="margin:18px 0 6px;color:var(--gold-bright)">Escolha sua Classe</h3>
        <div class="select-grid">
          ${DATA.classes
            .map((c) => {
              const d1 = DATA.domains[c.domains[0]];
              const d2 = DATA.domains[c.domains[1]];
              return `
              <div class="choice-card ${c.id === w.classId ? "selected" : ""}" data-cls="${c.id}">
                <h4>${esc(c.name)}</h4>
                <p>Evasão ${c.evasion} · PV ${c.hp}</p>
                <div style="display:flex;gap:4px;margin-top:6px;flex-wrap:wrap">
                  <span class="badge badge-domain" style="background:${d1.color}">${d1.id}</span>
                  <span class="badge badge-domain" style="background:${d2.color}">${d2.id}</span>
                </div>
              </div>`;
            })
            .join("")}
        </div>
        <h3 style="margin:18px 0 6px;color:var(--gold-bright)">Subclasse de ${esc(cls.name)}</h3>
        <div class="form-grid-2">
          ${cls.subclasses
            .map(
              (s) => `
            <div class="choice-card ${s.id === w.subclassId ? "selected" : ""}" data-sub="${s.id}">
              <h4>${esc(s.name)} ${s.spellcast ? `<span class="badge badge-hope">Conj.: ${esc(s.spellcast)}</span>` : ""}</h4>
              <p>${esc(s.summary)}</p>
              <p style="margin-top:8px;color:#dce1f4"><strong>Fundamental:</strong> ${esc(s.fundamental)}</p>
            </div>`
            )
            .join("")}
        </div>
        <div class="preview-box">
          <h4>Habilidades de ${esc(cls.name)}</h4>
          <p class="small"><strong>Habilidade de Esperança (${cls.hopeFeature.name}):</strong> ${esc(cls.hopeFeature.desc)}</p>
          ${cls.classFeatures.map((f) => `<p class="small"><strong>${esc(f.name)}:</strong> ${esc(f.desc)}</p>`).join("")}
        </div>
      `;

      $("wiz-name").addEventListener("input", (e) => (w.name = e.target.value));
      $("wiz-pronouns").addEventListener("input", (e) => (w.pronouns = e.target.value));
      body.querySelectorAll("[data-cls]").forEach((el) => {
        el.addEventListener("click", () => {
          w.classId = el.dataset.cls;
          const nc = getClassById(w.classId);
          w.subclassId = nc.subclasses[0].id;
          w.attrs = { ...nc.suggestedStats };
          w.selectedCards = [];
          renderWizard();
        });
      });
      body.querySelectorAll("[data-sub]").forEach((el) => {
        el.addEventListener("click", () => {
          w.subclassId = el.dataset.sub;
          renderWizard();
        });
      });
    }

    // PASSO 1: Ancestralidade (Simples ou Mista) & Comunidade
    else if (w.step === 1) {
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
            <label class="field-label">${w.mixedAncestry ? "Ancestralidade 1 (Fornece 1ª Habilidade)" : "Escolha a Ancestralidade"}</label>
            <select id="wiz-anc1">
              ${DATA.ancestries.map((a) => `<option value="${a.id}" ${a.id === w.ancestryId ? "selected" : ""}>${esc(a.name)}</option>`).join("")}
            </select>
          </div>
          ${
            w.mixedAncestry
              ? `<div>
                  <label class="field-label">Ancestralidade 2 (Fornece 2ª Habilidade)</label>
                  <select id="wiz-anc2">
                    ${DATA.ancestries.map((a) => `<option value="${a.id}" ${a.id === w.ancestry2Id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}
                  </select>
                </div>`
              : `<div></div>`
          }
        </div>
        <div class="preview-box">
          <h4>${w.mixedAncestry ? `${esc(a1.name)} + ${esc(a2.name)}` : esc(a1.name)}</h4>
          <p class="small"><strong>1ª Habilidade (${esc(a1.f1.name)}):</strong> ${esc(a1.f1.desc)}</p>
          <p class="small"><strong>2ª Habilidade (${esc(a2.f2.name)}):</strong> ${esc(a2.f2.desc)}</p>
        </div>

        <h3 style="margin:20px 0 8px;color:var(--gold-bright)">Comunidade</h3>
        <div class="select-grid">
          ${DATA.communities
            .map(
              (c) => `
            <div class="choice-card ${c.id === w.communityId ? "selected" : ""}" data-comm="${c.id}">
              <h4>${esc(c.name)}</h4>
              <p><strong>${esc(c.feature.name)}:</strong> ${esc(c.feature.desc.slice(0, 95))}...</p>
            </div>`
            )
            .join("")}
        </div>
        <div class="preview-box">
          <h4>Comunidade ${esc(cm.name)} — ${esc(cm.feature.name)}</h4>
          <p class="small">${esc(cm.feature.desc)}</p>
          <p class="small muted">Traços típicos: ${esc(cm.adjectives)}</p>
        </div>
      `;

      $("wiz-mixed").addEventListener("change", (e) => {
        w.mixedAncestry = e.target.checked;
        renderWizard();
      });
      $("wiz-anc1").addEventListener("change", (e) => {
        w.ancestryId = e.target.value;
        renderWizard();
      });
      if ($("wiz-anc2")) {
        $("wiz-anc2").addEventListener("change", (e) => {
          w.ancestry2Id = e.target.value;
          renderWizard();
        });
      }
      body.querySelectorAll("[data-comm]").forEach((el) => {
        el.addEventListener("click", () => {
          w.communityId = el.dataset.comm;
          renderWizard();
        });
      });
    }

    // PASSO 2: Atributos (+2, +1, +1, 0, 0, -1)
    else if (w.step === 2) {
      const vals = Object.values(w.attrs).map(Number).sort((a, b) => b - a);
      const validArray = JSON.stringify(vals) === JSON.stringify([2, 1, 1, 0, 0, -1]);

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div>
            <h3 style="margin:0;color:var(--gold-bright)">Distribua seus Atributos</h3>
            <p class="small muted" style="margin:4px 0 0">Conjunto oficial inicial: <strong>+2, +1, +1, 0, 0, –1</strong> (um em cada atributo).</p>
          </div>
          <button id="wiz-use-suggested" class="btn btn-gold-outline btn-sm">✦ Usar Sugestão de ${esc(cls.name)}</button>
        </div>

        <div class="attr-assign-grid">
          ${DATA.attributes
            .map(
              (a) => `
            <div class="attr-assign-card">
              <strong>${esc(a.label)}</strong>
              <small>${esc(a.verbs)}</small>
              <select data-attr="${a.key}">
                ${[2, 1, 0, -1]
                  .map((v) => `<option value="${v}" ${Number(w.attrs[a.key]) === v ? "selected" : ""}>${fmtMod(v)}</option>`)
                  .join("")}
              </select>
            </div>`
            )
            .join("")}
        </div>

        <div class="preview-box" style="border-color:${validArray ? "rgba(52,211,153,0.5)" : "rgba(244,63,94,0.5)"}">
          <strong>Status da Distribuição:</strong>
          ${
            validArray
              ? `<span style="color:var(--success)"> ✔ Distribuição oficial válida (+2, +1, +1, 0, 0, –1).</span>`
              : `<span style="color:#fda4af"> ⚠ Distribuição atual: [${vals.map(fmtMod).join(", ")}]. O padrão oficial exige exatamente um +2, dois +1, dois 0 e um –1.</span>`
          }
        </div>
      `;

      $("wiz-use-suggested").addEventListener("click", () => {
        w.attrs = { ...cls.suggestedStats };
        renderWizard();
      });
      body.querySelectorAll("select[data-attr]").forEach((sel) => {
        sel.addEventListener("change", () => {
          w.attrs[sel.dataset.attr] = Number(sel.value);
          renderWizard();
        });
      });
    }

    // PASSO 3: Equipamento Inicial (1º Patamar)
    else if (w.step === 3) {
      const t1Primary = DATA.weaponsPrimary.filter((x) => x.tier === 1);
      const t1Secondary = DATA.weaponsSecondary.filter((x) => x.tier === 1);
      const t1Armors = DATA.armors.filter((x) => x.tier === 1);
      const selWp = getWeaponPrimary(w.primaryWeaponId);
      const twoHanded = selWp && selWp.burden === "Duas mãos" && cls.id !== "guerreiro";

      body.innerHTML = `
        <h3 style="margin:0 0 10px;color:var(--gold-bright)">Equipamento Inicial (1º Patamar)</h3>
        <div class="form-grid-2">
          <div>
            <label class="field-label">Arma Principal (1º Patamar)</label>
            <select id="wiz-wp">
              <optgroup label="Armas Físicas">
                ${t1Primary.filter((x) => x.category === "Física").map((x) => `<option value="${x.id}" ${x.id === w.primaryWeaponId ? "selected" : ""}>${esc(x.name)} (${x.attr}, ${x.damage} ${x.dmgType}, ${x.burden})</option>`).join("")}
              </optgroup>
              <optgroup label="Armas Mágicas (Exige Conjuração)">
                ${t1Primary.filter((x) => x.category === "Mágica").map((x) => `<option value="${x.id}" ${x.id === w.primaryWeaponId ? "selected" : ""}>${esc(x.name)} (${x.attr}, ${x.damage} ${x.dmgType}, ${x.burden})</option>`).join("")}
              </optgroup>
            </select>
            ${selWp ? `<p class="small muted" style="margin-top:6px">Alcance: ${esc(selWp.range)} · Habilidade: ${esc(selWp.feature)}</p>` : ""}
          </div>

          <div>
            <label class="field-label">Arma Secundária / Escudo ${twoHanded ? "(Desabilitada: arma de 2 mãos)" : "(Opcional)"}</label>
            <select id="wiz-ws" ${twoHanded ? "disabled" : ""}>
              <option value="">Nenhuma</option>
              ${t1Secondary.map((x) => `<option value="${x.id}" ${x.id === w.secondaryWeaponId && !twoHanded ? "selected" : ""}>${esc(x.name)} (${x.damage} ${x.dmgType}) — ${esc(x.feature)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="form-grid-2" style="margin-top:14px">
          <div>
            <label class="field-label">Armadura Inicial (1º Patamar)</label>
            <select id="wiz-armor">
              ${t1Armors.map((a) => `<option value="${a.id}" ${a.id === w.armorId ? "selected" : ""}>${esc(a.name)} — Limiares ${a.major}/${a.severe} · PA ${a.score} (${esc(a.feature)})</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label">Poção Inicial</label>
            <select id="wiz-potion">
              <option value="Poção de Vida Menor (recupere 1d4 PV)" ${w.startingPotion.includes("Vida") ? "selected" : ""}>Poção de Vida Menor (recupere 1d4 PV)</option>
              <option value="Poção de Fadiga Menor (recupere 1d4 PF)" ${w.startingPotion.includes("Fadiga") ? "selected" : ""}>Poção de Fadiga Menor (recupere 1d4 PF)</option>
            </select>
          </div>
        </div>

        <div class="preview-box">
          <h4>Itens Inclusos Automaticamente</h4>
          <p class="small">• Tocha, 15m de corda, suprimentos básicos e <strong>1 punhado de ouro</strong>.</p>
          <p class="small">• Item de Classe (${esc(cls.name)}): <em>${esc(cls.classItems)}</em>.</p>
        </div>
      `;

      $("wiz-wp").addEventListener("change", (e) => {
        w.primaryWeaponId = e.target.value;
        const nw = getWeaponPrimary(w.primaryWeaponId);
        if (nw && nw.burden === "Duas mãos" && cls.id !== "guerreiro") w.secondaryWeaponId = "";
        renderWizard();
      });
      $("wiz-ws").addEventListener("change", (e) => (w.secondaryWeaponId = e.target.value));
      $("wiz-armor").addEventListener("change", (e) => (w.armorId = e.target.value));
      $("wiz-potion").addEventListener("change", (e) => (w.startingPotion = e.target.value));
    }

    // PASSO 4: Experiências
    else if (w.step === 4) {
      const isClank = w.ancestryId === "clank";
      body.innerHTML = `
        <h3 style="margin:0 0 6px;color:var(--gold-bright)">Crie suas 2 Experiências Iniciais</h3>
        <p class="small muted">Experiências são frases curtas que representam seu passado, talentos ou ofícios. Cada uma começa com <strong>+2</strong> (gaste 1 Esperança para somar a um teste). ${isClank ? "Como <strong>Clank</strong> (Projeto Intencional), sua 1ª Experiência recebe +1 adicional (+3)!" : ""}</p>
        <div class="form-grid-2" style="margin-top:14px">
          <div>
            <label class="field-label">Experiência 1 (${isClank ? "+3 por Clank" : "+2"}) *</label>
            <input type="text" id="wiz-exp1" value="${esc(w.exp1Name)}" placeholder="Ex: Guarda Real, Ladrão de Telhados, Herborista...">
          </div>
          <div>
            <label class="field-label">Experiência 2 (+2) *</label>
            <input type="text" id="wiz-exp2" value="${esc(w.exp2Name)}" placeholder="Ex: Negociador Astuto, Sobrevivente, Olho de Águia...">
          </div>
        </div>
        <div class="preview-box">
          <h4>Perguntas de Origem Sugeridas (${esc(cls.name)})</h4>
          ${cls.backgroundQuestions.map((q) => `<p class="small">• ${esc(q)}</p>`).join("")}
        </div>
      `;
      $("wiz-exp1").addEventListener("input", (e) => (w.exp1Name = e.target.value));
      $("wiz-exp2").addEventListener("input", (e) => (w.exp2Name = e.target.value));
    }

    // PASSO 5: Cartas de Domínio de 1º Nível
    else if (w.step === 5) {
      const maxCards = w.subclassId === "discipulo_conhecimento" ? 3 : 2;
      const available = DATA.domainCards.filter(
        (c) => c.level === 1 && cls.domains.includes(c.domain)
      );

      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
          <div>
            <h3 style="margin:0;color:var(--gold-bright)">Escolha ${maxCards} Cartas de Domínio (1º Nível)</h3>
            <p class="small muted" style="margin:4px 0 0">Domínios de ${esc(cls.name)}: <strong>${cls.domains.join(" e ")}</strong> ${maxCards === 3 ? "(+1 carta extra por Discípulo do Conhecimento!)" : ""}</p>
          </div>
          <span class="badge ${w.selectedCards.length === maxCards ? "badge-hope" : "badge-gold"}">${w.selectedCards.length} / ${maxCards} selecionadas</span>
        </div>
        <div class="cards-grid">
          ${available
            .map((card) => {
              const dom = DATA.domains[card.domain];
              const isSel = w.selectedCards.includes(card.id);
              return `
              <div class="domain-card choice-card ${isSel ? "selected" : ""}" style="--dom-color:${dom.color}" data-card="${card.id}">
                <div>
                  <div class="domain-card-head">
                    <h4>${esc(card.name)}</h4>
                    <span class="badge badge-domain" style="background:${dom.color}">${dom.icon} ${card.domain}</span>
                  </div>
                  <div class="domain-card-sub">${esc(card.type)} · Nv. ${card.level} · Troca: ${card.recall} PF</div>
                  <p class="domain-card-desc">${esc(card.desc)}</p>
                </div>
                <div class="domain-card-foot">
                  <span class="small" style="color:${isSel ? "var(--gold-bright)" : "var(--text-muted)"}">${isSel ? "✔ Selecionada" : "Clique para escolher"}</span>
                </div>
              </div>`;
            })
            .join("")}
        </div>
      `;

      body.querySelectorAll("[data-card]").forEach((el) => {
        el.addEventListener("click", () => {
          const cid = el.dataset.card;
          const idx = w.selectedCards.indexOf(cid);
          if (idx >= 0) w.selectedCards.splice(idx, 1);
          else if (w.selectedCards.length < maxCards) w.selectedCards.push(cid);
          else toast(`Você já selecionou ${maxCards} cartas. Desmarque uma para trocar.`);
          renderWizard();
        });
      });
    }

    // PASSO 6: Revisão Final
    else if (w.step === 6) {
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
            <div class="kpi-box"><label>Armadura / Limiares</label><strong>${st.maxArmor} PA (${st.majorThreshold}/${st.severeThreshold})</strong></div>
          </div>
          <p class="small"><strong>Atributos:</strong> ${DATA.attributes.map((a) => `${a.short} ${fmtMod(previewChar.attrs[a.key])}`).join(" · ")}</p>
          <p class="small"><strong>Equipamento:</strong> ${esc(st.wp ? st.wp.name : "Nenhum")}${st.ws ? " + " + esc(st.ws.name) : ""} | ${esc(st.armor.name)}</p>
          <p class="small"><strong>Experiências:</strong> ${previewChar.experiences.map((e) => `${esc(e.name)} (${fmtMod(e.value)})`).join(" · ")}</p>
          <p class="small"><strong>Cartas de Domínio:</strong> ${previewChar.cardsHand.map((id) => esc(getCardById(id)?.name || "")).join(", ") || "Nenhuma selecionada"}</p>
        </div>
      `;
    }
  }

  function buildCharacterFromWizard() {
    const w = state.wizard;
    const cls = getClassById(w.classId);
    const isClank = w.ancestryId === "clank";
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
      inventory: [
        "Tocha, 15m de corda, suprimentos básicos",
        w.startingPotion,
        cls.classItems
      ].join("\n")
    });
  }

  function nextWizardStep() {
    const w = state.wizard;
    if (w.step === 0 && !w.name.trim()) {
      $("wizard-validation-msg").textContent = "Informe o nome do personagem para continuar.";
      return;
    }
    if (w.step === 4 && (!w.exp1Name.trim() || !w.exp2Name.trim())) {
      $("wizard-validation-msg").textContent = "Preencha as 2 Experiências iniciais.";
      return;
    }
    if (w.step === WIZARD_STEPS.length - 1) {
      const charObj = buildCharacterFromWizard();
      saveCharacter(charObj);
      state.activeId = charObj.id;
      state.activeTab = "combate";
      state.wizard = null;
      toast(`Ficha "${charObj.name}" criada com sucesso!`);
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
    if (!char) {
      showView("library");
      return;
    }
    const st = computeStats(char);
    const heritage = char.mixedAncestry ? `${st.anc1.name} / ${st.anc2.name}` : st.anc1.name;

    const dom1 = DATA.domains[st.cls.domains[0]];
    const dom2 = DATA.domains[st.cls.domains[1]];
    const crestLetter = (char.name || "?").trim().charAt(0).toUpperCase() || "✦";
    // Header da Ficha
    $("sheet-header").innerHTML = `
      <div class="sheet-header-top" style="--sheet-dom-1:${dom1.color};--sheet-dom-2:${dom2.color}">
        <div class="sheet-identity-row">
          <div class="sheet-crest" aria-hidden="true">${esc(crestLetter)}</div>
          <div class="sheet-identity">
            <h1>${esc(char.name)}</h1>
          <div class="sheet-identity-meta">
            <span class="badge badge-gold">Nível ${st.level} · ${st.tier}º Patamar</span>
            <span class="badge">${esc(st.cls.name)} — ${esc(st.sub.name)}</span>
            <span class="badge">${esc(heritage)} · ${esc(st.comm.name)}</span>
            ${st.sub.spellcast ? `<span class="badge badge-hope">Conjuração: ${esc(st.sub.spellcast)} (${fmtMod(char.attrs[attrKeyFromLabel(st.sub.spellcast)])})</span>` : ""}
            ${char.pronouns ? `<span class="small muted">(${esc(char.pronouns)})</span>` : ""}
          </div>
          </div>
        </div>
        <div class="sheet-header-actions">
          <button id="btn-sheet-damage" class="btn btn-danger btn-sm">⚔ Sofrer Dano</button>
          <button id="btn-sheet-rest" class="btn btn-hope btn-sm">🏕 Repouso</button>
          <button id="btn-sheet-levelup" class="btn btn-gold-outline btn-sm" ${st.level >= 10 ? "disabled" : ""}>⬆ Subir Nível</button>
          <button id="btn-sheet-death" class="btn btn-ghost btn-sm">💀 Morte</button>
          <button id="btn-sheet-print" class="btn btn-ghost btn-sm" title="Imprimir ou salvar PDF">🖨</button>
        </div>
      </div>
    `;

    $("btn-sheet-damage").addEventListener("click", openDamageModal);
    $("btn-sheet-rest").addEventListener("click", openRestModal);
    $("btn-sheet-levelup").addEventListener("click", openLevelUpModal);
    $("btn-sheet-death").addEventListener("click", openDeathModal);
    $("btn-sheet-print").addEventListener("click", () => window.print());

    // Tabs da Ficha
    const tabs = [
      { id: "combate", label: "⚔ Combate & Atributos" },
      { id: "cartas", label: `✦ Cartas (${(char.cardsHand || []).length}/5)` },
      { id: "habilidades", label: "📜 Habilidades" },
      { id: "equipamento", label: "🛡 Equipamento & Ouro" },
      { id: "notas", label: "📖 História & Notas" }
    ];
    if (char.classId === "druida") tabs.push({ id: "fera", label: "🐾 Forma de Fera" });
    if (char.classId === "patrulheiro" && char.subclassId === "treinador") tabs.push({ id: "companheiro", label: "🐺 Companheiro" });

    $("sheet-tabs").innerHTML = tabs
      .map((t) => `<button class="sheet-tab ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`)
      .join("");
    $("sheet-tabs").querySelectorAll(".sheet-tab").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeTab = b.dataset.tab;
        renderSheet();
      });
    });

    const content = $("sheet-content");
    if (state.activeTab === "combate") renderTabCombate(content, char, st);
    else if (state.activeTab === "cartas") renderTabCartas(content, char, st);
    else if (state.activeTab === "habilidades") renderTabHabilidades(content, char, st);
    else if (state.activeTab === "equipamento") renderTabEquipamento(content, char, st);
    else if (state.activeTab === "notas") renderTabNotas(content, char, st);
    else if (state.activeTab === "fera") renderTabFera(content, char, st);
    else if (state.activeTab === "companheiro") renderTabCompanheiro(content, char, st);
  }

  function attrKeyFromLabel(label) {
    const found = DATA.attributes.find((a) => a.label.toLowerCase() === String(label || "").toLowerCase());
    return found ? found.key : "agilidade";
  }

  // --- ABA 1: COMBATE & ATRIBUTOS ---
  function renderTabCombate(container, char, st) {
    const buildPips = (total, filled, clsName, dataType, scars = 0) => {
      let html = "";
      for (let i = 0; i < total; i++) {
        const isScarred = dataType === "hope" && i >= total - scars;
        const isFilled = !isScarred && i < filled;
        html += `<button class="pip ${isScarred ? "scarred" : isFilled ? clsName : ""}" data-pip="${dataType}" data-idx="${i}" title="${isScarred ? "Cicatriz (Espaço bloqueado)" : "Clique para marcar/desmarcar"}">${isScarred ? "✕" : isFilled ? "●" : ""}</button>`;
      }
      return html;
    };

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
              ${DATA.attributes
                .map(
                  (a) => `
                <button class="attr-box" data-roll-attr="${a.key}" title="Rolar Dados de Dualidade com ${a.label}">
                  <div class="attr-name">${esc(a.label)}</div>
                  <div class="attr-val">${fmtMod(char.attrs[a.key])}</div>
                  <div class="attr-verbs">${esc(a.verbs)}</div>
                </button>`
                )
                .join("")}
            </div>
          </div>

          <!-- Armas Equipadas com Rolador de Dano -->
          <div class="panel">
            <div class="panel-title">
              <span>Armas Ativas</span>
              <button class="btn btn-ghost btn-xs" id="btn-goto-equip">Trocar</button>
            </div>
            ${renderEquippedWeaponRow(st.wp, "Principal", char, st)}
            ${st.ws ? renderEquippedWeaponRow(st.ws, "Secundária", char, st) : ""}
          </div>

          <!-- Experiências -->
          <div class="panel">
            <div class="panel-title">
              <span>Experiências (1 Esperança para somar)</span>
              <button class="btn btn-ghost btn-xs" id="btn-add-exp">+ Nova</button>
            </div>
            ${(char.experiences || [])
              .map(
                (ex, i) => `
              <div class="exp-item">
                <span><strong>${esc(ex.name)}</strong></span>
                <div style="display:flex;align-items:center;gap:6px">
                  <span class="badge badge-gold">${fmtMod(ex.value)}</span>
                  <button class="btn btn-ghost btn-xs" data-edit-exp="${i}" title="Editar">✎</button>
                  <button class="btn btn-danger btn-xs" data-del-exp="${i}" title="Remover">✕</button>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div>
          <!-- Defesa, Limiares & Trackers -->
          <div class="panel">
            <div class="panel-title">
              <span>Saúde, Armadura & Esperança</span>
              <span class="small muted">${esc(st.armor.name)}</span>
            </div>

            <div class="combat-kpis">
              <div class="kpi-box"><label>Evasão</label><strong>${st.evasion}</strong></div>
              <div class="kpi-box"><label>Armadura</label><strong>${st.maxArmor - (char.armorMarked || 0)}/${st.maxArmor}</strong></div>
              <div class="kpi-box"><label>Proficiência</label><strong>${char.proficiency || 1}</strong></div>
            </div>

            <div class="thresholds-bar">
              <div class="th-zone"><small>Dano Menor</small><strong>Marque 1 PV</strong></div>
              <div class="th-num" title="Limiar Maior">${st.majorThreshold}</div>
              <div class="th-zone"><small>Dano Maior</small><strong>Marque 2 PV</strong></div>
              <div class="th-num" title="Limiar Grave">${st.severeThreshold}</div>
              <div class="th-zone"><small>Dano Grave</small><strong>Marque 3 PV</strong></div>
            </div>

            <div class="tracker-row">
              <div class="tracker-head">
                <strong>Pontos de Vida Marcados (Dano)</strong>
                <span>${char.hpMarked || 0} / ${st.maxHp}</span>
              </div>
              <div class="tracker-pips">${buildPips(st.maxHp, char.hpMarked || 0, "filled-hp", "hp")}</div>
            </div>

            <div class="tracker-row">
              <div class="tracker-head">
                <strong>Pontos de Fadiga (PF)</strong>
                <span>${char.stressMarked || 0} / ${st.maxStress}</span>
              </div>
              <div class="tracker-pips">${buildPips(st.maxStress, char.stressMarked || 0, "filled-stress", "stress")}</div>
            </div>

            <div class="tracker-row">
              <div class="tracker-head">
                <strong>Pontos de Armadura Usados (PA)</strong>
                <span>${char.armorMarked || 0} / ${st.maxArmor}</span>
              </div>
              <div class="tracker-pips">${st.maxArmor > 0 ? buildPips(st.maxArmor, char.armorMarked || 0, "filled-armor", "armor") : `<span class="small muted">Sem armadura equipada</span>`}</div>
            </div>

            <div class="tracker-row">
              <div class="tracker-head">
                <strong>Esperança ${char.scars ? `(${char.scars} Cicatriz${char.scars > 1 ? "es" : ""})` : ""}</strong>
                <span>${char.hope ?? 2} / ${st.maxHope}</span>
              </div>
              <div class="tracker-pips">${buildPips(6, char.hope ?? 2, "filled-hope", "hope", char.scars || 0)}</div>
            </div>
          </div>

          <!-- Habilidade de Esperança & Recursos de Classe -->
          <div class="panel">
            <div class="panel-title">
              <span>Habilidade de Esperança</span>
              <button class="btn btn-hope btn-xs" id="btn-spend-hope-feat" ${(char.hope ?? 0) < 3 ? "disabled" : ""}>Gastar 3 Esperança</button>
            </div>
            <p class="small" style="margin:0"><strong>${esc(st.cls.hopeFeature.name)}:</strong> ${esc(st.cls.hopeFeature.desc)}</p>
            ${classResourceHtml}
          </div>
        </div>
      </div>
    `;

    // Bindings de Atributos -> Rolador de Dualidade
    container.querySelectorAll("[data-roll-attr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.diceSelectedAttr = btn.dataset.rollAttr;
        openDiceDrawer();
      });
    });

    // Bindings de Armas -> Rolador de Ataque e Dano
    container.querySelectorAll("[data-atk-attr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        let attr = btn.dataset.atkAttr;
        if (attr === "Conjuração") attr = st.sub.spellcast || "Conhecimento";
        state.diceSelectedAttr = attrKeyFromLabel(attr);
        openDiceDrawer();
      });
    });
    container.querySelectorAll("[data-dmg-expr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rollWeaponDamage(btn.dataset.dmgName, btn.dataset.dmgExpr, btn.dataset.dmgType, char, st);
      });
    });

    // Bindings de Pips
    container.querySelectorAll("[data-pip]").forEach((pip) => {
      pip.addEventListener("click", () => {
        const type = pip.dataset.pip;
        const idx = Number(pip.dataset.idx);
        if (type === "hp") {
          char.hpMarked = idx + 1 === char.hpMarked ? idx : idx + 1;
          if (char.hpMarked >= st.maxHp) toast("⚠ Todos os PV marcados! Considere um Movimento de Morte.");
        } else if (type === "stress") {
          char.stressMarked = idx + 1 === char.stressMarked ? idx : idx + 1;
          if (char.stressMarked >= st.maxStress) toast("⚠ PF esgotados! Você está Vulnerável.");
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

    $("btn-goto-equip").addEventListener("click", () => {
      state.activeTab = "equipamento";
      renderSheet();
    });

    $("btn-add-exp").addEventListener("click", () => openExperienceModal(char, -1));
    container.querySelectorAll("[data-edit-exp]").forEach((b) =>
      b.addEventListener("click", () => openExperienceModal(char, Number(b.dataset.editExp)))
    );
    container.querySelectorAll("[data-del-exp]").forEach((b) =>
      b.addEventListener("click", () => {
        char.experiences.splice(Number(b.dataset.delExp), 1);
        saveCharacter(char, true);
        renderSheet();
      })
    );

    bindClassResourceEvents(container, char, st);
  }

  function renderEquippedWeaponRow(w, slotLabel, char, st) {
    if (!w) {
      return `<div class="weapon-card"><span class="small muted">Nenhuma arma ${slotLabel.toLowerCase()} equipada.</span></div>`;
    }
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
        ${w.feature && w.feature !== "—" ? `<div class="small" style="margin-top:6px;color:#dce1f4">${esc(w.feature)}</div>` : ""}
      </div>
    `;
  }

  function buildClassResourceWidget(char, st) {
    let html = "";
    if (char.classId === "serafim") {
      const dice = char.prayerDice || [];
      html += `
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong class="small" style="color:var(--gold-bright)">Dados de Oração (d4)</strong>
            <button class="btn btn-ghost btn-xs" id="btn-roll-prayer">Rolar Início de Sessão</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${dice.length ? dice.map((v, i) => `<button class="badge badge-gold" data-use-prayer="${i}" title="Clique para gastar">d4: ${v} ✕</button>`).join("") : `<span class="small muted">Nenhum dado ativo.</span>`}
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
          <strong class="small" style="color:var(--hope)">Marcadores de Maré (Conhecer a Maré)</strong>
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
    const prBtn = $("btn-roll-prayer");
    if (prBtn) {
      prBtn.addEventListener("click", () => {
        const count = Math.max(1, Number(char.attrs[attrKeyFromLabel(st.sub.spellcast)] || 1));
        char.prayerDice = Array.from({ length: count }, () => rollDie(4));
        saveCharacter(char, true);
        toast(`Dados de Oração rolados: [${char.prayerDice.join(", ")}]`);
        renderSheet();
      });
    }
    container.querySelectorAll("[data-use-prayer]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.usePrayer);
        const val = char.prayerDice.splice(i, 1)[0];
        saveCharacter(char, true);
        toast(`Dado de Oração (${val}) gasto!`);
        renderSheet();
      });
    });
    if ($("btn-slayer-dec")) {
      $("btn-slayer-dec").addEventListener("click", () => {
        char.slayerDice = Math.max(0, (char.slayerDice || 0) - 1);
        saveCharacter(char, true);
        renderSheet();
      });
      $("btn-slayer-inc").addEventListener("click", () => {
        char.slayerDice = Math.min(char.proficiency || 1, (char.slayerDice || 0) + 1);
        saveCharacter(char, true);
        renderSheet();
      });
    }
    if ($("btn-tide-dec")) {
      $("btn-tide-dec").addEventListener("click", () => {
        char.tideTokens = Math.max(0, (char.tideTokens || 0) - 1);
        saveCharacter(char, true);
        renderSheet();
      });
      $("btn-tide-inc").addEventListener("click", () => {
        char.tideTokens = Math.min(st.level, (char.tideTokens || 0) + 1);
        saveCharacter(char, true);
        renderSheet();
      });
    }
  }

  // --- ABA 2: CARTAS DE DOMÍNIO ---
  function renderTabCartas(container, char, st) {
    const hand = (char.cardsHand || []).map(getCardById).filter(Boolean);
    const vault = (char.cardsVault || []).map(getCardById).filter(Boolean);

    const renderCardBox = (card, location) => {
      const dom = DATA.domains[card.domain];
      const actionBtn =
        location === "hand"
          ? `<button class="btn btn-ghost btn-xs" data-card-move="toVault" data-cid="${card.id}">Enviar à Reserva</button>`
          : `<button class="btn btn-gold-outline btn-xs" data-card-move="toHand" data-cid="${card.id}">Trazer à Mão (${card.recall} PF)</button>`;
      return `
        <div class="domain-card" style="--dom-color:${dom.color}">
          <div>
            <div class="domain-card-head">
              <h4>${esc(card.name)}</h4>
              <span class="badge badge-domain" style="background:${dom.color}">${dom.icon} ${card.domain}</span>
            </div>
            <div class="domain-card-sub">${esc(card.type)} · Nv. ${card.level} · Custo de troca: <strong>${card.recall} PF</strong></div>
            <p class="domain-card-desc">${esc(card.desc)}</p>
          </div>
          <div class="domain-card-foot">
            ${actionBtn}
            <button class="btn btn-danger btn-xs" data-card-remove="${card.id}" data-loc="${location}" title="Remover carta">✕</button>
          </div>
        </div>`;
    };

    container.innerHTML = `
      <div class="panel">
        <div class="panel-title">
          <span>Mão Ativa (${hand.length} / 5 cartas)</span>
          <button class="btn btn-primary btn-sm" id="btn-open-grimoire">+ Adicionar Carta do Grimório</button>
        </div>
        ${hand.length ? `<div class="cards-grid">${hand.map((c) => renderCardBox(c, "hand")).join("")}</div>` : `<p class="muted">Nenhuma carta na mão ativa. Clique em "+ Adicionar Carta do Grimório".</p>`}
      </div>

      <div class="panel">
        <div class="panel-title">
          <span>Reserva (${vault.length} cartas)</span>
          <span class="small muted">Trazer uma carta da reserva em cena custa seu Custo de Troca em PF.</span>
        </div>
        ${vault.length ? `<div class="cards-grid">${vault.map((c) => renderCardBox(c, "vault")).join("")}</div>` : `<p class="muted">Sua reserva está vazia.</p>`}
      </div>
    `;

    $("btn-open-grimoire").addEventListener("click", () => openGrimoireModal(char, st));

    container.querySelectorAll("[data-card-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.cid;
        const dir = btn.dataset.cardMove;
        const card = getCardById(cid);
        if (dir === "toVault") {
          char.cardsHand = char.cardsHand.filter((x) => x !== cid);
          if (!char.cardsVault.includes(cid)) char.cardsVault.push(cid);
          toast(`"${card.name}" movida para a Reserva.`);
        } else {
          if (char.cardsHand.length >= 5) {
            toast("Sua mão já tem 5 cartas! Envie uma à Reserva primeiro.");
            return;
          }
          char.cardsVault = char.cardsVault.filter((x) => x !== cid);
          char.cardsHand.push(cid);
          if (card.recall > 0) {
            char.stressMarked = Math.min(st.maxStress, (char.stressMarked || 0) + card.recall);
            toast(`"${card.name}" trazida à mão (+${card.recall} PF marcados).`);
          } else {
            toast(`"${card.name}" trazida à mão (0 PF).`);
          }
        }
        saveCharacter(char, true);
        renderSheet();
      });
    });

    container.querySelectorAll("[data-card-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.cardRemove;
        char.cardsHand = char.cardsHand.filter((x) => x !== cid);
        char.cardsVault = char.cardsVault.filter((x) => x !== cid);
        saveCharacter(char, true);
        renderSheet();
      });
    });
  }

  // --- ABA 3: HABILIDADES ---
  function renderTabHabilidades(container, char, st) {
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Habilidades de Classe — ${esc(st.cls.name)}</span></div>
        <div class="feature-block">
          <h4>✦ Habilidade de Esperança: ${esc(st.cls.hopeFeature.name)} (3 Esperança)</h4>
          <p>${esc(st.cls.hopeFeature.desc)}</p>
        </div>
        ${st.cls.classFeatures
          .map(
            (f) => `
          <div class="feature-block">
            <h4>${esc(f.name)}</h4>
            <p>${esc(f.desc)}</p>
          </div>`
          )
          .join("")}
      </div>

      <div class="panel">
        <div class="panel-title">
          <span>Subclasse — ${esc(st.sub.name)}</span>
          <span class="badge badge-gold">${char.subclassTier === "maestria" ? "Maestria" : char.subclassTier === "especializacao" ? "Especialização" : "Fundamental"}</span>
        </div>
        <div class="feature-block">
          <h4>Fundamental</h4>
          <p>${esc(st.sub.fundamental)}</p>
        </div>
        <div class="feature-block" style="opacity:${char.subclassTier === "fundamental" ? "0.5" : "1"}">
          <h4>Especialização ${char.subclassTier === "fundamental" ? "(Desbloqueia no 3º Patamar)" : "✔"}</h4>
          <p>${esc(st.sub.especializacao)}</p>
        </div>
        <div class="feature-block" style="opacity:${char.subclassTier === "maestria" ? "1" : "0.5"}">
          <h4>Maestria ${char.subclassTier === "maestria" ? "✔" : "(Desbloqueia no 4º Patamar)"}</h4>
          <p>${esc(st.sub.maestria)}</p>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Herança — ${char.mixedAncestry ? `${esc(st.anc1.name)} / ${esc(st.anc2.name)}` : esc(st.anc1.name)} & ${esc(st.comm.name)}</span></div>
        <div class="feature-block">
          <h4>Ancestralidade (1ª): ${esc(st.ancF1.name)}</h4>
          <p>${esc(st.ancF1.desc)}</p>
        </div>
        <div class="feature-block">
          <h4>Ancestralidade (2ª): ${esc(st.ancF2.name)}</h4>
          <p>${esc(st.ancF2.desc)}</p>
        </div>
        <div class="feature-block">
          <h4>Comunidade (${esc(st.comm.name)}): ${esc(st.comm.feature.name)}</h4>
          <p>${esc(st.comm.feature.desc)}</p>
        </div>
      </div>
    `;
  }

  // --- ABA 4: EQUIPAMENTO & OURO ---
  function renderTabEquipamento(container, char, st) {
    const g = char.gold || { punhados: 1, bolsas: 0, baus: 0 };
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Armas e Armadura Equipadas</span></div>
        <div class="form-grid-3">
          <div>
            <label class="field-label">Arma Principal</label>
            <select id="eq-wp">
              <option value="">Nenhuma</option>
              ${DATA.weaponsPrimary
                .map((w) => `<option value="${w.id}" ${w.id === char.primaryWeaponId ? "selected" : ""}>[P${w.tier}] ${esc(w.name)} (${w.damage} ${w.dmgType})</option>`)
                .join("")}
            </select>
          </div>
          <div>
            <label class="field-label">Arma Secundária / Escudo</label>
            <select id="eq-ws">
              <option value="">Nenhuma</option>
              ${DATA.weaponsSecondary
                .map((w) => `<option value="${w.id}" ${w.id === char.secondaryWeaponId ? "selected" : ""}>[P${w.tier}] ${esc(w.name)} (${w.damage} ${w.dmgType})</option>`)
                .join("")}
            </select>
          </div>
          <div>
            <label class="field-label">Armadura Ativa</label>
            <select id="eq-armor">
              ${DATA.armors
                .map((a) => `<option value="${a.id}" ${a.id === char.armorId ? "selected" : ""}>[P${a.tier}] ${esc(a.name)} (${a.major}/${a.severe} · ${a.score} PA)</option>`)
                .join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <span>Ouro</span>
          <span class="small muted">10 Punhados = 1 Bolsa · 10 Bolsas = 1 Baú</span>
        </div>
        <div class="gold-grid">
          ${[
            ["punhados", "Punhados"],
            ["bolsas", "Bolsas"],
            ["baus", "Baús"]
          ]
            .map(
              ([k, lbl]) => `
            <div class="gold-box">
              <small>${lbl}</small>
              <div class="stepper-ctrl">
                <button class="btn btn-ghost btn-xs" data-gold="${k}" data-delta="-1">–</button>
                <strong>${g[k] || 0}</strong>
                <button class="btn btn-ghost btn-xs" data-gold="${k}" data-delta="1">+</button>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Inventário & Consumíveis</span></div>
        <textarea id="eq-inv" rows="6" placeholder="Anote poções, itens de missão, tesouros e suprimentos...">${esc(char.inventory || "")}</textarea>
      </div>
    `;

    $("eq-wp").addEventListener("change", (e) => {
      char.primaryWeaponId = e.target.value;
      saveCharacter(char, true);
      renderSheet();
    });
    $("eq-ws").addEventListener("change", (e) => {
      char.secondaryWeaponId = e.target.value;
      saveCharacter(char, true);
      renderSheet();
    });
    $("eq-armor").addEventListener("change", (e) => {
      char.armorId = e.target.value;
      char.armorMarked = 0;
      saveCharacter(char, true);
      renderSheet();
    });
    container.querySelectorAll("[data-gold]").forEach((b) => {
      b.addEventListener("click", () => {
        const k = b.dataset.gold;
        const d = Number(b.dataset.delta);
        char.gold = char.gold || { punhados: 0, bolsas: 0, baus: 0 };
        char.gold[k] = Math.max(0, (char.gold[k] || 0) + d);
        saveCharacter(char, true);
        renderSheet();
      });
    });
    $("eq-inv").addEventListener("input", (e) => {
      char.inventory = e.target.value;
      saveCharacter(char, true);
    });
  }

  // --- ABA 5: HISTÓRIA & NOTAS (+ EDIÇÃO DE IDENTIDADE) ---
  function renderTabNotas(container, char, st) {
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Identidade & Ajustes Rápidos</span></div>
        <div class="form-grid-3">
          <div>
            <label class="field-label">Nome</label>
            <input type="text" id="note-name" value="${esc(char.name)}">
          </div>
          <div>
            <label class="field-label">Pronomes</label>
            <input type="text" id="note-pronouns" value="${esc(char.pronouns || "")}">
          </div>
          <div>
            <label class="field-label">Cicatrizes (0–6)</label>
            <input type="number" id="note-scars" min="0" max="6" value="${char.scars || 0}">
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Origem & Perguntas da Classe</span></div>
        <p class="small muted">${st.cls.backgroundQuestions.map((q) => `• ${esc(q)}`).join("<br>")}</p>
        <textarea id="note-bg" rows="4" placeholder="Escreva a história do seu personagem...">${esc(char.background || "")}</textarea>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Vínculos com o Grupo</span></div>
        <p class="small muted">${st.cls.connections.map((q) => `• ${esc(q)}`).join("<br>")}</p>
        <textarea id="note-conn" rows="4" placeholder="Anote os vínculos com os outros aventureiros...">${esc(char.connections || "")}</textarea>
      </div>

      <div class="panel">
        <div class="panel-title"><span>Anotações de Campanha</span></div>
        <textarea id="note-misc" rows="5" placeholder="NPCs, pistas, locais, objetivos...">${esc(char.notes || "")}</textarea>
      </div>
    `;

    $("note-name").addEventListener("change", (e) => {
      char.name = e.target.value.trim() || "Sem Nome";
      saveCharacter(char, true);
      renderSheet();
    });
    $("note-pronouns").addEventListener("change", (e) => {
      char.pronouns = e.target.value.trim();
      saveCharacter(char, true);
      renderSheet();
    });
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

  // --- ABA CONDICIONAL: FORMA DE FERA (DRUIDA) ---
  function renderTabFera(container, char, st) {
    const forms = DATA.beastforms.filter((f) => f.tier <= st.tier);
    container.innerHTML = `
      <div class="panel">
        <div class="panel-title">
          <span>Formas de Fera Disponíveis (até ${st.tier}º Patamar)</span>
          ${char.activeBeastform ? `<button class="btn btn-danger btn-xs" id="btn-revert-form">Reverter Forma</button>` : `<span class="small muted">Marque 1 PF para se transformar</span>`}
        </div>
        <div class="select-grid">
          ${forms
            .map(
              (f) => `
            <div class="choice-card ${char.activeBeastform === f.name ? "selected" : ""}" data-bf="${esc(f.name)}">
              <h4>${esc(f.name)} <span class="badge badge-gold">P${f.tier}</span></h4>
              <p><strong>${esc(f.attr)}</strong> · Evasão ${esc(f.evasion)}</p>
              <p>${esc(f.attack)}</p>
              <p class="muted" style="margin-top:4px">${esc(f.notes)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;

    if ($("btn-revert-form")) {
      $("btn-revert-form").addEventListener("click", () => {
        char.activeBeastform = "";
        saveCharacter(char, true);
        toast("Você retornou à sua forma normal.");
        renderSheet();
      });
    }
    container.querySelectorAll("[data-bf]").forEach((el) => {
      el.addEventListener("click", () => {
        char.activeBeastform = el.dataset.bf;
        char.stressMarked = Math.min(st.maxStress, (char.stressMarked || 0) + 1);
        saveCharacter(char, true);
        toast(`Transformado em ${el.dataset.bf} (+1 PF)!`);
        renderSheet();
      });
    });
  }

  // --- ABA CONDICIONAL: COMPANHEIRO ANIMAL (PATRULHEIRO TREINADOR) ---
  function renderTabCompanheiro(container, char) {
    const cp = char.companion || { name: "Companheiro", species: "Lobo", evasion: 10, stressMarked: 0, maxStress: 3, damageDie: "d6", range: "Corpo a corpo", exp1: { name: "Rastrear", value: 2 }, exp2: { name: "Intimidar", value: 2 }, notes: "" };
    char.companion = cp;

    container.innerHTML = `
      <div class="panel">
        <div class="panel-title"><span>Companheiro Animal</span></div>
        <div class="form-grid-3">
          <div><label class="field-label">Nome</label><input type="text" id="cp-name" value="${esc(cp.name)}"></div>
          <div><label class="field-label">Espécie / Aparência</label><input type="text" id="cp-species" value="${esc(cp.species)}"></div>
          <div><label class="field-label">Evasão</label><input type="number" id="cp-ev" value="${cp.evasion}"></div>
        </div>
        <div class="form-grid-3" style="margin-top:12px">
          <div>
            <label class="field-label">Dado de Dano</label>
            <select id="cp-die">${["d6", "d8", "d10", "d12"].map((d) => `<option value="${d}" ${cp.damageDie === d ? "selected" : ""}>${d}</option>`).join("")}</select>
          </div>
          <div><label class="field-label">Experiência 1 (+${cp.exp1.value})</label><input type="text" id="cp-e1" value="${esc(cp.exp1.name)}"></div>
          <div><label class="field-label">Experiência 2 (+${cp.exp2.value})</label><input type="text" id="cp-e2" value="${esc(cp.exp2.name)}"></div>
        </div>
        <div style="margin-top:12px">
          <label class="field-label">PF do Companheiro (${cp.stressMarked}/${cp.maxStress})</label>
          <div class="tracker-pips">
            ${Array.from({ length: cp.maxStress }, (_, i) => `<button class="pip ${i < cp.stressMarked ? "filled-stress" : ""}" data-cp-pip="${i}">${i < cp.stressMarked ? "●" : ""}</button>`).join("")}
          </div>
        </div>
        <div style="margin-top:12px">
          <label class="field-label">Anotações & Aprimoramentos do Companheiro</label>
          <textarea id="cp-notes" rows="3">${esc(cp.notes || "")}</textarea>
        </div>
      </div>
    `;

    $("cp-name").addEventListener("input", (e) => { cp.name = e.target.value; saveCharacter(char, true); });
    $("cp-species").addEventListener("input", (e) => { cp.species = e.target.value; saveCharacter(char, true); });
    $("cp-ev").addEventListener("change", (e) => { cp.evasion = Number(e.target.value) || 10; saveCharacter(char, true); });
    $("cp-die").addEventListener("change", (e) => { cp.damageDie = e.target.value; saveCharacter(char, true); });
    $("cp-e1").addEventListener("input", (e) => { cp.exp1.name = e.target.value; saveCharacter(char, true); });
    $("cp-e2").addEventListener("input", (e) => { cp.exp2.name = e.target.value; saveCharacter(char, true); });
    $("cp-notes").addEventListener("input", (e) => { cp.notes = e.target.value; saveCharacter(char, true); });
    container.querySelectorAll("[data-cp-pip]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = Number(b.dataset.cpPip);
        cp.stressMarked = i + 1 === cp.stressMarked ? i : i + 1;
        saveCharacter(char, true);
        renderSheet();
      });
    });
  }

  // =========================================================================
  // ROLADOR DE DADOS DE DUALIDADE (2d12) & DANO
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
    const ctrl = $("dice-controls");
    const exps = char.experiences || [];

    ctrl.innerHTML = `
      <div class="form-grid-2" style="gap:8px;margin-bottom:8px">
        <div>
          <label class="field-label">Atributo</label>
          <select id="dice-attr">
            ${DATA.attributes.map((a) => `<option value="${a.key}" ${a.key === state.diceSelectedAttr ? "selected" : ""}>${esc(a.label)} (${fmtMod(char.attrs[a.key])})</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="field-label">Mod. Extra</label>
          <input type="number" id="dice-extra" value="0">
        </div>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px">
        <select id="dice-adv" aria-label="Vantagem ou Desvantagem">
          <option value="0">Normal</option>
          <option value="1">Vantagem (+1d6)</option>
          <option value="-1">Desvantagem (–1d6)</option>
        </select>
        ${
          exps.length
            ? `<select id="dice-exp" aria-label="Usar Experiência">
                <option value="-1">Sem Experiência</option>
                ${exps.map((e, i) => `<option value="${i}">${esc(e.name)} (${fmtMod(e.value)} · 1 Esp.)</option>`).join("")}
              </select>`
            : ""
        }
      </div>

      <button id="btn-roll-duality" class="btn btn-primary" style="width:100%">✦ Rolar Dados de Dualidade (2d12)</button>
    `;

    $("dice-attr").addEventListener("change", (e) => (state.diceSelectedAttr = e.target.value));
    $("btn-roll-duality").addEventListener("click", executeDualityRoll);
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

    let expBonus = 0;
    let expLabel = "";
    if (expIdx >= 0 && char.experiences[expIdx]) {
      if ((char.hope ?? 0) < 1) {
        toast("Você precisa de pelo menos 1 Esperança para usar uma Experiência!");
        return;
      }
      char.hope -= 1;
      expBonus = Number(char.experiences[expIdx].value || 2);
      expLabel = ` + ${char.experiences[expIdx].name} (${fmtMod(expBonus)})`;
    }

    const hopeDie = rollDie(12);
    const fearDie = rollDie(12);
    const advDie = advMode !== 0 ? rollDie(6) * advMode : 0;
    const total = hopeDie + fearDie + attrVal + extra + expBonus + advDie;

    let outcome = "";
    let bannerCls = "";
    if (hopeDie === fearDie) {
      outcome = "SUCESSO CRÍTICO!";
      bannerCls = "res-crit";
      char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1);
      char.stressMarked = Math.max(0, (char.stressMarked || 0) - 1);
    } else if (hopeDie > fearDie) {
      outcome = "Com Esperança (+1 Esperança)";
      bannerCls = "res-hope";
      char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1);
    } else {
      outcome = "Com Medo (Mestre ganha 1 Medo)";
      bannerCls = "res-fear";
    }

    saveCharacter(char, true);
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
    `;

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
    let notes = [];
    if (char.classId === "guerreiro" && dmgType.includes("fís")) {
      bonus += st.level;
      notes.push(`+${st.level} Guerreiro`);
    }
    const total = rolls.reduce((a, b) => a + b, 0) + bonus;

    openDiceDrawer();
    const banner = $("dice-result-banner");
    banner.className = "dice-result-banner res-crit";
    banner.innerHTML = `
      <div class="small"><strong>Dano: ${esc(name)}</strong> (${prof}d${sides}${flat ? "+" + flat : ""} ${esc(dmgType)})</div>
      <div class="dice-total-big">${total}</div>
      <div class="small">Dados: [${rolls.join(", ")}] ${bonus ? `+ ${bonus}` : ""} ${notes.length ? `(${notes.join(", ")})` : ""}</div>
    `;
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
    log.innerHTML = state.rollLog
      .map((l) => `<div class="log-entry"><span class="muted">${l.time}</span> · ${l.text}</div>`)
      .join("");
  }

  // =========================================================================
  // MODAIS INTERATIVOS (DANO, REPOUSO, SUBIR DE NÍVEL, GRIMÓRIO, MORTE)
  // =========================================================================
  function openModal(title, bodyHtml, footerHtml = "") {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-footer").innerHTML = footerHtml;
    $("modal-backdrop").classList.remove("hidden");
  }

  function closeModal() {
    $("modal-backdrop").classList.add("hidden");
  }
  window.__closeModal = closeModal;

  function openDamageModal() {
    const char = getActiveChar();
    const st = computeStats(char);
    const availArmor = st.maxArmor - (char.armorMarked || 0);

    openModal(
      "Aplicar Dano",
      `
      <p class="small muted">Limiares atuais: <strong>Menor &lt; ${st.majorThreshold}</strong> (1 PV) · <strong>Maior ${st.majorThreshold}–${st.severeThreshold - 1}</strong> (2 PV) · <strong>Grave ≥ ${st.severeThreshold}</strong> (3 PV).</p>
      <div class="form-grid-2">
        <div>
          <label class="field-label">Dano Recebido</label>
          <input type="number" id="dmg-in" min="1" value="${st.majorThreshold}">
        </div>
        <div style="display:flex;align-items:flex-end">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem">
            <input type="checkbox" id="dmg-use-armor" ${availArmor <= 0 ? "disabled" : ""}>
            <span>Marcar 1 PA para reduzir 1 limiar (${availArmor} PA disp.)</span>
          </label>
        </div>
      </div>
      <div id="dmg-preview" class="preview-box"></div>
      `,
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
      toast(`Dano aplicado: +${hpLoss} PV marcados${usePa ? " e 1 PA usado" : ""}.`);
    });
  }

  function openRestModal() {
    const char = getActiveChar();
    const st = computeStats(char);
    const maxMoves = st.ancF2.name === "Transe Celestial" ? 3 : 2;

    openModal(
      "Repouso (Descanso Curto ou Longo)",
      `
      <div style="display:flex;gap:8px;margin-bottom:14px">
        <button class="btn btn-gold-outline btn-sm" id="rest-tab-curto">☀ Descanso Curto</button>
        <button class="btn btn-secondary btn-sm" id="rest-tab-longo">🌙 Descanso Longo</button>
      </div>
      <p class="small muted">Escolha até <strong>${maxMoves} movimentos de repouso</strong>${maxMoves === 3 ? " (+1 pelo Transe Celestial de Elfo)" : ""}:</p>
      <div id="rest-moves-list"></div>
      `,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>
       <button class="btn btn-primary" id="btn-apply-rest">Executar Repouso</button>`
    );

    let mode = "curto";
    const renderMoves = () => {
      const moves = DATA.restMoves[mode];
      $("rest-moves-list").innerHTML = moves
        .map(
          (m, i) => `
        <label class="exp-item" style="cursor:pointer">
          <span><strong>${esc(m.name)}</strong><br><small class="muted">${esc(m.desc)}</small></span>
          <input type="checkbox" class="rest-chk" value="${i}">
        </label>`
        )
        .join("");
    };
    renderMoves();

    $("rest-tab-curto").addEventListener("click", () => {
      mode = "curto";
      $("rest-tab-curto").className = "btn btn-gold-outline btn-sm";
      $("rest-tab-longo").className = "btn btn-secondary btn-sm";
      renderMoves();
    });
    $("rest-tab-longo").addEventListener("click", () => {
      mode = "longo";
      $("rest-tab-longo").className = "btn btn-gold-outline btn-sm";
      $("rest-tab-curto").className = "btn btn-secondary btn-sm";
      renderMoves();
    });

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
          if (idx === 3) { char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1); log.push("+1 Esperança"); }
        } else {
          if (idx === 0) { char.hpMarked = 0; log.push("PV restaurados"); }
          if (idx === 1) { char.stressMarked = 0; log.push("PF restaurados"); }
          if (idx === 2) { char.armorMarked = 0; log.push("PA restaurados"); }
          if (idx === 3) { char.hope = Math.min(st.maxHope, (char.hope ?? 0) + 1); log.push("+1 Esperança"); }
          if (idx === 4) { log.push("Projeto avançado"); }
        }
      });
      if (char.communityId === "maritima") char.tideTokens = 0;
      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`Repouso ${mode} concluído: ${log.join(", ")}!`);
    });
  }

  function openLevelUpModal() {
    const char = getActiveChar();
    const st = computeStats(char);
    if (st.level >= 10) return;

    const nextLevel = st.level + 1;
    const nextTier = getTier(nextLevel);
    const isMilestone = [2, 5, 8].includes(nextLevel);

    openModal(
      `Subir para o Nível ${nextLevel} (${nextTier}º Patamar)`,
      `
      ${
        isMilestone
          ? `<div class="preview-box" style="margin-top:0;margin-bottom:14px">
              <h4>✦ Conquista de Patamar (${nextTier}º Patamar)</h4>
              <p class="small">Automático ao confirmar: <strong>+1 Proficiência</strong> (vai para ${(char.proficiency || 1) + 1}), <strong>+1 nova Experiência (+2)</strong> e todos os limiares de dano sobem +1 pelo nível.</p>
              <input type="text" id="lvl-new-exp" placeholder="Nome da nova Experiência (+2)" style="margin-top:6px">
            </div>`
          : `<p class="small muted">Seus Limiares de Dano sobem automaticamente em +1 pelo novo nível.</p>`
      }
      <label class="field-label">Escolha até 2 Avanços:</label>
      <div id="lvl-adv-list">
        <label class="exp-item"><input type="checkbox" class="lvl-chk" value="hp"> <span>+1 Espaço de Ponto de Vida permanente</span></label>
        <label class="exp-item"><input type="checkbox" class="lvl-chk" value="stress"> <span>+1 Espaço de Ponto de Fadiga permanente</span></label>
        <label class="exp-item"><input type="checkbox" class="lvl-chk" value="evasion"> <span>+1 permanente em Evasão</span></label>
        <label class="exp-item"><input type="checkbox" class="lvl-chk" value="attr"> <span>+1 em dois Atributos (selecione abaixo)</span></label>
        ${
          nextTier >= 3 && char.subclassTier !== "maestria"
            ? `<label class="exp-item"><input type="checkbox" class="lvl-chk" value="subclass"> <span>Aprimorar Subclasse (${char.subclassTier === "fundamental" ? "Especialização" : "Maestria"})</span></label>`
            : ""
        }
      </div>
      <div class="form-grid-2" style="margin-top:8px">
        <select id="lvl-a1">${DATA.attributes.map((a) => `<option value="${a.key}">Atributo 1: ${a.label}</option>`).join("")}</select>
        <select id="lvl-a2">${DATA.attributes.map((a, i) => `<option value="${a.key}" ${i === 1 ? "selected" : ""}>Atributo 2: ${a.label}</option>`).join("")}</select>
      </div>
      <p class="small muted" style="margin-top:10px">Após confirmar, abra a aba <strong>Cartas</strong> para adicionar sua nova carta de domínio de até ${nextLevel}º nível!</p>
      `,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-lvl">✦ Confirmar Nível ${nextLevel}</button>`
    );

    $("btn-confirm-lvl").addEventListener("click", () => {
      const picks = Array.from(document.querySelectorAll(".lvl-chk:checked")).map((c) => c.value);
      if (picks.length > 2) { toast("Escolha no máximo 2 avanços por nível."); return; }

      char.level = nextLevel;
      if (isMilestone) {
        char.proficiency = (char.proficiency || 1) + 1;
        const expName = ($("lvl-new-exp")?.value || "").trim() || `Experiência Nv. ${nextLevel}`;
        char.experiences.push({ name: expName, value: 2 });
      }
      picks.forEach((p) => {
        if (p === "hp") char.bonusHp = (char.bonusHp || 0) + 1;
        if (p === "stress") char.bonusStress = (char.bonusStress || 0) + 1;
        if (p === "evasion") char.bonusEvasion = (char.bonusEvasion || 0) + 1;
        if (p === "attr") {
          const a1 = $("lvl-a1").value;
          const a2 = $("lvl-a2").value;
          char.attrs[a1] = Number(char.attrs[a1] || 0) + 1;
          if (a2 !== a1) char.attrs[a2] = Number(char.attrs[a2] || 0) + 1;
        }
        if (p === "subclass") {
          char.subclassTier = char.subclassTier === "fundamental" ? "especializacao" : "maestria";
        }
      });

      saveCharacter(char, true);
      closeModal();
      renderSheet();
      toast(`Parabéns! ${char.name} alcançou o Nível ${nextLevel}!`);
    });
  }

  function openGrimoireModal(char, st) {
    openModal(
      "Grimório de Cartas de Domínio (189 Oficiais)",
      `
      <div class="form-grid-3" style="margin-bottom:12px">
        <input type="search" id="grim-q" placeholder="Buscar carta...">
        <select id="grim-dom">
          <option value="allowed">Domínios da Classe (${st.allowedDomains.join(", ")})</option>
          <option value="all">Todos os 9 Domínios</option>
          ${Object.keys(DATA.domains).map((d) => `<option value="${d}">${d}</option>`).join("")}
        </select>
        <select id="grim-lv">
          <option value="eligible">Até Nível ${st.level}</option>
          <option value="all">Todos os Níveis (1–10)</option>
          ${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">Nível ${i + 1}</option>`).join("")}
        </select>
      </div>
      <div id="grim-list" class="cards-grid"></div>
      `,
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

      $("grim-list").innerHTML = filtered.slice(0, 60)
        .map((c) => {
          const dom = DATA.domains[c.domain];
          const has = owned.has(c.id);
          return `
          <div class="domain-card" style="--dom-color:${dom.color}">
            <div>
              <div class="domain-card-head">
                <h4>${esc(c.name)}</h4>
                <span class="badge badge-domain" style="background:${dom.color}">${c.domain}</span>
              </div>
              <div class="domain-card-sub">${esc(c.type)} · Nv. ${c.level} · Troca: ${c.recall} PF</div>
              <p class="domain-card-desc">${esc(c.desc)}</p>
            </div>
            <div class="domain-card-foot">
              ${
                has
                  ? `<span class="badge badge-hope">✔ Já possui</span>`
                  : `<button class="btn btn-primary btn-xs" data-add-cid="${c.id}">+ Adicionar</button>`
              }
            </div>
          </div>`;
        })
        .join("") || `<p class="muted">Nenhuma carta encontrada com esses filtros.</p>`;

      $("grim-list").querySelectorAll("[data-add-cid]").forEach((b) => {
        b.addEventListener("click", () => {
          const cid = b.dataset.addCid;
          if ((char.cardsHand || []).length < 5) char.cardsHand.push(cid);
          else char.cardsVault.push(cid);
          saveCharacter(char, true);
          toast(`Carta "${getCardById(cid).name}" adicionada!`);
          renderList();
          renderSheet();
        });
      });
    };

    $("grim-q").addEventListener("input", renderList);
    $("grim-dom").addEventListener("change", renderList);
    $("grim-lv").addEventListener("change", renderList);
    renderList();
  }

  function openDeathModal() {
    const char = getActiveChar();
    const st = computeStats(char);
    openModal(
      "Movimentos de Morte",
      `
      <p class="small muted">Quando você marca seu último Ponto de Vida, escolha um dos três Movimentos de Morte:</p>
      ${DATA.deathMoves
        .map((m) => `<div class="feature-block"><h4>${esc(m.name)}</h4><p>${esc(m.desc)}</p></div>`)
        .join("")}
      <div id="death-roll-out" class="preview-box hidden"></div>
      `,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Fechar</button>
       <button class="btn btn-gold-outline" id="btn-roll-avoid">🎲 Rolar Evitar a Morte (1d12)</button>
       <button class="btn btn-danger" id="btn-roll-risk">🎲 Rolar Arriscar Tudo (2d12)</button>`
    );

    $("btn-roll-avoid").addEventListener("click", () => {
      const d = rollDie(12);
      const gotScar = d <= st.level;
      if (gotScar) {
        char.scars = Math.min(6, (char.scars || 0) + 1);
        char.hope = Math.min(char.hope ?? 0, 6 - char.scars);
        saveCharacter(char, true);
        renderSheet();
      }
      const out = $("death-roll-out");
      out.classList.remove("hidden");
      out.innerHTML = `<strong>Evitar a Morte:</strong> Dado de Esperança = <strong>${d}</strong> (Nível ${st.level}). ${gotScar ? `<span style="color:#fda4af">Você recebeu 1 Cicatriz! (Total: ${char.scars}/6)</span>` : `<span style="color:var(--success)">Escapou sem Cicatriz!</span>`}`;
    });

    $("btn-roll-risk").addEventListener("click", () => {
      const h = rollDie(12), f = rollDie(12);
      const out = $("death-roll-out");
      out.classList.remove("hidden");
      if (h === f) {
        char.hpMarked = 0; char.stressMarked = 0;
        saveCharacter(char, true); renderSheet();
        out.innerHTML = `<strong>Arriscar Tudo (${h}/${f}):</strong> <span style="color:var(--crit)">SUCESSO CRÍTICO! Todos os PV e PF recuperados!</span>`;
      } else if (h > f) {
        out.innerHTML = `<strong>Arriscar Tudo (Esp ${h} / Medo ${f}):</strong> <span style="color:var(--hope)">Você sobrevive e recupera ${h} PV ou PF!</span>`;
      } else {
        out.innerHTML = `<strong>Arriscar Tudo (Esp ${h} / Medo ${f}):</strong> <span style="color:#fda4af">Rolou com Medo — a jornada do personagem chega ao fim.</span>`;
      }
    });
  }

  function openExperienceModal(char, idx) {
    const existing = idx >= 0 ? char.experiences[idx] : { name: "", value: 2 };
    openModal(
      idx >= 0 ? "Editar Experiência" : "Nova Experiência",
      `
      <div class="form-grid-2">
        <div><label class="field-label">Descrição</label><input type="text" id="m-exp-name" value="${esc(existing.name)}" placeholder="Ex: Membro da Guilda"></div>
        <div><label class="field-label">Bônus</label><input type="number" id="m-exp-val" value="${existing.value}" min="1" max="10"></div>
      </div>`,
      `<button class="btn btn-secondary" onclick="window.__closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="m-exp-save">Salvar</button>`
    );
    $("m-exp-save").addEventListener("click", () => {
      const name = $("m-exp-name").value.trim();
      const value = Number($("m-exp-val").value || 2);
      if (!name) { toast("Digite um nome para a Experiência."); return; }
      if (idx >= 0) char.experiences[idx] = { name, value };
      else char.experiences.push({ name, value });
      saveCharacter(char, true);
      closeModal();
      renderSheet();
    });
  }

  // =========================================================================
  // INICIALIZAÇÃO
  // =========================================================================
  function initApp() {
    loadLocalLibrary();
    populateClassFilter();

    // Eventos globais
    $("btn-home").addEventListener("click", () => showView("library"));
    $("btn-new-wizard").addEventListener("click", startWizard);
    $("btn-empty-new").addEventListener("click", startWizard);
    $("btn-new-quick").addEventListener("click", () => {
      const ch = createBlankCharacter();
      saveCharacter(ch);
      state.activeId = ch.id;
      state.activeTab = "combate";
      toast("Ficha rápida criada! Edite livremente.");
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
          const incoming = Array.isArray(parsed)
            ? parsed
            : Array.isArray(parsed.characters)
              ? parsed.characters
              : parsed && parsed.name
                ? [parsed]
                : [];
          if (!incoming.length) throw new Error("Formato inválido");
          incoming.forEach((c) => {
            c.id = c.id || uid();
            saveCharacter(c, true);
          });
          renderLibrary();
          toast(`${incoming.length} ficha(s) importada(s) com sucesso!`);
        } catch {
          toast("Arquivo JSON inválido.");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    // Wizard
    $("btn-wizard-cancel").addEventListener("click", () => showView("library"));
    $("btn-wizard-prev").addEventListener("click", () => { if (state.wizard && state.wizard.step > 0) { state.wizard.step--; renderWizard(); } });
    $("btn-wizard-next").addEventListener("click", nextWizardStep);

    // Dice Drawer & Modal
    $("fab-dice").addEventListener("click", () => (state.diceOpen ? closeDiceDrawer() : openDiceDrawer()));
    $("btn-close-dice").addEventListener("click", closeDiceDrawer);
    $("btn-clear-log").addEventListener("click", () => { state.rollLog = []; renderDiceLog(); });
    $("btn-modal-close").addEventListener("click", closeModal);
    $("modal-backdrop").addEventListener("click", (e) => { if (e.target === $("modal-backdrop")) closeModal(); });

    // Rede Online / Offline
    window.addEventListener("online", () => {
      updateNetStatus();
      toast("Conexão restaurada!");
      if (FB && FB.getUser()) syncWithCloud(false);
    });
    window.addEventListener("offline", () => {
      updateNetStatus();
      toast("Modo Offline ativo — suas alterações continuam salvas localmente.");
    });

    // Firebase Auth & Sync (gracioso se offline)
    if (FB) {
      FB.init();
      FB.onAuthChange((user) => {
        renderAuthArea(user);
        if (user && navigator.onLine) syncWithCloud(true);
      });
      renderAuthArea(FB.getUser());
    }

    registerPWA();
    updateNetStatus();
    renderLibrary();
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
