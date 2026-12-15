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
  // « listen » : ce que fait ▶. Lecteur intégré (complet seulement si le navigateur
  // lui laisse voir la session Deezer) ou Deezer lui-même (écoute complète).
  const state = { prefs: { open: touch ? "app" : "web", listen: touch ? "deezer" : "player" } };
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
    h("div", { class: "web-listen" }, "Le bouton ", window.__dzIcon("play", "inline"), " joue dans ",
      h("span", { class: "select" }, h("select", { onchange: (e) => setPref("listen", e.target.value) },
        h("option", { value: "player", selected: state.prefs.listen !== "deezer" }, "le lecteur intégré"),
        h("option", { value: "deezer", selected: state.prefs.listen === "deezer" }, "Deezer (écoute complète)")))),
    h("div", { class: "web-about" },
      "Projet personnel, non affilié à Deezer. Données : ",
      h("a", { href: "https://openopus.org", target: "_blank", rel: "noopener" }, "Open Opus"), ", ",
      h("a", { href: "https://musicbrainz.org", target: "_blank", rel: "noopener" }, "MusicBrainz"), ", API Deezer."));

  // --- Lecteur Deezer intégré ---------------------------------------------------------
  // Le bouton ▶ joue l'œuvre (ses pistes) ou l'album dans le lecteur officiel de
  // Deezer (widget.deezer.com), en bas de page, au-dessus de la recherche : la
  // musique continue pendant qu'on navigue. Écoute complète si l'on est connecté
  // à Deezer dans ce navigateur, sinon extraits de 30 secondes (règle de Deezer).
  // L'iframe n'est jamais déplacée dans la page (la déplacer couperait le son).
  const playerTitle = h("div", { class: "w-player-title" });
  const playerOpen = h("a", { class: "w-player-open", rel: "noopener" }, "Ouvrir dans Deezer");
  const playerFrame = h("iframe", { class: "w-player-frame", title: "Lecteur Deezer", allow: "autoplay; encrypted-media; clipboard-write", allowtransparency: "true" });
  const player = h("section", { class: "w-player", "aria-label": "Lecteur", hidden: true },
    h("div", { class: "w-player-bar" }, playerTitle, playerOpen,
      h("button", { class: "w-player-close", type: "button", title: "Fermer le lecteur", "aria-label": "Fermer le lecteur", onclick: () => {
        player.hidden = true; playerFrame.removeAttribute("src"); // arrête la lecture
      } }, window.__dzIcon("x"))),
    playerFrame);
  const widgetUrl = ({ type, ids }) => `https://widget.deezer.com/widget/auto/${type}/${ids.join(",")}?tracklist=true&autoplay=true`;
  function play(what) {
    if (!what?.ids?.length) return;
    // Réglage « Deezer » : on ouvre le titre (le premier de l'œuvre) ou l'album
    // directement dans l'appli ou sur deezer.com, où l'écoute est complète.
    if (state.prefs.listen === "deezer") {
      const url = what.type === "tracks" ? trackUrl(what.trackId || what.ids[0]) : albumUrl(what.albumId || what.ids[0]);
      if (useApp()) location.href = url; else window.open(url, "_blank", "noopener");
      return;
    }
    playerTitle.textContent = what.title || "";
    playerOpen.href = what.trackId ? trackUrl(what.trackId) : albumUrl(what.albumId || what.ids[0]);
    if (useApp()) playerOpen.removeAttribute("target"); else playerOpen.target = "_blank";
    playerFrame.src = widgetUrl(what);
    player.hidden = false;
  }

  // --- Page ----------------------------------------------------------------------
  const worksEl = h("div", { class: "w-host" });
  const panel = h("main", { class: "panel open web" },
    h("header", { class: "head" },
      h("div", { class: "head-title" },
        h("button", { type: "button", class: "brand-home", title: "Retour à l'accueil", onclick: () => works && works.reset() },
          h("span", { class: "brand" }, "🎼 Classique"), h("span", { class: "muted small" }, " · recherche pour Deezer")))),
    worksEl);
  document.body.append(panel);

  let works = null, pending = false;
  function render() { works.render(worksEl); }
  function scheduleRender() {
    if (pending) return;
    pending = true;
    setTimeout(() => { pending = false; render(); }, 250);
  }

  call("getPrefs").catch(() => ({})).then((p) => {
    Object.assign(state.prefs, p || {});
    works = window.__dzWorks({
      h, call, norm, lang: () => "fr",
      albumUrl, albumTarget: useApp() ? null : "_blank",
      openAlbum: () => {}, // le lien suffit (appli ou nouvel onglet)
      play, player,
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
