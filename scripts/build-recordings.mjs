#!/usr/bin/env node
// Construit la base des enregistrements : un fichier par label, à partir des
// données principales de MusicBrainz (domaine public, CC0), rattachées aux
// œuvres d'Open Opus (works-index.json).
//
// Usage : node scripts/build-recordings.mjs <works-index.json> <dossier> [label…]
//   Le dossier peut déjà contenir la version précédente : un label qui échoue,
//   ou que le temps imparti ne permet pas de relire, garde son ancien fichier.
//   MAX_MINUTES : temps imparti (300 par défaut).
//   MB_PAGES    : dossier des pages lues. Un label trop long pour une exécution
//                 reprend à la suivante ; ses pages sont effacées une fois son fichier écrit.
//   MIN_AGE_DAYS : sans label demandé, ne relit que les fichiers plus vieux que cela.
//
// Règles de MusicBrainz (https://musicbrainz.org/doc/MusicBrainz_API) : au plus
// un appel par seconde pour toute l'application, et un contact dans le
// User-Agent. Donc une seule lecture à la fois, sans jamais paralléliser.
//
// Aucune donnée de Deezer ici : ses conditions interdisent d'en tirer une base.
//
// Format (v1), index.json :
//   { v, t, labels: [{ id, name, n, file, sub, t }], performers: [[nom, n]] }
// <label>.json :
//   { v, t, label, name, sub: [noms], people: [noms], roles: [[type, libellé]], recs }
//   type : c chef, o orchestre, e ensemble, h chœur, s soliste, v voix, i non précisé
//   rec : [œuvre Open Opus, [[personne, rôle]…], année d'enregistrement ou 0,
//          durée en s, live 0/1 (0 = non signalé), lieu, titre d'album,
//          année de parution ou 0, code-barres, ISRC de la première piste,
//          index du sous-label, nombre d'éditions]
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { gunzipSync, gzipSync } from "node:zlib";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const [indexFile, outDir, ...only] = process.argv.slice(2);
if (!indexFile || !outDir) {
  console.error("Usage : node scripts/build-recordings.mjs <works-index.json> <dossier> [label…]");
  process.exit(2);
}
const VERSION = 1;
const DEADLINE = Date.now() + Number(process.env.MAX_MINUTES || 300) * 60000;
const PAGES = process.env.MB_PAGES || "";
const PAGES_MAX_AGE = 10 * 86400000;
const MIN_AGE = Number(process.env.MIN_AGE_DAYS || 0) * 86400000;
// Node n'attend que 250 ms par adresse avant d'abandonner la connexion : trop court ici.
setDefaultAutoSelectFamilyAttemptTimeout(5000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Lecture de MusicBrainz ------------------------------------------------------
const MB = "https://musicbrainz.org/ws/2";
const USER_AGENT = "DeezerClassique-base/1.0 (https://github.com/jeandout/deezer-classique)";
const MIN_INTERVAL = 1200;
let lastCall = 0;
// Connexion impossible : MusicBrainz est injoignable, la page demandée n'y est pour rien.
const UNREACHABLE = /ETIMEDOUT|ECONNREFUSED|ENETUNREACH|EHOSTUNREACH|EAI_AGAIN|ENOTFOUND|UND_ERR_CONNECT_TIMEOUT/;

async function mb(path) {
  let why = "", broken = 0;
  for (let i = 0; i < 15; i++) {
    await sleep(Math.max(0, lastCall + MIN_INTERVAL - Date.now()));
    lastCall = Date.now();
    try {
      const res = await fetch(`${MB}${path}&fmt=json`, {
        headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
        signal: AbortSignal.timeout(90000),
      });
      if (res.ok) return await res.json();
      why = `HTTP ${res.status}`;
      if (res.status === 400 || res.status === 404) break;
      if (res.status !== 503) broken++; // 503 : serveur occupé, la page n'y est pour rien
    } catch (e) {
      why = [e.message || e, e.cause?.code || e.cause?.message].filter(Boolean).join(", ");
      if (!UNREACHABLE.test(why)) broken++;
    }
    if (broken >= 3 || Date.now() > DEADLINE) break;
    await sleep(Math.min(60000, 2000 * 2 ** i));
  }
  const err = new Error(`MusicBrainz : ${why} (${path.slice(0, 80)})`);
  err.tooBig = broken >= 3;
  throw err;
}

const INC = ["recordings", "isrcs", "artist-credits", "labels", "artist-rels", "place-rels",
  "work-rels", "recording-level-rels", "work-level-rels"].join("+");

// Toutes les éditions d'un label (by = label) ou d'un artiste (by = artist, ou
// track_artist pour les anthologies). Une page compte au plus 500 pistes :
// on avance du nombre d'éditions vraiment reçues. Certaines pages échouent toujours
// à 100 éditions et passent avec moins : on réduit, puis on revient peu à peu à 100.
// Une édition illisible même seule est sautée, dans la limite de MAX_SKIPPED.
const MAX_SKIPPED = 5;
async function* releasesOf(by, mbid, prefix = "") {
  let offset = 0, total = 1, limit = 100, skipped = 0;
  while (offset < total) {
    if (Date.now() > DEADLINE) throw Object.assign(new Error("temps imparti écoulé, suite à la prochaine exécution"), { paused: true });
    const page = PAGES && join(PAGES, `${prefix}${mbid}-${String(offset).padStart(6, "0")}.json.gz`);
    let d = page && existsSync(page) ? JSON.parse(gunzipSync(readFileSync(page))) : null;
    if (!d || Date.now() - (d.t || 0) > PAGES_MAX_AGE) {
      let r;
      try {
        r = await mb(`/release?${by}=${mbid}&limit=${limit}&offset=${offset}&inc=${INC}`);
      } catch (e) {
        if (!e.tooBig || Date.now() > DEADLINE) throw e;
        if (limit > 1) limit = Math.floor(limit / 4) || 1;
        else if (offset > 0 && skipped < MAX_SKIPPED) { skipped++; offset++; }
        else throw e;
        console.log(`${e.message} : reprise à ${offset}, par ${limit}`);
        continue;
      }
      limit = Math.min(100, limit * 2);
      d = { t: Date.now(), total: r["release-count"] || 0, releases: r.releases || [] };
      if (page) writeFileSync(page, gzipSync(JSON.stringify(d)));
    }
    total = d.total;
    if (!d.releases.length) break;
    yield* d.releases;
    offset += d.releases.length;
  }
  if (offset < total) throw new Error(`${offset} éditions reçues sur ${total}`);
}

// --- Rattachement aux œuvres d'Open Opus --------------------------------------------
// Les règles de lecture des titres sont celles de l'application : on charge ses
// fichiers dans un contexte à part, avec un faux objet « chrome ».
function appFunctions() {
  const stub = new Proxy(function () {}, {
    get: (_t, k) => (k === Symbol.toPrimitive ? () => "" : k === "then" ? undefined : stub),
    apply: () => stub,
  });
  const ctx = vm.createContext({ chrome: stub, self: {}, location: { protocol: "node:" }, importScripts() {}, console, setTimeout, clearTimeout, fetch, URL });
  for (const f of ["background.js", "bg-works.js"]) {
    vm.runInContext(readFileSync(join(ROOT, "extension-classique", f), "utf8"), ctx, { filename: f });
  }
  return vm.runInContext("({ norm, workSignature, matchesWork })", ctx);
}
const { norm, workSignature, matchesWork } = appFunctions();

const index = JSON.parse(readFileSync(indexFile, "utf8"));
const composersByLast = new Map();
for (const c of index.composers) {
  const last = norm(c.name).split(" ").pop();
  if (!composersByLast.has(last)) composersByLast.set(last, []);
  composersByLast.get(last).push(c);
}
const worksByComposer = new Map();
for (const w of index.works) {
  if (!worksByComposer.has(w.c)) worksByComposer.set(w.c, []);
  worksByComposer.get(w.c).push({ w, sig: workSignature(w.title) });
}

function composerOf(artist) {
  const last = norm((artist["sort-name"] || artist.name).split(",")[0]).split(" ").pop();
  // Le prénom départage les familles : les Bach, les Strauss, les Couperin…
  const first = norm((artist["sort-name"] || "").split(",")[1] || artist.name).split(" ").filter(Boolean);
  return (composersByLast.get(last) || []).find((c) => {
    const full = norm(c.complete_name).split(" ");
    return first.length && full.some((t) => t.slice(0, 3) === first[0].slice(0, 3));
  }) || null;
}

// Numéros en deux parties, que la signature ne retient qu'à moitié :
// « TWV 51:C1 » n'est pas « TWV 51:c2 ».
const fullNumber = (t) => ((t.match(/\b(?:TWV|Hob)[. ]*([0-9IVXa-z]+ ?: ?[A-Za-z]*\d+)/i) || [])[1] || "").replace(/\s/g, "");
const leadingCount = (t) => (t.match(/^(\d+)\s/) || [])[1] || "";
// Numéros que la signature ne sait pas lire : la ressemblance des mots ne suffit plus.
const UNREAD_NUMBER = /\b(?:Anh\b|HUL ?\d|deest\b)/i;

function plausible({ w, sig }, title) {
  const a = fullNumber(title), b = fullNumber(w.title);
  if (a && b && a !== b) return false;
  if (sig.catalog) {
    const number = sig.catalog.split(" ")[1];
    const sameNumber = new RegExp(`(?:^|[^\\d])${number}(?:[^\\d]|$)`).test(title);
    if (!sameNumber) {
      if (UNREAD_NUMBER.test(title)) return false;
      const x = leadingCount(title), y = leadingCount(w.title);
      if (x && y && x !== y) return false; // « 4 Lieder » n'est pas « 2 Lieder »
    }
  }
  return true;
}

const matchMemo = new Map();
function findWork(composer, titles) {
  const key = `${composer.id}|${titles.join("|")}`;
  if (matchMemo.has(key)) return matchMemo.get(key);
  let found = null;
  for (const t of titles) {
    const hits = (worksByComposer.get(composer.id) || [])
      .filter((x) => matchesWork(x.sig, t) && titles.every((u) => plausible(x, u)));
    if (!hits.length) continue;
    hits.sort((a, b) => (b.sig.catalog ? 1 : 0) - (a.sig.catalog ? 1 : 0));
    found = hits[0].w;
    break;
  }
  matchMemo.set(key, found);
  return found;
}

// Œuvre d'une piste : l'œuvre entière si la piste est un mouvement.
function workOf(recording) {
  const w = (recording.relations || []).find((r) => r.type === "performance" && r.work)?.work;
  if (!w) return null;
  const author = (w.relations || []).find((r) => r.type === "composer" && r.artist)?.artist;
  const composer = author && composerOf(author);
  if (!composer) return null;
  const parent = (w.relations || []).find((r) => r.type === "parts" && r.direction === "backward" && r.work)?.work;
  return findWork(composer, parent ? [parent.title, w.title] : [w.title]);
}

// --- Interprètes --------------------------------------------------------------------
const FR = {
  piano: "piano", "grand piano": "piano", fortepiano: "pianoforte", harpsichord: "clavecin", clavichord: "clavicorde",
  organ: "orgue", "pipe organ": "orgue", "chamber organ": "orgue", harmonium: "harmonium", celesta: "célesta",
  violin: "violon", "baroque violin": "violon", viola: "alto", "viola d'amore": "viole d'amour", cello: "violoncelle", "baroque cello": "violoncelle",
  "double bass": "contrebasse", violone: "violone", "viola da gamba": "viole de gambe", viol: "viole de gambe",
  flute: "flûte", "transverse flute": "flûte", piccolo: "piccolo", recorder: "flûte à bec", oboe: "hautbois", "oboe d'amore": "hautbois d'amour",
  "english horn": "cor anglais", clarinet: "clarinette", "bass clarinet": "clarinette basse", "basset horn": "cor de basset", "basset clarinet": "clarinette de basset",
  bassoon: "basson", contrabassoon: "contrebasson", saxophone: "saxophone", "alto saxophone": "saxophone", horn: "cor", "natural horn": "cor",
  "French horn": "cor", "Wiener Horn": "cor", "E-flat clarinet": "clarinette", "alto flute": "flûte",
  "soprano recorder": "flûte à bec", "sopranino recorder": "flûte à bec", "treble recorder / alto recorder": "flûte à bec", "tenor recorder / alto recorder": "flûte à bec", "tenor recorder": "flûte à bec", "bass recorder": "flûte à bec",
  "soprano saxophone": "saxophone", "tenor saxophone": "saxophone", "baritone saxophone": "saxophone",
  "tenor trombone": "trombone", "bass trombone": "trombone", "bass viol": "viole de gambe", "tenor viol": "viole de gambe", "treble viol": "viole de gambe",
  accordion: "accordéon", vibraphone: "vibraphone", cymbal: "cymbales",
  trumpet: "trompette", "natural trumpet": "trompette", cornett: "cornet à bouquin", trombone: "trombone", tuba: "tuba",
  guitar: "guitare", "classical guitar": "guitare", "baroque guitar": "guitare", lute: "luth", archlute: "archiluth", theorbo: "théorbe", mandolin: "mandoline", harp: "harpe",
  percussion: "percussions", timpani: "timbales", "ondes martenot": "ondes Martenot",
  "string quartet": "quatuor à cordes", "piano trio": "trio avec piano", "string trio": "trio à cordes", "wind quintet": "quintette à vent", strings: "cordes", "viol consort": "ensemble de violes", brass: "cuivres", "wind instruments": "vents", orchestra: "orchestre",
  "soprano vocals": "soprano", "mezzo-soprano vocals": "mezzo-soprano", "contralto vocals": "contralto", "alto vocals": "alto (voix)",
  "countertenor vocals": "contre-ténor", "tenor vocals": "ténor", "baritone vocals": "baryton", "bass-baritone vocals": "baryton-basse", "bass vocals": "basse",
  "treble vocals": "voix d'enfant", "choir vocals": "chœur", "spoken vocals": "récitant",
};
const ENSEMBLES = new Set(["string quartet", "piano trio", "string trio", "wind quintet", "strings"]);
const NOT_ROLES = new Set(["solo", "guest", "additional", "minor"]);

function rolesOf(rel) {
  const names = (rel.attributes || []).filter((a) => !NOT_ROLES.has(a));
  const group = rel.artist?.type && rel.artist.type !== "Person" && rel.artist.type !== "Character";
  switch (rel.type) {
    case "conductor": return [["c", "chef d'orchestre"]];
    case "chorus master": return [["c", "chef de chœur"]];
    case "performing orchestra": return [["o", "orchestre"]];
    case "performer":
      if (rel.artist?.type === "Orchestra") return [["o", "orchestre"]];
      if (rel.artist?.type === "Choir") return [["h", "chœur"]];
      return [group ? ["e", "ensemble"] : ["i", ""]];
    case "instrument":
      if (!names.length) return [group ? ["e", "ensemble"] : ["i", ""]];
      return names.map((n) => [n === "orchestra" ? "o" : ENSEMBLES.has(n) ? "e" : group ? "e" : "s", FR[n] || n]);
    case "vocal":
      if (!names.length) return [group ? ["h", "chœur"] : ["v", "voix"]];
      return names.map((n) => [n === "choir vocals" || group ? "h" : "v", FR[n] || n.replace(/ vocals$/, "")]);
    default: return [];
  }
}

const latinName = (a) => {
  if (/[A-Za-z]/.test(a.name)) return a.name;
  const m = (a["sort-name"] || a.name).match(/^([^,]+),\s*(.+)$/);
  return m ? `${m[2]} ${m[1]}` : a["sort-name"] || a.name;
};
const year = (s) => Number((s || "").slice(0, 4)) || 0;

// --- Un label ------------------------------------------------------------------------
// labels.json : « mb » liste les labels MusicBrainz lus en entier. « via » sert aux
// labels surtout pop (Epic, CBS…) : seules y sont lues les éditions des artistes cités.
async function* editionsOf(id, { mb: ids, via }) {
  for (const [mbid, subName] of Object.entries(ids)) {
    for await (const r of releasesOf("label", mbid)) yield [r, subName];
  }
  for (const artist of Object.keys(via?.artists || {})) for (const by of ["artist", "track_artist"]) {
    for await (const r of releasesOf(by, artist, `${id}-${by}-`)) {
      const hit = (r["label-info"] || []).find((x) => via.mb[x.label?.id]);
      if (hit) yield [r, via.mb[hit.label.id]];
    }
  }
}

async function buildLabel(id, group) {
  const { name } = group;
  const sub = [...new Set([...Object.values(group.mb), ...Object.values(group.via?.mb || {})])];
  const groups = [], byRecording = new Map(), seen = new Set();
  let releases = 0;
  for await (const [r, subName] of editionsOf(id, group)) {
    if (seen.has(r.id)) continue; // édition commune à deux sous-labels
    seen.add(r.id);
    releases++;
    const works = new Map();
    for (const m of r.media || []) for (const t of m.tracks || []) {
      const x = t.recording;
      const w = x && workOf(x);
      if (!w) continue;
      if (!works.has(w.id)) works.set(w.id, { w, tracks: new Map() });
      works.get(w.id).tracks.set(x.id, x);
    }
    for (const { w, tracks } of works.values()) {
      const list = [...tracks.values()];
      const people = new Map();
      const addRels = (rels) => {
        for (const y of rels || []) if (y.artist) for (const [type, label] of rolesOf(y)) {
          const n = latinName(y.artist);
          people.set(`${n}|${type}|${label}`, [n, type, label]);
        }
      };
      for (const x of list) addRels(x.relations);
      // Crédits de l'album entier, puis simple nom affiché, si la piste n'en a pas.
      if (!people.size) addRels(r.relations);
      if (!people.size) for (const a of list[0]["artist-credit"] || []) {
        if (a.artist && !composerOf(a.artist)) people.set(a.name, [latinName(a.artist), "i", ""]);
      }
      // « Violon » et « non précisé » pour la même personne : on garde le violon.
      const named = new Set([...people.values()].filter((p) => p[1] !== "i").map((p) => p[0]));
      const credits = [...people.values()].filter((p) => p[1] !== "i" || !named.has(p[0]));
      const rels = list.flatMap((x) => x.relations || []);
      const entry = {
        w: w.id, n: list.length, credits,
        year: year(rels.find((y) => y.begin && (y.place || y.type === "performance" || rolesOf(y).length))?.begin),
        sec: Math.round(list.reduce((s, x) => s + (x.length || 0), 0) / 1000),
        live: rels.some((y) => y.type === "performance" && (y.attributes || []).includes("live")) ? 1 : 0,
        place: rels.find((y) => y.type === "recorded at" && y.place)?.place.name || "",
        album: r.title, released: year(r.date), upc: (r.barcode || "").trim(),
        isrc: list.find((x) => x.isrcs?.length)?.isrcs[0] || "", sub: sub.indexOf(subName),
      };
      // Même interprétation rééditée (au moins une piste commune) : une seule ligne,
      // avec l'édition la plus complète, de préférence avec code-barres.
      const keys = list.map((x) => `${w.id}|${x.id}`);
      const known = keys.map((k) => byRecording.get(k)).find(Boolean);
      const g = known || { best: entry, editions: 0 };
      if (!known) groups.push(g);
      g.editions++;
      const better = entry.n - g.best.n || (entry.upc ? 1 : 0) - (g.best.upc ? 1 : 0);
      if (better > 0) g.best = entry;
      for (const k of keys) if (!byRecording.has(k)) byRecording.set(k, g);
    }
  }
  const table = () => {
    const ids_ = new Map();
    return { list: () => [...ids_.values()].map((x) => x.v), id: (key, v) => {
      if (!ids_.has(key)) ids_.set(key, { i: ids_.size, v });
      return ids_.get(key).i;
    } };
  };
  const people = table(), roles = table();
  const recs = groups.map(({ best: e, editions }) => [
    e.w, e.credits.map(([n, type, label]) => [people.id(n, n), roles.id(`${type}|${label}`, [type, label])]),
    e.year, e.sec, e.live, e.place, e.album, e.released, e.upc, e.isrc, e.sub, editions]);
  console.log(`${name} : ${releases} éditions, ${recs.length} enregistrements d'œuvres reconnues`);
  return { v: VERSION, t: Date.now(), label: id, name, sub, people: people.list(), roles: roles.list(), recs };
}

// --- Tous les labels --------------------------------------------------------------------
const config = JSON.parse(readFileSync(join(ROOT, "scripts", "labels.json"), "utf8"));
mkdirSync(outDir, { recursive: true });
if (PAGES) mkdirSync(PAGES, { recursive: true });
const readLabel = (id) => {
  try {
    const d = JSON.parse(readFileSync(join(outDir, `${id}.json`), "utf8"));
    return d.v === VERSION ? d : null;
  } catch { return null; }
};
// Un enregistrement par ligne : fichier lisible, sans peser une fois compressé.
const stringify = ({ recs, ...head }) => `${JSON.stringify(head).slice(0, -1)},"recs":[\n${recs.map((r) => JSON.stringify(r)).join(",\n")}\n]}\n`;

const wanted = Object.keys(config).filter((id) => (only.length ? only.includes(id) : Date.now() - (readLabel(id)?.t || 0) >= MIN_AGE));
// Les plus anciens d'abord : si le temps manque, ils passeront à leur tour la fois suivante.
wanted.sort((a, b) => (readLabel(a)?.t || 0) - (readLabel(b)?.t || 0));
let updated = 0, paused = 0;
for (const id of wanted) {
  try {
    const before = readLabel(id);
    const d = await buildLabel(id, config[id]);
    if (!d.recs.length || (before && d.recs.length < before.recs.length * 0.8)) {
      throw new Error(`${d.recs.length} enregistrements contre ${before?.recs.length || 0} avant`);
    }
    writeFileSync(join(outDir, `${id}.json`), stringify(d));
    updated++;
    if (PAGES) for (const f of readdirSync(PAGES)) {
      if (f.startsWith(`${id}-`) || Object.keys(config[id].mb).some((m) => f.startsWith(m))) rmSync(join(PAGES, f));
    }
  } catch (e) {
    if (e.paused) paused++;
    // « ::warning:: » : signalé sur la page de l'exécution GitHub, même si les autres réussissent.
    console.log(`::warning::${config[id].name} : ${readLabel(id) ? "ancien fichier conservé" : "aucun fichier"}, ${e.message}`);
  }
}

const labels = [], performers = new Map();
for (const id of Object.keys(config)) {
  const d = readLabel(id);
  if (!d) continue;
  labels.push({ id, name: d.name, n: d.recs.length, file: `${id}.json`, sub: d.sub, t: d.t });
  for (const r of d.recs) for (const p of new Set(r[1].map((x) => x[0]))) {
    performers.set(d.people[p], (performers.get(d.people[p]) || 0) + 1);
  }
}
if (!labels.length) {
  console.error("Aucun label : rien à publier.");
  process.exit(1);
}
writeFileSync(join(outDir, "index.json"), JSON.stringify({
  v: VERSION, t: Date.now(), labels,
  performers: [...performers].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
}));
console.log(`${updated} label(s) mis à jour, ${labels.length} au total, ${performers.size} interprètes`);
// Échec visible seulement si rien n'a pu être relu.
if (wanted.length && !updated && !paused) process.exit(1);
