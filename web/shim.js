// Application web : imitation des quelques fonctions Chrome utilisées par le
// code de l'extension, pour le faire tourner tel quel dans une page.
// - chrome.runtime : messages et « ports » entre l'interface et le moteur,
//   ici dans la même page (les messages sont copiés, comme dans Chrome) ;
// - chrome.storage.local : cache local, stocké dans IndexedDB ;
// - fetch vers api.deezer.com : passe par JSONP (l'API Deezer n'autorise pas
//   les requêtes directes depuis une page web) ;
// - importScripts : sans effet (les fichiers sont chargés par index.html).
// Avec l'extension Chrome installée (même version que le site), messages et ports
// partent vers l'extension (relais site-detect.js) : le site utilise alors son
// moteur et son cache, un seul cache pour les deux. Sinon, moteur et cache locaux.
(() => {
  const clone = (v) => (v === undefined ? v : structuredClone(v));
  const listeners = { message: [], connect: [] };

  // --- Stockage : IndexedDB (clé → valeur) ------------------------------------
  const dbReady = new Promise((resolve, reject) => {
    const req = indexedDB.open("deezer-classique", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("kv");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  async function run(mode, fn) {
    const db = await dbReady;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("kv", mode);
      const result = fn(tx.objectStore("kv"));
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }
  const storage = {
    local: {
      async get(keys) {
        const list = keys == null ? [] : Array.isArray(keys) ? keys : [keys];
        const reqs = await run("readonly", (st) => list.map((k) => [k, st.get(k)]));
        const out = {};
        for (const [k, r] of reqs) if (r.result !== undefined) out[k] = r.result;
        return out;
      },
      set: (obj) => run("readwrite", (st) => { for (const [k, v] of Object.entries(obj)) st.put(v, k); }),
      getKeys: async () => (await run("readonly", (st) => st.getAllKeys())).result,
      remove: (keys) => run("readwrite", (st) => { for (const k of [].concat(keys)) st.delete(k); }),
    },
  };

  // --- Messages et ports ---------------------------------------------------------
  function makePort(name) {
    const port = {
      name, other: null, closed: false, msgL: [], discL: [],
      postMessage(m) {
        if (port.closed) return;
        const o = port.other, copy = clone(m);
        setTimeout(() => { if (!o.closed) o.msgL.forEach((f) => f(copy)); }, 0);
      },
      disconnect() {
        if (port.closed) return;
        port.closed = port.other.closed = true;
        const o = port.other;
        setTimeout(() => o.discL.forEach((f) => f()), 0);
      },
    };
    port.onMessage = { addListener: (f) => port.msgL.push(f) };
    port.onDisconnect = { addListener: (f) => port.discL.push(f) };
    return port;
  }

  // --- Relais vers l'extension -------------------------------------------------------
  const EXT_VERSION = "__EXT_VERSION__"; // version de l'extension publiée avec ce site (build-web.sh)
  const extVersion = document.documentElement.dataset.dzClassiqueExt || null;
  let useExt = !!extVersion && extVersion === EXT_VERSION;
  window.__dzExt = { version: extVersion, expected: EXT_VERSION, shared: useExt };
  const extPending = new Map(), extPorts = new Map();
  let extSeq = 0;
  const toExt = (m) => window.postMessage({ source: "dz-classique-site", ...m }, location.origin);
  addEventListener("message", (e) => {
    const m = e.data;
    if (e.source !== window || m?.source !== "dz-classique-ext") return;
    if (m.kind === "reply") { const f = extPending.get(m.rid); if (f) { extPending.delete(m.rid); f(m); } }
    else if (m.kind === "port-msg") extPorts.get(m.portId)?.deliver(m.msg);
    else if (m.kind === "port-disc") extPorts.get(m.portId)?.ended();
  });
  function extPort(name) {
    const portId = ++extSeq, msgL = [], discL = [];
    let closed = false;
    const port = {
      name,
      postMessage(msg) { if (!closed) toExt({ cmd: "port-post", portId, msg }); },
      disconnect() { if (closed) return; closed = true; extPorts.delete(portId); toExt({ cmd: "port-disc", portId }); },
      onMessage: { addListener: (f) => msgL.push(f) },
      onDisconnect: { addListener: (f) => discL.push(f) },
      deliver: (m) => { if (!closed) msgL.forEach((f) => f(m)); },
      ended: () => { if (closed) return; closed = true; extPorts.delete(portId); discL.forEach((f) => f()); },
    };
    extPorts.set(portId, port);
    toExt({ cmd: "connect", portId, name });
    return port;
  }

  const runtime = {
    lastError: undefined,
    onMessage: { addListener: (f) => listeners.message.push(f) },
    onConnect: { addListener: (f) => listeners.connect.push(f) },
    sendMessage(msg, cb) {
      if (useExt) {
        const rid = ++extSeq;
        extPending.set(rid, (r) => {
          if (!r.error) return cb && cb(r.res);
          // Extension injoignable (rechargée, désactivée) : on repasse en local.
          console.warn("[Classique] extension injoignable, moteur local :", r.error);
          useExt = window.__dzExt.shared = false;
          localSend(msg, cb);
        });
        return toExt({ cmd: "send", rid, msg });
      }
      localSend(msg, cb);
    },
    connect({ name }) {
      if (useExt) return extPort(name);
      return localConnect(name);
    },
  };
  function localSend(msg, cb) {
      let answered = false;
      const respond = (r) => { if (!answered) { answered = true; const c = clone(r); setTimeout(() => cb && cb(c), 0); } };
      const copy = clone(msg);
      setTimeout(() => { for (const f of listeners.message) f(copy, {}, respond); }, 0);
  }
  function localConnect(name) {
      const a = makePort(name), b = makePort(name);
      a.other = b; b.other = a;
      setTimeout(() => listeners.connect.forEach((f) => f(b)), 0);
      return a;
  }

  const shim = {
    runtime, storage,
    declarativeNetRequest: { updateSessionRules: async () => {} },
    action: { onClicked: { addListener() {} } },
    tabs: {},
  };
  Object.defineProperty(window, "chrome", { value: shim, configurable: true, writable: true });
  window.importScripts = () => {};

  // --- API Deezer via JSONP --------------------------------------------------------
  const realFetch = window.fetch.bind(window);
  let seq = 0;
  function jsonp(url) {
    return new Promise((resolve) => {
      const cb = `__dzcb${Date.now().toString(36)}${seq++}`;
      url.searchParams.set("output", "jsonp");
      url.searchParams.set("callback", cb);
      const script = document.createElement("script");
      const timer = setTimeout(() => finish(new Response("", { status: 504 })), 20000);
      function finish(res) {
        clearTimeout(timer);
        delete window[cb];
        script.remove();
        resolve(res);
      }
      window[cb] = (data) => finish(new Response(JSON.stringify(data), { status: 200, headers: { "content-type": "application/json" } }));
      script.onerror = () => finish(new Response("", { status: 503 }));
      script.src = url.toString();
      document.head.append(script);
    });
  }
  window.fetch = (input, init) => {
    const url = new URL(String(input instanceof Request ? input.url : input), location.href);
    return url.host === "api.deezer.com" ? jsonp(url) : realFetch(input, init);
  };
})();
