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

// Cache unique : le site confie ses messages et ses « ports » au moteur de
// l'extension (shim.js côté site). Messages du site : { source: "dz-classique-site",
// cmd: "send" | "connect" | "port-post" | "port-disc", ... } ; réponses :
// { source: "dz-classique-ext", kind: "reply" | "port-msg" | "port-disc", ... }.
const toSite = (m) => window.postMessage({ source: "dz-classique-ext", ...m }, location.origin);
const ports = new Map();
window.addEventListener("message", (e) => {
  const m = e.data;
  if (e.source !== window || m?.source !== "dz-classique-site") return;
  try {
    if (m.cmd === "send") {
      chrome.runtime.sendMessage(m.msg, (res) => {
        const err = chrome.runtime.lastError?.message;
        toSite({ kind: "reply", rid: m.rid, res, error: err && !/message port closed/.test(err) ? err : undefined });
      });
    } else if (m.cmd === "connect") {
      const port = chrome.runtime.connect({ name: m.name });
      ports.set(m.portId, port);
      port.onMessage.addListener((msg) => toSite({ kind: "port-msg", portId: m.portId, msg }));
      port.onDisconnect.addListener(() => { ports.delete(m.portId); toSite({ kind: "port-disc", portId: m.portId }); });
    } else if (m.cmd === "port-post") {
      ports.get(m.portId)?.postMessage(m.msg);
    } else if (m.cmd === "port-disc") {
      ports.get(m.portId)?.disconnect();
      ports.delete(m.portId);
    }
  } catch (err) {
    // Extension rechargée ou désactivée : le site repasse sur son moteur local.
    if (m.cmd === "send") toSite({ kind: "reply", rid: m.rid, error: String(err.message || err) });
    else if (m.portId) toSite({ kind: "port-disc", portId: m.portId });
  }
});

// Télécommande : état du lecteur Deezer (depuis l'extension) → site ; commandes
// du site → extension. Site : { source: "dz-classique-site", cmd: "player-control",
// action, value } ou { cmd: "player-get" } ; vers le site : { kind: "player", state }.
chrome.runtime.onMessage.addListener((m) => {
  if (m?.type === "playerState") toSite({ kind: "player", state: m.state });
});
window.addEventListener("message", (e) => {
  const m = e.data;
  if (e.source !== window || m?.source !== "dz-classique-site") return;
  try {
    if (m.cmd === "player-control") chrome.runtime.sendMessage({ type: "playerControl", action: m.action, value: m.value }, () => void chrome.runtime.lastError);
    if (m.cmd === "player-get") chrome.runtime.sendMessage({ type: "getPlayerState" }, (res) => {
      if (!chrome.runtime.lastError && res?.ok && res.data) toSite({ kind: "player", state: res.data });
    });
  } catch {}
});
