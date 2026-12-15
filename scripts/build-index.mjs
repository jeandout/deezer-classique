#!/usr/bin/env node
// Construit la base des œuvres (index local d'Open Opus) en un seul fichier JSON,
// publié avec le site : l'application le charge en une requête au lieu
// d'interroger Open Opus compositeur par compositeur.
// Même forme que buildWorksIndex() dans extension-classique/bg-works.js.
// Usage : node scripts/build-index.mjs _site/data/works-index.json
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OO = process.env.OPENOPUS_URL || "https://api.openopus.org";
const out = process.argv[2] || "_site/data/works-index.json";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function oo(path) {
  for (let i = 0; i < 6; i++) {
    try {
      const res = await fetch(`${OO}${path}`, { headers: { Accept: "application/json" } });
      if (res.ok) return await res.json();
      if (res.status === 404) return {};
    } catch { /* réseau : on réessaie */ }
    await sleep(Math.min(30000, 2000 * 2 ** i));
  }
  throw new Error(`Open Opus injoignable : ${path}`);
}

const compactComposer = (c) => ({
  id: c.id, name: c.name, complete_name: c.complete_name, epoch: c.epoch || "",
  birth: (c.birth || "").slice(0, 4), death: (c.death || "").slice(0, 4), portrait: c.portrait || "",
});

const composers = ((await oo("/composer/list/name/all.json")).composers || []).map(compactComposer);
if (!composers.length) throw new Error("Liste des compositeurs vide");
const works = [];
let failed = 0;
for (const c of composers) {
  try {
    const d = await oo(`/work/list/composer/${c.id}/genre/all.json`);
    for (const w of d.works || []) works.push({
      id: w.id, title: w.title, subtitle: w.subtitle || "", genre: w.genre || "",
      popular: w.popular === "1", recommended: w.recommended === "1", c: c.id,
    });
  } catch { failed++; }
  await sleep(150);
}
// Trop de compositeurs manquants : on ne publie pas une base incomplète.
if (failed > composers.length * 0.05) throw new Error(`${failed} compositeurs sur ${composers.length} indisponibles`);
const index = { composers, works, t: Date.now() };
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(index));
console.log(`Base des œuvres : ${composers.length} compositeurs, ${works.length} œuvres (${failed} échecs) → ${out}`);
