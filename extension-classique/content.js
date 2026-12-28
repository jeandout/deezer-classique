// Deezer Classique : bouton flottant et grand panneau injectés dans deezer.com.
// Le contenu du panneau (recherche compositeur → œuvre → enregistrements)
// est fourni par works.js.
(() => {
  if (window.__dzClassique) return;
  window.__dzClassique = true;

  // --- Utilitaires ---------------------------------------------------------
  const call = (type, extra = {}) =>
    new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type, ...extra }, (res) => {
        if (chrome.runtime.lastError) return reject(new Error(chrome.runtime.lastError.message));
        if (!res) return reject(new Error("Pas de réponse"));
        res.ok ? resolve(res.data) : reject(new Error(res.error));
      });
    });

  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  const lang = () => {
    const seg = location.pathname.split("/")[1];
    return /^[a-z]{2}$/.test(seg) ? seg : "fr";
  };
  const norm = (s) => (s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();

  const state = { open: false, prefs: { inApp: true } };

  // --- DOM : hôte + Shadow DOM ---------------------------------------------
  const host = h("div", { id: "dz-classique-host" });
  const root = host.attachShadow({ mode: "open" });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(window.__dzClassiqueCSS);
  root.adoptedStyleSheets = [sheet];

  const tab = h("button", { class: "tab", title: "Recherche classique : compositeurs, œuvres, interprètes", onclick: () => toggle(true) },
    h("span", { class: "tab-icon" }, window.__dzLogo("mark")), h("span", { class: "tab-text" }, "Classique"));
  const tabs = h("div", { class: "tabs-float" }, tab);
  const panel = h("aside", { class: "panel", "aria-label": "Deezer Classique" });
  const worksEl = h("div", { class: "w-host" });
  root.append(tabs, panel);
  document.documentElement.append(host);

  // --- Charte graphique : police et couleurs de la page (thème clair/sombre) ---
  function syncTheme() {
    const pick = (prop, test) => {
      for (const sel of ["#page_content", "main", "#dzr-app", "body", "html"]) {
        const el = document.querySelector(sel);
        if (!el) continue;
        const v = getComputedStyle(el)[prop];
        if (test(v)) return v;
      }
      return "";
    };
    const opaque = (c) => c && c !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(c);
    const vars = {
      "--font": getComputedStyle(document.body).fontFamily,
      "--bg": pick("backgroundColor", opaque),
      "--fg": getComputedStyle(document.body).color,
    };
    // Page claire : couleurs du mode clair. Page sombre : le fond de Deezer n'est pas
    // noir, les fonds bleus sont donc un cran plus clairs que ceux du site.
    const [r, g, b] = (vars["--bg"].match(/[\d.]+/g) || [0, 0, 0]).map(Number);
    const clair = 0.2126 * r + 0.7152 * g + 0.0722 * b > 128;
    for (const k of Object.keys(window.__dzClair)) host.style.removeProperty(k);
    Object.assign(vars, clair ? window.__dzClair : { "--bg2": "#18263a", "--bg3": "#22354d", "--line": "#2f4560", "--acc-soft": "#24405f" });
    for (const [k, v] of Object.entries(vars)) if (v) host.style.setProperty(k, v);
  }

  // Le panneau s'arrête au-dessus de la barre de lecture de Deezer.
  function playerHeight() {
    const prev = host.style.display;
    host.style.display = "none";
    let el = document.elementFromPoint(innerWidth / 2, innerHeight - 4);
    let best = 0;
    while (el && el !== document.body && el !== document.documentElement) {
      const r = el.getBoundingClientRect();
      if (r.bottom >= innerHeight - 2 && r.height < 220 && r.width > innerWidth * 0.6) best = Math.max(best, r.height);
      el = el.parentElement;
    }
    host.style.display = prev;
    return Math.round(best);
  }
  const placePanel = () => host.style.setProperty("--player", `${playerHeight()}px`);
  addEventListener("resize", () => { if (state.open) placePanel(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && state.open) toggle(false); });

  // --- Navigation dans Deezer ----------------------------------------------
  function openAlbum(id, ev) {
    if (ev && (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button === 1)) return; // nouvel onglet
    if (ev) ev.preventDefault();
    const path = `/${lang()}/album/${id}`;
    if (state.prefs.inApp) {
      // Navigation interne de l'appli, sans recharger la page ni couper la lecture.
      history.pushState(history.state, "", path);
      window.dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
    } else {
      location.assign(path);
    }
  }

  // --- Écouter : lancer le titre dans le lecteur de Deezer --------------------
  // ▶ (œuvre, titre ou album) : page-player.js, qui tourne dans la page Deezer,
  // ouvre l'album et lance le titre voulu (le premier de l'œuvre, ou celui
  // choisi) ; l'album continue ensuite. En cas d'échec, on ouvre l'album.
  let playSeq = 0;
  function play(what) {
    if (!what?.ids?.length) return;
    const albumId = String(what.albumId || what.ids[0]);
    const trackId = what.type === "tracks" ? String(what.trackId || what.ids[0]) : null;
    playTrack(albumId, trackId).then((m) => {
      if (m.ok) return;
      console.warn("[Deezer Classique] lecture impossible :", m.error);
      if (m.id === playSeq) openAlbum(albumId);
    });
  }
  // Demande à page-player.js de lancer le titre ; résultat { ok, error, id }.
  function playTrack(albumId, trackId) {
    const id = ++playSeq;
    const done = new Promise((resolve) => {
      const onMsg = (e) => {
        const m = e.data;
        if (e.source !== window || m?.source !== "dz-classique-player" || m.id !== id) return;
        removeEventListener("message", onMsg);
        resolve(m);
      };
      addEventListener("message", onMsg);
      setTimeout(() => { removeEventListener("message", onMsg); resolve({ ok: false, error: "délai dépassé" }); }, 20000);
    });
    window.postMessage({ source: "dz-classique", cmd: "play", id, albumId, trackId }, location.origin);
    return done.then((m) => ({ ...m, id }));
  }

  // État du lecteur (page-player.js) → extension → site Classique (télécommande).
  addEventListener("message", (e) => {
    const m = e.data;
    if (e.source !== window || m?.source !== "dz-classique-player" || m.kind !== "state") return;
    try { chrome.runtime.sendMessage({ type: "playerState", state: m.state }, () => void chrome.runtime.lastError); } catch {}
  });

  // --- Ouverture / fermeture -----------------------------------------------
  function toggle(force) {
    state.open = force ?? !state.open;
    panel.classList.toggle("open", state.open);
    tabs.classList.toggle("hidden", state.open);
    if (state.open) { syncTheme(); placePanel(); render(); }
  }
  chrome.runtime.onMessage.addListener((m, _sender, sendResponse) => {
    if (m.type === "toggle") toggle();
    // Télécommande du site : commandes et demande d'état, vers page-player.js.
    if (m.type === "control") window.postMessage({ source: "dz-classique", cmd: "control", action: m.action, value: m.value }, location.origin);
    if (m.type === "requestState") window.postMessage({ source: "dz-classique", cmd: "state" }, location.origin);
    // ▶ sur le site Classique, relayé par l'extension (background.js).
    if (m.type === "play") {
      playTrack(String(m.albumId), m.trackId ? String(m.trackId) : null).then(sendResponse);
      return true;
    }
  });

  // --- Rendu ---------------------------------------------------------------
  let works = null;
  const getWorks = () => works || (works = window.__dzWorks({
    h, call, norm, lang, openAlbum, play,
    albumUrl: (id) => `/${lang()}/album/${id}`,
    schedule: (now) => (now ? render() : scheduleRender()),
    prefs: () => state.prefs,
    setPref: (k, v) => { state.prefs[k] = v; call("setPrefs", { prefs: { [k]: v } }).catch(() => {}); },
  }));

  let renderPending = false;
  function scheduleRender() {
    if (renderPending) return;
    renderPending = true;
    setTimeout(() => { renderPending = false; render(); }, 250);
  }

  function header() {
    return h("header", { class: "head" },
      h("div", { class: "head-title" }, h("button", { type: "button", class: "brand-home", title: "Retour à l'accueil", onclick: () => getWorks().reset() }, window.__dzLogo())),
      h("button", { class: "icon-btn", title: "Fermer (Échap)", onclick: () => toggle(false) }, window.__dzIcon("x")));
  }

  function render() {
    if (!state.open) return;
    syncTheme();
    // Le contenu gère lui-même ses mises à jour (construit une fois, puis modifié sur place).
    if (panel.children[1] === worksEl) panel.firstElementChild.replaceWith(header());
    else panel.replaceChildren(header(), worksEl);
    getWorks().render(worksEl);
  }

  // --- Démarrage -----------------------------------------------------------
  call("getPrefs").then((p) => { state.prefs = { inApp: true, ...p }; }).catch(() => {});
})();
