// Deezer Classique, sur le site Classique (application web) :
// - signale que l'extension est installée (le site ne la propose plus) ;
// - relaie ▶ : le site écrit { source: "dz-classique-site", cmd: "play", id,
//   albumId, trackId } par window.postMessage ; l'extension lance le titre dans
//   l'onglet deezer.com, puis répond { source: "dz-classique-ext", id, ok, error }.
document.documentElement.dataset.dzClassiqueExt = chrome.runtime.getManifest().version;

window.addEventListener("message", (e) => {
  const m = e.data;
  if (e.source !== window || !m || m.source !== "dz-classique-site" || m.cmd !== "play") return;
  const reply = (r) => window.postMessage({ source: "dz-classique-ext", id: m.id, ...r }, location.origin);
  try {
    chrome.runtime.sendMessage({ type: "playInDeezer", albumId: String(m.albumId), trackId: m.trackId ? String(m.trackId) : null }, (res) => {
      if (chrome.runtime.lastError) return reply({ ok: false, error: chrome.runtime.lastError.message });
      reply(res?.ok ? { ok: true } : { ok: false, error: res?.error || "Pas de réponse" });
    });
  } catch (err) {
    reply({ ok: false, error: String(err.message || err) }); // extension rechargée : page à recharger
  }
});
