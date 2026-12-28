// Service worker de Deezer Classique : briques communes (files d'attente à
// débit limité, requêtes avec reprise, cache local), puis le mode Œuvres
// (bg-works.js).

const MB = "https://musicbrainz.org/ws/2";
const DZ = "https://api.deezer.com";
const USER_AGENT = "DeezerClassique/0.10 (extension personnelle)";

const DAY = 24 * 3600 * 1000;
const TTL = {};

// --- User-Agent pour MusicBrainz -------------------------------------------
// MusicBrainz demande un User-Agent identifiant l'application. Un fetch() ne
// peut pas le modifier : règle declarativeNetRequest limitée aux requêtes de
// l'extension elle-même (tabId -1).
chrome.declarativeNetRequest.updateSessionRules({
  removeRuleIds: [1],
  addRules: [{
    id: 1,
    priority: 1,
    action: { type: "modifyHeaders", requestHeaders: [{ header: "User-Agent", operation: "set", value: USER_AGENT }] },
    condition: { requestDomains: ["musicbrainz.org"], tabIds: [-1] },
  }],
}).catch((e) => console.warn("Règle User-Agent non installée", e));

// --- Files d'attente à débit limité ----------------------------------------
// Deux niveaux : les requêtes « urgentes » (action directe de l'utilisateur)
// passent devant les traitements en masse. Quand le serveur signale une
// surcharge, le rythme ralentit pendant une minute et toute la file s'arrête
// le temps de l'attente : sinon les autres requêtes continuent de partir,
// sont refusées à leur tour et entretiennent le refus (MusicBrainz compte le
// débit par adresse IP et refuse tout tant qu'il reste trop élevé).
function makeQueue(baseMs) {
  const high = [], low = [];
  let last = 0, timer = null, interval = baseMs, slowUntil = 0, pausedUntil = 0;
  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(tick, Math.max(0, last + interval - Date.now(), pausedUntil - Date.now()));
  };
  function tick() {
    timer = null;
    if (interval !== baseMs && Date.now() > slowUntil) interval = baseMs;
    if (!high.length && !low.length) return;
    if (Date.now() < pausedUntil) return arm();
    const job = high.shift() || low.shift();
    last = Date.now();
    Promise.resolve().then(job.fn).then(job.resolve, job.reject);
    if (high.length || low.length) arm();
  }
  const enqueue = (fn, urgent = false) => new Promise((resolve, reject) => {
    (urgent ? high : low).push({ fn, resolve, reject });
    if (!timer) arm();
  });
  enqueue.slowDown = () => {
    interval = Math.min(baseMs * 4, Math.round(interval * 1.5));
    slowUntil = Date.now() + 60000;
  };
  enqueue.pause = (ms) => {
    pausedUntil = Math.max(pausedUntil, Date.now() + ms);
    if (timer) arm();
  };
  return enqueue;
}
// Pages à prévenir quand MusicBrainz fait attendre (refus, nouvel essai plus tard).
const mbWaitListeners = new Set();
const mbQueue = makeQueue(1100); // MusicBrainz : 1 requête / seconde
const dzQueue = makeQueue(110);  // Deezer : 50 requêtes / 5 secondes

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const RETRY_STATUS = new Set([429, 502, 503, 504]);

// Jusqu'à 6 tentatives, avec des attentes croissantes (2, 4, 8, 16, 30 s)
// ou celle indiquée par le serveur (Retry-After).
async function getJson(queue, url, urgent = false, tries = 6) {
  let why = "";
  for (let i = 0; i < tries; i++) {
    const backoff = Math.min(30000, 2000 * 2 ** i);
    let res;
    try {
      res = await queue(() => fetch(url, { headers: { Accept: "application/json" } }), urgent);
    } catch (e) {
      why = "erreur réseau";
      await sleep(backoff);
      continue;
    }
    if (RETRY_STATUS.has(res.status)) {
      why = `HTTP ${res.status}`;
      queue.slowDown();
      const retryAfter = Number(res.headers.get("Retry-After"));
      const wait = retryAfter > 0 ? retryAfter * 1000 : backoff;
      queue.pause(wait);
      if (queue === mbQueue) for (const f of mbWaitListeners) f(Date.now() + wait);
      await sleep(wait);
      continue;
    }
    if (!res.ok && res.status !== 404) throw new Error(`${new URL(url).host} a répondu HTTP ${res.status}`);
    const data = await res.json();
    // Deezer renvoie 200 avec {error:{code:4}} quand le quota est dépassé.
    if (data && data.error && data.error.code === 4) {
      why = "quota Deezer dépassé";
      queue.slowDown();
      await sleep(backoff);
      continue;
    }
    return data;
  }
  throw new Error(`${new URL(url).host} est surchargé et refuse les requêtes pour le moment (${why}).`);
}
const mb = (path, urgent) => getJson(mbQueue, `${MB}${path}${path.includes("?") ? "&" : "?"}fmt=json`, urgent);
const dz = (path, urgent) => getJson(dzQueue, `${DZ}${path}`, urgent);

// --- Cache ------------------------------------------------------------------
// Open Opus et MusicBrainz : gardés d'une visite à l'autre (chrome.storage.local).
// Deezer : ses conditions interdisent toute copie locale. Ses réponses, et ce
// qu'on en tire, restent en mémoire vive : le temps de la page sur le site,
// jusqu'à la fermeture du navigateur dans l'extension (chrome.storage.session).
// Toute nouvelle clé tirée de Deezer doit être ajoutée ici.
const DEEZER_KEY = /^(?:dzA\d*|ws\d*|art|artcat|m|upc|dzas|isrcOf):/;
const memory = new Map();
const volatile = chrome.storage.session || {
  get: async (key) => (memory.has(key) ? { [key]: structuredClone(memory.get(key)) } : {}),
  set: async (obj) => { for (const [k, v] of Object.entries(obj)) memory.set(k, structuredClone(v)); },
};
// Entrée brute { v, t }, sans contrôle d'âge.
const cacheEntry = async (key) => (await (DEEZER_KEY.test(key) ? volatile : chrome.storage.local).get(key))[key];
async function cacheGet(key, ttl) {
  const o = await cacheEntry(key);
  if (!o) return undefined;
  if (ttl && Date.now() - o.t > ttl) return undefined;
  return o.v;
}
async function cacheSet(key, v) {
  const entry = { [key]: { v, t: Date.now() } };
  if (!DEEZER_KEY.test(key)) return chrome.storage.local.set(entry);
  // Mémoire pleine (10 Mo dans l'extension) : on la vide et on repart.
  try { await volatile.set(entry); } catch { await volatile.clear?.().catch(() => {}); }
}
// Une fois par appareil : effacer les réponses de Deezer gardées par les versions précédentes.
(async () => {
  const local = chrome.storage.local;
  if ((await local.get("deezerPurge")).deezerPurge) return;
  const keys = local.getKeys ? await local.getKeys() : Object.keys(await local.get(null));
  const old = keys.filter((k) => DEEZER_KEY.test(k));
  if (old.length) await local.remove(old);
  await local.set({ deezerPurge: 1 });
})().catch((e) => console.warn("Anciennes réponses de Deezer non effacées", e));
async function cached(key, ttl, fn) {
  const c = await cacheGet(key, ttl);
  if (c !== undefined) return c;
  const v = await fn();
  await cacheSet(key, v);
  return v;
}

// --- Normalisation de textes -------------------------------------------------
function norm(s) {
  return (s || "")
    .replace(/\b(?:n\s*[°º]|nr\.?|no\.?|num\.?)\s*(?=\d)/gi, "no ") // n° 5, Nr. 5, No.5 -> no 5
    .normalize("NFD").replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// --- Mode Œuvres -------------------------------------------------------------
importScripts("bg-works.js", "bg-labels.js");

// --- Écouter depuis le site Classique ------------------------------------------
// ▶ sur le site (application web) : le titre est envoyé à l'onglet deezer.com
// déjà ouvert (le plus récent), qui le lance dans son lecteur ; sans onglet
// Deezer, on en ouvre un en arrière-plan. On reste sur le site.
async function deezerTab(albumId) {
  const tabs = await chrome.tabs.query({ url: "https://www.deezer.com/*" });
  if (tabs.length) return tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0];
  return chrome.tabs.create({ url: `https://www.deezer.com/fr/album/${albumId}`, active: false });
}
async function playInDeezer({ albumId, trackId }) {
  const tab = await deezerTab(albumId);
  // Le panneau (content.js) répond dès qu'il est chargé ; dans un onglet qui
  // vient de s'ouvrir, on réessaie le temps que la page arrive.
  const t0 = Date.now();
  for (;;) {
    try {
      const res = await chrome.tabs.sendMessage(tab.id, { type: "play", albumId, trackId });
      if (res?.ok) return { tabId: tab.id };
      throw new Error(res?.error || "Lecture impossible");
    } catch (e) {
      const notReady = /Receiving end does not exist|Could not establish connection/.test(String(e.message));
      if (!notReady || Date.now() - t0 > 20000) throw e;
      await sleep(500);
    }
  }
}

// --- Télécommande du site ------------------------------------------------------
// L'onglet Deezer envoie l'état de son lecteur ; on le transmet aux onglets du
// site Classique. Les commandes du site vont à l'onglet Deezer qui joue.
const SITE_URLS = ["https://classique.jeandoutrebente.fr/*", "https://jeandout.github.io/*"];
let player = { state: null, tabId: null };
async function onPlayerState(msg, sender) {
  player = { state: msg.state, tabId: sender?.tab?.id ?? player.tabId };
  const tabs = await chrome.tabs.query({ url: SITE_URLS });
  for (const t of tabs) chrome.tabs.sendMessage(t.id, { type: "playerState", state: msg.state }).catch(() => {});
}
async function playerTabId() {
  if (player.tabId != null) {
    try { await chrome.tabs.get(player.tabId); return player.tabId; } catch { player.tabId = null; }
  }
  const tabs = await chrome.tabs.query({ url: "https://www.deezer.com/*" });
  return tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0]?.id ?? null;
}
async function playerControl(msg) {
  const id = await playerTabId();
  if (id == null) throw new Error("Aucun onglet Deezer ouvert");
  await chrome.tabs.sendMessage(id, { type: "control", action: msg.action, value: msg.value });
}
async function getPlayerState() {
  const id = await playerTabId();
  if (id == null) return null;
  chrome.tabs.sendMessage(id, { type: "requestState" }).catch(() => {});
  return player.state;
}

// --- Messages depuis le panneau ----------------------------------------------
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  const handlers = {
    ...worksHandlers,
    ...labelsHandlers,
    playInDeezer: (m) => playInDeezer(m),
    playerState: (m) => onPlayerState(m, _sender),
    playerControl: (m) => playerControl(m),
    getPlayerState: () => getPlayerState(),
    getPrefs: async () => (await chrome.storage.local.get("prefs")).prefs || {},
    setPrefs: async () => {
      const prefs = { ...((await chrome.storage.local.get("prefs")).prefs || {}), ...msg.prefs };
      await chrome.storage.local.set({ prefs });
      return prefs;
    },
  };
  const h = handlers[msg?.type];
  if (!h) return false;
  Promise.resolve(h(msg))
    .then((data) => sendResponse({ ok: true, data }))
    .catch((e) => sendResponse({ ok: false, error: String(e.message || e) }));
  return true; // réponse asynchrone
});

// Clic sur l'icône : ouvre/ferme le panneau, ou ouvre Deezer.
chrome.action.onClicked.addListener(async (tab) => {
  if (tab.url && tab.url.startsWith("https://www.deezer.com/")) {
    chrome.tabs.sendMessage(tab.id, { type: "toggle" }).catch(() => {});
  } else {
    chrome.tabs.create({ url: "https://www.deezer.com/" });
  }
});
