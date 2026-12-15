// Application web : enveloppe de la page autour du moteur de recherche de
// l'extension (works.js), plein écran, installable sur l'écran d'accueil.
(() => {
  // --- Utilitaires (mêmes conventions que l'extension) -------------------------
  const call = (type, extra = {}) =>
    new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type, ...extra }, (res) => {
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
  const norm = (s) => (s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();

  // --- Styles : la feuille de l'extension, adaptée à une page normale ----------
  const style = document.createElement("style");
  style.textContent = window.__dzClassiqueCSS.replace(":host {\n  all: initial;", ":root {").replace(/:host\b/g, ":root");
  document.head.prepend(style); // avant les réglages de la page (thème clair…)

  // --- Ouverture des albums ------------------------------------------------------
  // Sur téléphone : directement dans l'appli Deezer (lien deezer://) ;
  // sur ordinateur : deezer.com dans un nouvel onglet. Réglable sur l'accueil.
  const touch = matchMedia("(pointer: coarse)").matches;
  const state = { prefs: { open: touch ? "app" : "web" } };
  const useApp = () => state.prefs.open === "app";
  const albumUrl = (id) => (useApp() ? `deezer://www.deezer.com/album/${id}` : `https://www.deezer.com/album/${id}`);
  const trackUrl = (id) => (useApp() ? `deezer://www.deezer.com/track/${id}` : `https://www.deezer.com/track/${id}`);

  function setPref(k, v) {
    state.prefs[k] = v;
    call("setPrefs", { prefs: { [k]: v } }).catch(() => {});
  }

  // --- Installation sur l'écran d'accueil --------------------------------------
  // Android / Chrome : le navigateur propose l'installation (beforeinstallprompt).
  // iPhone / iPad : pas d'invite, on explique la manipulation dans Safari.
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // L'accueil est construit une seule fois : ce bloc se met à jour lui-même.
  let installPrompt = null, showIosHelp = false;
  const installEl = h("div", { class: "web-install" });
  function updateInstall() {
    if (standalone) return installEl.replaceChildren();
    if (installPrompt) return installEl.replaceChildren(
      h("button", { class: "btn primary", type: "button", onclick: async () => {
        const p = installPrompt; installPrompt = null;
        p.prompt(); await p.userChoice.catch(() => {}); updateInstall();
      } }, window.__dzIcon("download"), "Installer l'application"));
    if (ios) return installEl.replaceChildren(
      h("button", { class: "btn primary", type: "button", onclick: () => { showIosHelp = !showIosHelp; updateInstall(); } },
        window.__dzIcon("download"), "Installer sur l'écran d'accueil"),
      showIosHelp ? h("div", { class: "web-install-help" },
        "Dans Safari, touchez le bouton Partager ", h("b", {}, "(carré avec une flèche)"),
        ", puis « ", h("b", {}, "Sur l'écran d'accueil"), " » et « Ajouter ». L'icône Classique s'ouvre ensuite en plein écran, comme une appli.") : "");
    installEl.replaceChildren();
  }
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installPrompt = e; updateInstall(); });
  addEventListener("appinstalled", () => { installPrompt = null; updateInstall(); });
  updateInstall();

  const homeFooter = () => h("div", { class: "pref small muted web-pref" },
    installEl,
    "Ouvrir les albums dans ",
    h("span", { class: "select" }, h("select", { onchange: (e) => { setPref("open", e.target.value); location.reload(); } },
      h("option", { value: "app", selected: useApp() }, "l'appli Deezer"),
      h("option", { value: "web", selected: !useApp() }, "deezer.com (navigateur)"))),
    h("div", { class: "web-about" },
      "Projet personnel, non affilié à Deezer. Données : ",
      h("a", { href: "https://openopus.org", target: "_blank", rel: "noopener" }, "Open Opus"), ", ",
      h("a", { href: "https://musicbrainz.org", target: "_blank", rel: "noopener" }, "MusicBrainz"), ", API Deezer."));

  // --- Écouter ------------------------------------------------------------------------
  // ▶ ouvre le titre (le premier de l'œuvre, ou celui choisi) ou l'album dans
  // l'appli Deezer ou sur deezer.com, où l'écoute est complète. (Le lecteur
  // intégré de Deezer, limité à 30 s quand le navigateur bloque sa session, a été retiré.)
  // Sur ordinateur avec l'extension Chrome, ▶ envoie le titre à l'onglet deezer.com
  // (ouvert en arrière-plan s'il n'y en a pas), qui le lance : on reste ici.
  let playSeq = 0;
  function play(what) {
    if (!what?.ids?.length) return;
    const albumId = String(what.albumId || what.ids[0]);
    const trackId = what.type === "tracks" ? String(what.trackId || what.ids[0]) : null;
    const url = trackId ? trackUrl(trackId) : albumUrl(albumId);
    if (!useApp() && hasExtension()) return playViaExtension(albumId, trackId, url, what.title);
    if (useApp()) location.href = url; else window.open(url, "_blank", "noopener");
  }
  function playViaExtension(albumId, trackId, url, title) {
    const id = ++playSeq;
    toast(`Lancement dans Deezer${title ? ` : ${title}` : ""}…`);
    const onMsg = (e) => {
      const m = e.data;
      if (e.source !== window || m?.source !== "dz-classique-ext" || m.id !== id) return;
      removeEventListener("message", onMsg);
      clearTimeout(timer);
      if (id !== playSeq) return;
      if (m.ok) toast(`Lecture dans l'onglet Deezer${title ? ` : ${title}` : ""}`, 3000);
      else fail(m.error);
    };
    const fail = (err) => {
      console.warn("[Classique] lecture via l'extension impossible :", err);
      toast(["Impossible de lancer le titre dans Deezer. ",
        h("a", { href: url, target: "_blank", rel: "noopener", onclick: () => toast(null) }, "L'ouvrir dans un nouvel onglet")], 10000);
    };
    const timer = setTimeout(() => { removeEventListener("message", onMsg); if (id === playSeq) fail("délai dépassé"); }, 30000);
    addEventListener("message", onMsg);
    window.postMessage({ source: "dz-classique-site", cmd: "play", id, albumId, trackId }, location.origin);
  }
  // Petit message en bas de page (null pour l'effacer).
  const toastEl = h("div", { class: "web-toast", role: "status", hidden: true });
  let toastTimer = null;
  function toast(content, ms = 0) {
    clearTimeout(toastTimer);
    toastEl.hidden = !content;
    toastEl.replaceChildren(...(content ? [].concat(content) : []));
    if (content && ms) toastTimer = setTimeout(() => { toastEl.hidden = true; }, ms);
  }

  // --- Extension Chrome (ordinateur) -----------------------------------------------
  // Sur ordinateur, l'écoute complète se fait dans deezer.com : l'extension y ajoute
  // le panneau Classique, dont le bouton ▶ lance le titre dans le lecteur de Deezer.
  // On la propose tant qu'elle n'est pas installée (elle se signale sur ce site)
  // et que la proposition n'a pas été fermée. Rien sur téléphone (pas d'extensions).
  const hasExtension = () => !!document.documentElement.dataset.dzClassiqueExt;
  const extHint = h("aside", { class: "web-ext", hidden: true, "aria-label": "Extension Chrome" });
  // Extension installée mais d'une autre version que le site : le cache n'est pas
  // partagé (les deux moteurs doivent se comprendre), on propose la mise à jour.
  const extOutdated = () => hasExtension() && window.__dzExt && !/^__/.test(window.__dzExt.expected)
    && window.__dzExt.version !== window.__dzExt.expected;
  function updateExtHint() {
    if (!touch && extOutdated() && state.prefs.extUpdateClosed !== window.__dzExt.expected) {
      extHint.hidden = false;
      return extHint.replaceChildren(
        h("div", { class: "web-ext-text" },
          h("b", {}, "Nouvelle version de l'extension : "),
          `${window.__dzExt.expected} (installée : ${window.__dzExt.version}). `,
          h("a", { href: "deezer-classique-extension.zip", download: "" }, "Téléchargez-la"),
          ", remplacez le dossier de l'extension par son contenu, cliquez sur ↻ dans ", h("code", {}, "chrome://extensions"),
          ", puis rechargez cette page. En attendant, le site garde son propre cache."),
        h("div", { class: "web-ext-actions" },
          h("button", { class: "btn", type: "button", onclick: () => { setPref("extUpdateClosed", window.__dzExt.expected); updateExtHint(); } }, "Plus tard")));
    }
    const show = !touch && !hasExtension() && !state.prefs.extHintClosed;
    extHint.hidden = !show;
    if (!show) return extHint.replaceChildren();
    let open = false;
    const steps = h("ol", { class: "web-ext-steps", hidden: true },
      h("li", {}, h("a", { href: "deezer-classique-extension.zip", download: "" }, "Téléchargez l'extension"), " et décompressez le fichier .zip."),
      h("li", {}, "Dans Chrome, ouvrez ", h("code", {}, "chrome://extensions"), " et activez le « Mode développeur » (en haut à droite)."),
      h("li", {}, "Cliquez sur « Charger l'extension non empaquetée » et choisissez le dossier décompressé."),
      h("li", {}, "Ouvrez ", h("a", { href: "https://www.deezer.com/", target: "_blank", rel: "noopener" }, "deezer.com"),
        " : le bouton « Classique », à droite, ouvre la même recherche, et ▶ y joue les titres en entier."));
    extHint.replaceChildren(
      h("div", { class: "web-ext-text" },
        h("b", {}, "Écoute complète sur ordinateur : "),
        "installez l'extension Classique pour Chrome. Elle ajoute cette recherche dans deezer.com, où ▶ lance directement le titre dans votre lecteur Deezer."),
      h("div", { class: "web-ext-actions" },
        h("button", { class: "btn primary", type: "button", onclick: () => { open = !open; steps.hidden = !open; } }, "Comment l'installer"),
        h("button", { class: "btn", type: "button", onclick: () => { setPref("extHintClosed", true); updateExtHint(); } }, "Plus tard")),
      steps);
  }

  // --- Télécommande du lecteur Deezer (ordinateur, avec l'extension) -------------------
  // Barre en bas du site, sur le modèle du lecteur de deezer.com : pochette, titre,
  // artiste, précédent / lecture-pause / suivant, progression cliquable. L'état vient
  // de l'onglet Deezer (relayé par l'extension), les commandes y retournent.
  const fmt = (sec) => { sec = Math.max(0, Math.floor(sec || 0)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; };
  const toExt = (m) => window.postMessage({ source: "dz-classique-site", ...m }, location.origin);
  const rc = {
    cover: h("img", { class: "dz-rc-cover", alt: "" }),
    title: h("div", { class: "dz-rc-title" }), artist: h("div", { class: "dz-rc-artist" }),
    play: h("button", { class: "dz-rc-btn dz-rc-play", type: "button", title: "Lecture / pause", onclick: () => command("toggle") }),
    elapsed: h("span", { class: "dz-rc-time" }), total: h("span", { class: "dz-rc-time" }),
    active: h("div", { class: "dz-rc-active" }),
    state: null, at: 0,
  };
  const rcTrack = h("div", { class: "dz-rc-track", role: "slider", "aria-label": "Position", tabindex: "0",
    onclick: (e) => { const st = rc.state; if (!st?.duration) return; const r = rcTrack.getBoundingClientRect();
      command("seek", ((e.clientX - r.left) / r.width) * st.duration); } },
    h("div", { class: "dz-rc-rail" }), rc.active);
  const remote = h("section", { class: "dz-rc", "aria-label": "Lecteur Deezer", hidden: true },
    h("div", { class: "dz-rc-item" }, rc.cover, h("div", { class: "dz-rc-text" }, rc.title, rc.artist)),
    h("div", { class: "dz-rc-center" },
      h("div", { class: "dz-rc-buttons" },
        h("button", { class: "dz-rc-btn", type: "button", title: "Précédent", "aria-label": "Précédent", onclick: () => command("prev") }, window.__dzIcon("skip-back")),
        rc.play,
        h("button", { class: "dz-rc-btn", type: "button", title: "Suivant", "aria-label": "Suivant", onclick: () => command("next") }, window.__dzIcon("skip-forward"))),
      h("div", { class: "dz-rc-progress" }, rc.elapsed, rcTrack, rc.total)),
    h("div", { class: "dz-rc-side" }));
  function command(action, value) {
    toExt({ cmd: "player-control", action, value });
    // Réponse immédiate à l'écran, corrigée par l'état suivant de Deezer.
    if (rc.state && action === "toggle") showRemote({ ...rc.state, playing: !rc.state.playing, position: livePos() });
    if (rc.state && action === "seek") showRemote({ ...rc.state, position: value });
  }
  const livePos = () => { const st = rc.state; if (!st) return 0;
    return Math.min(st.duration || Infinity, st.position + (st.playing ? (Date.now() - rc.at) / 1000 : 0)); };
  function paintProgress() {
    const st = rc.state; if (!st) return;
    const pos = livePos();
    rc.elapsed.textContent = fmt(pos); rc.total.textContent = fmt(st.duration);
    rc.active.style.width = st.duration ? `${(pos / st.duration) * 100}%` : "0";
  }
  function showRemote(st) {
    if (!st || st.empty) { remote.hidden = true; rc.state = null; return; }
    const changed = st.id !== rc.state?.id;
    rc.state = st; rc.at = Date.now();
    remote.hidden = false;
    if (changed) {
      rc.cover.src = st.cover || ""; rc.cover.hidden = !st.cover;
      rc.title.textContent = st.title + (st.version ? ` ${st.version}` : "");
      rc.title.title = rc.title.textContent;
      rc.artist.textContent = st.artist; rc.artist.title = [st.artist, st.album].filter(Boolean).join(" — ");
    }
    rc.play.replaceChildren(window.__dzIcon(st.playing ? "pause" : "play"));
    rc.play.setAttribute("aria-label", st.playing ? "Pause" : "Lecture");
    paintProgress();
  }
  setInterval(() => { if (rc.state?.playing) paintProgress(); }, 500);
  addEventListener("message", (e) => {
    const m = e.data;
    if (e.source === window && m?.source === "dz-classique-ext" && m.kind === "player") showRemote(m.state);
  });
  if (!touch && hasExtension()) toExt({ cmd: "player-get" });

  // --- Page ----------------------------------------------------------------------
  const worksEl = h("div", { class: "w-host" });
  const panel = h("main", { class: "panel open web" },
    h("header", { class: "head" },
      h("div", { class: "head-title" },
        h("button", { type: "button", class: "brand-home", title: "Retour à l'accueil", onclick: () => works && works.reset() },
          h("span", { class: "brand" }, "🎼 Classique"), h("span", { class: "muted small" }, " · recherche pour Deezer")))),
    extHint,
    worksEl);
  document.body.append(panel, toastEl);

  let works = null, pending = false;
  function render() { works.render(worksEl); }
  function scheduleRender() {
    if (pending) return;
    pending = true;
    setTimeout(() => { pending = false; render(); }, 250);
  }

  call("getPrefs").catch(() => ({})).then((p) => {
    Object.assign(state.prefs, p || {});
    updateExtHint();
    works = window.__dzWorks({
      h, call, norm, lang: () => "fr",
      albumUrl, albumTarget: useApp() ? null : "_blank",
      openAlbum: () => {}, // le lien suffit (appli ou nouvel onglet)
      play, player: remote,
      schedule: (now) => (now ? render() : scheduleRender()),
      prefs: () => state.prefs, setPref, homeFooter,
    });
    render();
  });

  // Installation hors ligne de l'interface (le cache des recherches est dans IndexedDB).
  // L'application installée reste ouverte en arrière-plan sans être rechargée :
  // à chaque retour au premier plan on vérifie s'il existe une nouvelle version,
  // et si oui on recharge la page pour l'afficher.
  // Demande au navigateur de ne pas effacer la base locale (Safari efface sinon
  // les données d'un site non ouvert depuis environ 7 jours).
  navigator.storage?.persist?.().catch(() => {});
  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloading) return; // première installation : rien à recharger
      reloading = true;
      location.reload();
    });
    navigator.serviceWorker.register("sw.js").then((reg) => {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") reg.update().catch(() => {});
      });
    }).catch(() => {});
  }
})();
