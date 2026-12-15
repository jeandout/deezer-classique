// Deezer Classique : lancer un titre précis dans le lecteur de deezer.com.
// Ce script tourne dans la page elle-même (« world: MAIN »), car il doit lire
// les données internes des lignes de titres (les scripts d'extension ordinaires
// ne les voient pas). content.js lui écrit par window.postMessage :
//   { source: "dz-classique", cmd: "play", albumId, trackId }
// Il ouvre l'album dans l'appli (sans recharger la page), retrouve la ligne du
// titre et clique sur son bouton de lecture, comme on le ferait à la main :
// Deezer joue alors l'album à partir de ce titre, en écoute complète.
// Réponse : { source: "dz-classique-player", id, ok, error }.
(() => {
  if (window.__dzClassiquePlayer) return;
  window.__dzClassiquePlayer = true;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Identifiant Deezer du titre d'une ligne (données React de la liste).
  function rowSongId(row) {
    const key = Object.keys(row).find((k) => k.startsWith("__reactFiber"));
    let f = key && row[key];
    for (let i = 0; i < 6 && f; i++, f = f.return) {
      const v = f.memoizedProps?.value;
      if (v && v.type === "song" && v.id != null) return String(v.id);
    }
    return null;
  }
  const rows = () => [...document.querySelectorAll('[role="row"]')].filter((r) => rowSongId(r));

  function openAlbumPage(albumId) {
    const lang = /^\/([a-z]{2})\//.exec(location.pathname)?.[1] || "fr";
    const path = `/${lang}/album/${albumId}`;
    if (location.pathname === path) return false;
    history.pushState(history.state, "", path);
    window.dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
    return true;
  }

  // Attend que la liste de l'album soit affichée, puis cherche la ligne du titre
  // (les longues listes ne sont dessinées qu'au fur et à mesure du défilement).
  async function findRow(trackId, albumId, before) {
    const t0 = Date.now();
    let lastCount = -1, stale = 0;
    while (Date.now() - t0 < 15000) {
      const list = rows();
      // La page précédente peut encore être affichée : on attend la nouvelle liste.
      if (list.length && !before.has(rowSongId(list[0]))) {
        if (!trackId) return list[0];
        const row = list.find((r) => rowSongId(r) === String(trackId));
        if (row) return row;
        const last = list[list.length - 1];
        last.scrollIntoView({ block: "end" });
        const idx = Number(last.getAttribute("aria-rowindex")) || list.length;
        stale = idx === lastCount ? stale + 1 : 0;
        lastCount = idx;
        if (stale > 8) return null; // fin de la liste atteinte sans trouver le titre
      }
      await sleep(250);
    }
    return null;
  }

  async function play({ albumId, trackId }) {
    // Titres déjà affichés avant de changer de page (vide si l'album est déjà ouvert).
    const before = new Set(location.pathname.endsWith(`/album/${albumId}`) ? [] : rows().map(rowSongId));
    openAlbumPage(albumId);
    await sleep(300);
    const row = await findRow(trackId, albumId, before);
    if (!row) throw new Error("Titre introuvable dans la page de l'album");
    row.scrollIntoView({ block: "center" });
    const btn = row.querySelector("button");
    if (!btn) throw new Error("Bouton de lecture introuvable");
    btn.click();
  }

  window.addEventListener("message", (e) => {
    const m = e.data;
    if (e.source !== window || !m || m.source !== "dz-classique" || m.cmd !== "play") return;
    play(m).then(
      () => window.postMessage({ source: "dz-classique-player", id: m.id, ok: true }, location.origin),
      (err) => window.postMessage({ source: "dz-classique-player", id: m.id, ok: false, error: String(err.message || err) }, location.origin));
  });
})();
