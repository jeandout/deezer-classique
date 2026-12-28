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
  style.textContent = window.__dzClassiqueCSS.replace(":host {\n  all: initial;", ":root {").replace(/:host\b/g, ":root")
    + `@media (prefers-color-scheme: light) { :root { ${Object.entries(window.__dzClair).map(([k, v]) => `${k}: ${v};`).join(" ")} } }`;
  document.head.prepend(style); // avant les réglages de la page (thème clair…)

  // --- Ouverture des albums ------------------------------------------------------
  // Sur téléphone : directement dans l'appli Deezer (lien deezer://) ;
  // sur ordinateur : deezer.com dans un nouvel onglet. Service (Deezer ou
  // Spotify) et destination (appli ou site) se choisissent dans les réglages.
  const touch = matchMedia("(pointer: coarse)").matches;
  const state = { prefs: { open: touch ? "app" : "web", service: "deezer" } };
  const useApp = () => state.prefs.open === "app";
  const useSpotify = () => state.prefs.service === "spotify";
  const serviceName = () => (useSpotify() ? "Spotify" : "Deezer");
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

  // --- Réglages (roue dentée de l'en-tête) ----------------------------------------
  // Installation, ouverture des albums, extension Chrome et sources : un panneau
  // qui monte du bas sur téléphone, une fenêtre sous la roue sur ordinateur.
  const row = (icon, title, sub, ...rest) => h("div", { class: "set-row" },
    h("span", { class: "set-ic" }, window.__dzIcon(icon)),
    h("div", { class: "set-text" }, h("div", { class: "strong" }, title), sub ? h("div", { class: "muted small" }, sub) : ""),
    ...rest);
  // Choix entre deux valeurs d'un réglage ; la page se recharge pour l'appliquer.
  const prefSeg = (label, key, current, options) => h("div", { class: "set-seg", role: "group", "aria-label": label },
    options.map(([v, text]) => h("button", { type: "button", "aria-pressed": String(v === current),
      onclick: () => { if (v === current) return; setPref(key, v); setTimeout(() => location.reload(), 150); } }, text)));
  const serviceSeg = () => prefSeg("Écouter avec", "service", useSpotify() ? "spotify" : "deezer", [["deezer", "Deezer"], ["spotify", "Spotify"]]);
  const openSeg = () => prefSeg("Ouvrir dans", "open", useApp() ? "app" : "web",
    [["app", `L'appli ${serviceName()}`], ["web", useSpotify() ? "open.spotify.com" : "deezer.com"]]);
  const extSteps = h("ol", { class: "web-ext-steps", hidden: true },
    h("li", {}, h("a", { href: "deezer-classique-extension.zip", download: "" }, "Téléchargez l'extension"), " et décompressez le fichier .zip."),
    h("li", {}, "Dans Chrome, ouvrez ", h("code", {}, "chrome://extensions"), " et activez le « Mode développeur »."),
    h("li", {}, "« Charger l'extension non empaquetée », puis choisissez le dossier décompressé."),
    h("li", {}, "Sur deezer.com, le bouton « Classique » ouvre la même recherche, et ▶ y joue les titres en entier."));
  const extRow = () => row("puzzle", "Extension Chrome",
    hasExtension() ? `Installée${window.__dzExt?.version ? ` (version ${window.__dzExt.version})` : ""} : ▶ joue les titres en entier dans deezer.com`
      : "Écoute complète dans deezer.com, sur ordinateur",
    hasExtension() ? "" : h("button", { class: "btn", type: "button", onclick: () => { extSteps.hidden = !extSteps.hidden; } }, "Comment"));
  const settingsBody = h("div", { class: "set-body" });
  function fillSettings() {
    settingsBody.replaceChildren(
      h("div", { class: "set-row set-install" }, h("span", { class: "set-ic" }, window.__dzIcon("download")),
        h("div", { class: "set-text" }, h("div", { class: "strong" }, "Application"), h("div", { class: "muted small" }, "Icône sur l'écran d'accueil, plein écran"), installEl)),
      h("div", { class: "set-block" },
        row("play", "Écouter avec", useSpotify()
          ? "▶ ouvre Spotify sur l'enregistrement trouvé. La liste vient du catalogue Deezer : certains disques peuvent manquer sur Spotify."
          : "Service où ▶ lance la musique"), serviceSeg()),
      h("div", { class: "set-block" },
        row("external-link", "Ouvrir dans", "La page se recharge après un changement"), openSeg()),
      touch || useSpotify() ? "" : h("div", { class: "set-block" }, extRow(), extSteps),
      row("info", "À propos", "Projet personnel, non affilié à Deezer ni à Spotify."),
      h("p", { class: "muted small set-about" }, "Données : ",
        h("a", { href: "https://openopus.org", target: "_blank", rel: "noopener" }, "Open Opus"), ", ",
        h("a", { href: "https://musicbrainz.org", target: "_blank", rel: "noopener" }, "MusicBrainz"), ", API Deezer."));
  }
  const settingsBtn = h("button", { class: "icon-btn set-btn", type: "button", title: "Réglages", "aria-label": "Réglages",
    "aria-expanded": "false", "aria-controls": "dz-settings", onclick: () => toggleSettings() }, window.__dzIcon("settings"));
  const settings = h("div", { class: "set-sheet", id: "dz-settings", role: "dialog", "aria-label": "Réglages", hidden: true },
    h("div", { class: "set-head" }, h("b", {}, "Réglages"),
      h("button", { class: "icon-btn", type: "button", "aria-label": "Fermer", onclick: () => toggleSettings(false) }, window.__dzIcon("x"))),
    settingsBody);
  const scrim = h("div", { class: "set-scrim", hidden: true, onclick: () => toggleSettings(false) });
  function toggleSettings(open = settings.hidden) {
    if (open) fillSettings();
    settings.hidden = scrim.hidden = !open;
    // Grand écran : la fenêtre s'ouvre sous la roue dentée.
    if (open && matchMedia("(min-width: 640px)").matches) {
      const b = settingsBtn.getBoundingClientRect();
      settings.style.left = `${Math.max(16, Math.min(b.left - 16, innerWidth - settings.offsetWidth - 16))}px`;
      settings.style.top = `${b.bottom + 8}px`;
    } else settings.style.left = settings.style.top = "";
    settingsBtn.setAttribute("aria-expanded", String(open));
    if (open) settings.querySelector("button")?.focus(); else settingsBtn.focus({ preventScroll: true });
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !settings.hidden) toggleSettings(false); });

  // --- Écouter ------------------------------------------------------------------------
  // ▶ ouvre le titre (le premier de l'œuvre, ou celui choisi) ou l'album dans
  // l'appli Deezer ou sur deezer.com, où l'écoute est complète. (Le lecteur
  // intégré de Deezer, limité à 30 s quand le navigateur bloque sa session, a été retiré.)
  // Sur ordinateur avec l'extension Chrome, ▶ envoie le titre à l'onglet deezer.com
  // (ouvert en arrière-plan s'il n'y en a pas), qui le lance : on reste ici.
  let playSeq = 0;
  function play(what) {
    if (!what?.ids?.length) return;
    if (useSpotify()) return playInSpotify(what);
    const albumId = String(what.albumId || what.ids[0]);
    const trackId = what.type === "tracks" ? String(what.trackId || what.ids[0]) : null;
    const url = trackId ? trackUrl(trackId) : albumUrl(albumId);
    if (!useApp() && hasExtension()) return playViaExtension(albumId, trackId, url, what.title);
    if (useApp()) location.href = url; else window.open(url, "_blank", "noopener");
  }
  // Spotify : pas d'identifiant commun avec Deezer. Un titre se retrouve par son
  // code d'enregistrement (ISRC), que la recherche de Spotify accepte ; un album
  // par son titre et ses interprètes (la recherche par code-barres n'y répond pas).
  // Le message affiché au retour propose l'autre recherche si rien n'a été trouvé.
  const spotifyUrl = (q, kind) => (useApp() ? `spotify:search:${encodeURIComponent(q)}`
    : `https://open.spotify.com/search/${encodeURIComponent(q)}${kind ? `/${kind}` : ""}`);
  // « Œuvre : Compositeur: Œuvre: I. Allegro » → la partie après le premier « : » isolé.
  const spotifyText = (title, artists) => [title.split(" : ").pop(), ...(artists || []).slice(0, 2)].filter(Boolean).join(" ")
    .replace(/[()[\]"«»]/g, " ").replace(/\s+/g, " ").trim();
  async function playInSpotify(what) {
    const track = what.type === "tracks";
    const byAlbum = spotifyUrl(spotifyText(what.albumTitle || what.title || "", what.artists), "albums");
    if (!track) { openUrl(byAlbum); return spotifyHint("Album introuvable sur Spotify ? ", "Chercher l'interprète", spotifyUrl((what.artists || [])[0] || what.albumTitle || "")); }
    const byTitle = spotifyUrl(spotifyText(what.trackTitle || what.title || "", what.artists), "tracks");
    let isrc = what.isrc;
    // Onglet ouvert dès le clic : après une attente, le navigateur le bloquerait.
    const tab = !isrc && !useApp() ? window.open("", "_blank") : null;
    if (tab) tab.opener = null;
    if (!isrc) isrc = await Promise.race([
      call("trackIsrc", { trackId: String(what.trackId || what.ids[0]) }).catch(() => ""),
      new Promise((r) => setTimeout(() => r(""), 4000))]);
    openUrl(isrc ? spotifyUrl(`isrc:${isrc}`) : byTitle, tab);
    if (isrc) spotifyHint("Rien trouvé sur Spotify ? ", "Chercher par titre", byTitle, "Chercher l'album", byAlbum);
    else spotifyHint("Rien trouvé sur Spotify ? ", "Chercher l'album", byAlbum);
  }
  function openUrl(url, tab) {
    if (tab) tab.location.replace(url);
    else if (useApp()) location.href = url;
    else window.open(url, "_blank", "noopener");
  }
  // Reste affiché tant qu'on est dans Spotify, puis 15 s après le retour.
  function spotifyHint(text, ...links) {
    const parts = [text];
    for (let i = 0; i < links.length; i += 2) parts.push(i ? " · " : "",
      h("a", { href: links[i + 1], target: useApp() ? null : "_blank", rel: "noopener" }, links[i]));
    toast(parts);
    const arm = () => { if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", arm);
      if (toastEl.contains(parts[2])) toast(parts, 15000); };
    document.addEventListener("visibilitychange", arm);
    setTimeout(arm, 2000); // Spotify ouvert à côté : la page n'a pas été masquée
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
    const show = !touch && !useSpotify() && !hasExtension() && !state.prefs.extHintClosed;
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
        h("button", { class: "btn", type: "button", onclick: () => { open = !open; steps.hidden = !open; } }, "Comment l'installer"),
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
    if (e.source === window && m?.source === "dz-classique-ext" && m.kind === "player" && !useSpotify()) showRemote(m.state);
  });
  if (!touch && hasExtension()) toExt({ cmd: "player-get" });

  // --- Page ----------------------------------------------------------------------
  const worksEl = h("div", { class: "w-host" });
  const panel = h("main", { class: "panel open web" },
    h("header", { class: "head" },
      h("div", { class: "head-title" },
        h("button", { type: "button", class: "brand-home", title: "Retour à l'accueil", onclick: () => works && works.reset() },
          window.__dzLogo())),
      settingsBtn),
    extHint,
    worksEl);
  // works.js range l'en-tête et le bandeau de l'extension dans sa coque
  // (sur grand écran, l'en-tête partage la ligne du menu et de la recherche).
  const [headEl] = panel.children;
  document.body.append(panel, scrim, settings, toastEl);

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
      albumUrl, albumTarget: useApp() ? null : "_blank", service: serviceName(),
      openAlbum: () => {}, // le lien suffit (appli ou nouvel onglet)
      play, player: remote,
      schedule: (now) => (now ? render() : scheduleRender()),
      prefs: () => state.prefs, setPref, homeFooter: null, header: headEl, banner: extHint,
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
