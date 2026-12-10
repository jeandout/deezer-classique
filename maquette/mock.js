// Maquette commentable : remplace le réseau (Open Opus, Deezer, MusicBrainz)
// par des données d'exemple, et le stockage IndexedDB par un stockage en mémoire.
// Chargé juste après shim.js, uniquement dans la maquette (pas dans l'appli).
(() => {
  // --- Compositeurs et œuvres (extrait d'exemple, au format Open Opus) ----------
  const C = [
    [87, "Bach", "Johann Sebastian Bach", "Baroque", 1685, 1750, `
Keyboard|Goldberg Variations, BWV 988|pr
Keyboard|The Well-Tempered Clavier, Book 1, BWV 846-869|pr
Keyboard|Partita no. 2 in C minor, BWV 826|
Keyboard|Toccata and Fugue in D minor, BWV 565|p
Chamber|Cello Suite no. 1 in G major, BWV 1007|pr
Chamber|Partita for violin no. 2 in D minor, BWV 1004|pr
Chamber|Sonata for violin and harpsichord no. 4 in C minor, BWV 1017|
Orchestral|Brandenburg Concerto no. 3 in G major, BWV 1048|pr
Orchestral|Brandenburg Concerto no. 5 in D major, BWV 1050|p
Orchestral|Violin Concerto in A minor, BWV 1041|p
Orchestral|Concerto for 2 violins in D minor, BWV 1043|pr
Orchestral|Orchestral Suite no. 3 in D major, BWV 1068|p
Vocal|Mass in B minor, BWV 232|pr
Vocal|St Matthew Passion, BWV 244|pr
Vocal|Cantata \"Ich habe genug\", BWV 82|r
Vocal|Christmas Oratorio, BWV 248|p`],
    [145, "Vivaldi", "Antonio Vivaldi", "Baroque", 1678, 1741, `
Orchestral|The Four Seasons, op. 8 no. 1-4, RV 269, 315, 293, 297|pr
Orchestral|Concerto for 2 violins in A minor, op. 3 no. 8, RV 522|p
Orchestral|Cello Concerto in G minor, RV 531|
Orchestral|Mandolin Concerto in C major, RV 425|
Vocal|Gloria in D major, RV 589|pr
Vocal|Stabat Mater, RV 621|r
Stage|Orlando furioso, RV 728|`],
    [125, "Handel", "George Frideric Handel", "Baroque", 1685, 1759, `
Orchestral|Water Music, HWV 348-350|pr
Orchestral|Music for the Royal Fireworks, HWV 351|p
Orchestral|Organ Concerto in F major, op. 4 no. 4, HWV 292|
Keyboard|Suite in D minor, HWV 437|
Vocal|Messiah, HWV 56|pr
Stage|Giulio Cesare in Egitto, HWV 17|r
Stage|Rinaldo, HWV 7|`],
    [141, "Rameau", "Jean-Philippe Rameau", "Baroque", 1683, 1764, `
Keyboard|Nouvelles suites de pièces de clavecin|r
Keyboard|Pièces de clavecin en concerts|
Stage|Les Indes galantes|pr
Stage|Hippolyte et Aricie|
Stage|Castor et Pollux|`],
    [196, "Mozart", "Wolfgang Amadeus Mozart", "Classical", 1756, 1791, `
Orchestral|Symphony no. 40 in G minor, K. 550|pr
Orchestral|Symphony no. 41 in C major, K. 551 \"Jupiter\"|pr
Orchestral|Piano Concerto no. 20 in D minor, K. 466|pr
Orchestral|Piano Concerto no. 21 in C major, K. 467|p
Orchestral|Piano Concerto no. 23 in A major, K. 488|pr
Orchestral|Clarinet Concerto in A major, K. 622|pr
Orchestral|Violin Concerto no. 5 in A major, K. 219|p
Orchestral|Eine kleine Nachtmusik, K. 525|p
Chamber|Clarinet Quintet in A major, K. 581|pr
Chamber|String Quartet no. 19 in C major, K. 465 \"Dissonance\"|r
Keyboard|Piano Sonata no. 11 in A major, K. 331|p
Keyboard|Piano Sonata no. 16 in C major, K. 545|
Vocal|Requiem in D minor, K. 626|pr
Vocal|Great Mass in C minor, K. 427|r
Stage|Don Giovanni, K. 527|pr
Stage|The Magic Flute, K. 620|pr
Stage|The Marriage of Figaro, K. 492|pr`],
    [80, "Haydn", "Joseph Haydn", "Classical", 1732, 1809, `
Orchestral|Symphony no. 94 in G major \"Surprise\", Hob. I:94|p
Orchestral|Symphony no. 104 in D major \"London\", Hob. I:104|pr
Orchestral|Trumpet Concerto in E-flat major, Hob. VIIe:1|pr
Orchestral|Cello Concerto no. 1 in C major, Hob. VIIb:1|r
Chamber|String Quartet in C major, op. 76 no. 3 \"Emperor\"|pr
Keyboard|Piano Sonata in E-flat major, Hob. XVI:52|
Vocal|The Creation, Hob. XXI:2|pr`],
    [41, "Beethoven", "Ludwig van Beethoven", "Early Romantic", 1770, 1827, `
Orchestral|Symphony no. 3 in E-flat major, op. 55 \"Eroica\"|pr
Orchestral|Symphony no. 5 in C minor, op. 67|pr
Orchestral|Symphony no. 6 in F major, op. 68 \"Pastoral\"|p
Orchestral|Symphony no. 7 in A major, op. 92|pr
Orchestral|Symphony no. 9 in D minor, op. 125 \"Choral\"|pr
Orchestral|Piano Concerto no. 4 in G major, op. 58|pr
Orchestral|Piano Concerto no. 5 in E-flat major, op. 73 \"Emperor\"|pr
Orchestral|Violin Concerto in D major, op. 61|pr
Chamber|String Quartet no. 14 in C-sharp minor, op. 131|pr
Chamber|Violin Sonata no. 9 in A major, op. 47 \"Kreutzer\"|p
Chamber|Piano Trio no. 7 in B-flat major, op. 97 \"Archduke\"|r
Chamber|Cello Sonata no. 3 in A major, op. 69|
Keyboard|Piano Sonata no. 14 in C-sharp minor, op. 27 no. 2 \"Moonlight\"|pr
Keyboard|Piano Sonata no. 23 in F minor, op. 57 \"Appassionata\"|pr
Keyboard|Piano Sonata no. 29 in B-flat major, op. 106 \"Hammerklavier\"|r
Keyboard|Diabelli Variations, op. 120|r
Vocal|Missa solemnis in D major, op. 123|r
Stage|Fidelio, op. 72|p`],
    [186, "Schubert", "Franz Schubert", "Early Romantic", 1797, 1828, `
Orchestral|Symphony no. 8 in B minor, D. 759 \"Unfinished\"|pr
Orchestral|Symphony no. 9 in C major, D. 944 \"Great\"|pr
Chamber|String Quintet in C major, D. 956|pr
Chamber|Piano Quintet in A major, D. 667 \"Trout\"|pr
Chamber|String Quartet no. 14 in D minor, D. 810 \"Death and the Maiden\"|pr
Chamber|Piano Trio no. 2 in E-flat major, D. 929|r
Keyboard|Piano Sonata no. 21 in B-flat major, D. 960|pr
Keyboard|Impromptus, D. 899|pr
Vocal|Winterreise, D. 911|pr
Vocal|Die schöne Müllerin, D. 795|r`],
    [44, "Chopin", "Frédéric Chopin", "Romantic", 1810, 1849, `
Keyboard|Nocturnes, op. 9|pr
Keyboard|Ballade no. 1 in G minor, op. 23|pr
Keyboard|Ballade no. 4 in F minor, op. 52|r
Keyboard|24 Preludes, op. 28|pr
Keyboard|Piano Sonata no. 2 in B-flat minor, op. 35|pr
Keyboard|Piano Sonata no. 3 in B minor, op. 58|r
Keyboard|Etudes, op. 10|pr
Keyboard|Polonaise in A-flat major, op. 53 \"Heroic\"|p
Keyboard|Barcarolle in F-sharp major, op. 60|r
Orchestral|Piano Concerto no. 1 in E minor, op. 11|pr
Orchestral|Piano Concerto no. 2 in F minor, op. 21|p
Chamber|Cello Sonata in G minor, op. 65|`],
    [182, "Schumann", "Robert Schumann", "Romantic", 1810, 1856, `
Orchestral|Piano Concerto in A minor, op. 54|pr
Orchestral|Symphony no. 3 in E-flat major, op. 97 \"Rhenish\"|p
Orchestral|Cello Concerto in A minor, op. 129|r
Keyboard|Kinderszenen, op. 15|pr
Keyboard|Kreisleriana, op. 16|r
Keyboard|Carnaval, op. 9|p
Chamber|Piano Quintet in E-flat major, op. 44|pr
Vocal|Dichterliebe, op. 48|pr`],
    [107, "Mendelssohn", "Felix Mendelssohn", "Romantic", 1809, 1847, `
Orchestral|Violin Concerto in E minor, op. 64|pr
Orchestral|Symphony no. 4 in A major, op. 90 \"Italian\"|pr
Orchestral|A Midsummer Night's Dream, op. 61|p
Chamber|Octet in E-flat major, op. 20|pr
Chamber|Piano Trio no. 1 in D minor, op. 49|r
Keyboard|Songs without Words|`],
    [43, "Berlioz", "Hector Berlioz", "Romantic", 1803, 1869, `
Orchestral|Symphonie fantastique, op. 14|pr
Orchestral|Harold en Italie, op. 16|r
Vocal|Les nuits d'été, op. 7|pr
Vocal|Grande messe des morts (Requiem), op. 5|r
Stage|Les Troyens|p`],
    [48, "Brahms", "Johannes Brahms", "Late Romantic", 1833, 1897, `
Orchestral|Symphony no. 1 in C minor, op. 68|pr
Orchestral|Symphony no. 4 in E minor, op. 98|pr
Orchestral|Piano Concerto no. 2 in B-flat major, op. 83|pr
Orchestral|Violin Concerto in D major, op. 77|pr
Orchestral|Double Concerto in A minor, op. 102|r
Chamber|Clarinet Quintet in B minor, op. 115|pr
Chamber|Piano Quintet in F minor, op. 34|r
Chamber|Violin Sonata no. 1 in G major, op. 78|p
Keyboard|Intermezzi, op. 117|r
Vocal|Ein deutsches Requiem, op. 45|pr`],
    [189, "Tchaikovsky", "Pyotr Ilyich Tchaikovsky", "Late Romantic", 1840, 1893, `
Orchestral|Symphony no. 6 in B minor, op. 74 \"Pathétique\"|pr
Orchestral|Piano Concerto no. 1 in B-flat minor, op. 23|pr
Orchestral|Violin Concerto in D major, op. 35|pr
Orchestral|Variations on a Rococo Theme, op. 33|r
Stage|Swan Lake, op. 20|pr
Stage|The Nutcracker, op. 71|pr
Stage|Eugene Onegin, op. 24|p
Chamber|Piano Trio in A minor, op. 50|`],
    [70, "Dvořák", "Antonín Dvořák", "Late Romantic", 1841, 1904, `
Orchestral|Symphony no. 9 in E minor, op. 95 \"From the New World\"|pr
Orchestral|Cello Concerto in B minor, op. 104|pr
Chamber|String Quartet no. 12 in F major, op. 96 \"American\"|pr
Chamber|Piano Quintet no. 2 in A major, op. 81|r
Stage|Rusalka, op. 114|p`],
    [137, "Rachmaninoff", "Sergei Rachmaninoff", "Late Romantic", 1873, 1943, `
Orchestral|Piano Concerto no. 2 in C minor, op. 18|pr
Orchestral|Piano Concerto no. 3 in D minor, op. 30|pr
Orchestral|Rhapsody on a Theme of Paganini, op. 43|pr
Orchestral|Symphony no. 2 in E minor, op. 27|r
Keyboard|Preludes, op. 23|p
Chamber|Cello Sonata in G minor, op. 19|r
Vocal|All-Night Vigil, op. 37|r`],
    [96, "Mahler", "Gustav Mahler", "Late Romantic", 1860, 1911, `
Orchestral|Symphony no. 2 in C minor \"Resurrection\"|pr
Orchestral|Symphony no. 5 in C-sharp minor|pr
Orchestral|Symphony no. 9 in D major|r
Vocal|Das Lied von der Erde|pr
Vocal|Rückert-Lieder|r`],
    [114, "Verdi", "Giuseppe Verdi", "Romantic", 1813, 1901, `
Stage|La traviata|pr
Stage|Aida|pr
Stage|Rigoletto|p
Stage|Otello|r
Vocal|Messa da Requiem|pr`],
    [61, "Debussy", "Claude Debussy", "20th Century", 1862, 1918, `
Orchestral|La mer, L. 109|pr
Orchestral|Prélude à l'après-midi d'un faune, L. 86|pr
Orchestral|Nocturnes, L. 91|
Keyboard|Préludes, Book 1, L. 117|pr
Keyboard|Suite bergamasque, L. 75|p
Keyboard|Images, Book 1, L. 110|r
Chamber|String Quartet in G minor, op. 10|pr
Chamber|Sonata for flute, viola and harp, L. 137|r
Stage|Pelléas et Mélisande, L. 88|r`],
    [143, "Ravel", "Maurice Ravel", "20th Century", 1875, 1937, `
Orchestral|Boléro|p
Orchestral|Daphnis et Chloé|pr
Orchestral|Piano Concerto in G major|pr
Orchestral|Piano Concerto for the Left Hand in D major|r
Keyboard|Gaspard de la nuit|pr
Keyboard|Miroirs|r
Chamber|String Quartet in F major|pr
Chamber|Piano Trio in A minor|pr
Vocal|Shéhérazade|`],
    [84, "Fauré", "Gabriel Fauré", "Late Romantic", 1845, 1924, `
Vocal|Requiem in D minor, op. 48|pr
Chamber|Piano Quartet no. 1 in C minor, op. 15|r
Chamber|Violin Sonata no. 1 in A major, op. 13|p
Chamber|Élégie, op. 24|p
Keyboard|Nocturnes|r
Orchestral|Pavane, op. 50|p`],
    [176, "Shostakovich", "Dmitri Shostakovich", "20th Century", 1906, 1975, `
Orchestral|Symphony no. 5 in D minor, op. 47|pr
Orchestral|Symphony no. 7 in C major, op. 60 \"Leningrad\"|r
Orchestral|Cello Concerto no. 1 in E-flat major, op. 107|pr
Orchestral|Violin Concerto no. 1 in A minor, op. 77|pr
Chamber|String Quartet no. 8 in C minor, op. 110|pr
Chamber|Piano Quintet in G minor, op. 57|r
Keyboard|24 Preludes and Fugues, op. 87|r`],
    [131, "Prokofiev", "Sergei Prokofiev", "20th Century", 1891, 1953, `
Orchestral|Symphony no. 1 in D major, op. 25 \"Classical\"|pr
Orchestral|Piano Concerto no. 3 in C major, op. 26|pr
Orchestral|Violin Concerto no. 2 in G minor, op. 63|r
Keyboard|Piano Sonata no. 7 in B-flat major, op. 83|pr
Stage|Romeo and Juliet, op. 64|pr`],
    [194, "Stravinsky", "Igor Stravinsky", "20th Century", 1882, 1971, `
Stage|The Rite of Spring|pr
Stage|The Firebird|pr
Stage|Petrushka|p
Vocal|Symphony of Psalms|r
Orchestral|Violin Concerto in D major|`],
    [146, "Arvo Pärt", "Arvo Pärt", "Post-War", 1935, null, `
Chamber|Spiegel im Spiegel|pr
Chamber|Fratres|p
Orchestral|Tabula rasa|r
Vocal|Te Deum|`],
    [217, "Glass", "Philip Glass", "Post-War", 1937, null, `
Keyboard|Metamorphosis|p
Keyboard|Etudes for piano|r
Orchestral|Violin Concerto no. 1|p
Stage|Einstein on the Beach|r`],
    [229, "Hildegard", "Hildegard von Bingen", "Medieval", 1098, 1179, `
Vocal|Ordo virtutum|pr
Vocal|O virtus sapientiae|`],
    [133, "Palestrina", "Giovanni Pierluigi da Palestrina", "Renaissance", 1525, 1594, `
Vocal|Missa Papae Marcelli|pr
Vocal|Stabat Mater|r`],
    [233, "Saariaho", "Kaija Saariaho", "21st Century", 1952, 2023, `
Orchestral|Orion|r
Stage|L'amour de loin|pr`],
  ];
  let wid = 1000;
  const composers = [], worksBy = new Map();
  for (const [id, name, complete, epoch, b, d, list] of C) {
    const comp = { id: String(id), name, complete_name: complete, epoch, birth: `${b}-01-01`, death: d ? `${d}-01-01` : null, portrait: "" };
    composers.push(comp);
    worksBy.set(String(id), list.trim().split("\n").map((l) => {
      const [genre, title, f = ""] = l.split("|");
      return { id: String(wid++), title: title.replace(/\\"/g, "\""), subtitle: "", genre, popular: f.includes("p") ? "1" : "0", recommended: f.includes("r") ? "1" : "0" };
    }));
  }
  const compByName = (q) => composers.find((c) => norm(q).startsWith(norm(c.name)));
  const allWorks = composers.flatMap((c) => worksBy.get(c.id).map((w) => ({ c, w })));
  const POP = ["Bach", "Mozart", "Beethoven", "Chopin", "Debussy", "Tchaikovsky", "Brahms", "Ravel", "Schubert", "Vivaldi", "Rachmaninoff", "Mahler"];

  // --- Interprètes et labels ----------------------------------------------------
  const P = [
    ["Herbert von Karajan", "Orchestral Stage Vocal", "Berliner Philharmoniker", "Deutsche Grammophon"],
    ["Claudio Abbado", "Orchestral Vocal Stage", "Lucerne Festival Orchestra", "Deutsche Grammophon"],
    ["Carlos Kleiber", "Orchestral Stage", "Wiener Philharmoniker", "Deutsche Grammophon"],
    ["Klaus Mäkelä", "Orchestral", "Orchestre de Paris", "Decca"],
    ["Riccardo Chailly", "Orchestral Stage Vocal", "Gewandhausorchester Leipzig", "Decca"],
    ["Simon Rattle", "Orchestral Stage", "London Symphony Orchestra", "Warner Classics"],
    ["Teodor Currentzis", "Orchestral Stage", "MusicAeterna", "Sony Classical"],
    ["Martha Argerich", "Keyboard Orchestral Chamber", "", "Deutsche Grammophon"],
    ["Krystian Zimerman", "Keyboard Orchestral", "", "Deutsche Grammophon"],
    ["Alexandre Tharaud", "Keyboard", "", "Erato"],
    ["Yuja Wang", "Keyboard Orchestral", "", "Deutsche Grammophon"],
    ["Igor Levit", "Keyboard", "", "Sony Classical"],
    ["Bertrand Chamayou", "Keyboard Orchestral", "", "Erato"],
    ["Hilary Hahn", "Orchestral Chamber", "", "Deutsche Grammophon"],
    ["Isabelle Faust", "Orchestral Chamber", "", "Harmonia Mundi"],
    ["Renaud Capuçon", "Orchestral Chamber", "", "Erato"],
    ["Gautier Capuçon", "Orchestral Chamber", "", "Erato"],
    ["Quatuor Ébène", "Chamber", "", "Erato"],
    ["Belcea Quartet", "Chamber", "", "Alpha Classics"],
    ["John Eliot Gardiner", "Vocal Orchestral Stage", "English Baroque Soloists", "Archiv Produktion"],
    ["Philippe Herreweghe", "Vocal Orchestral", "Collegium Vocale Gent", "Harmonia Mundi"],
    ["William Christie", "Stage Vocal", "Les Arts Florissants", "Harmonia Mundi"],
    ["Jordi Savall", "Orchestral Vocal Chamber", "Le Concert des Nations", "Alpha Classics"],
    ["Raphaël Pichon", "Vocal Stage", "Ensemble Pygmalion", "Harmonia Mundi"],
    ["The Sixteen", "Vocal", "", "Hyperion"],
    ["Steven Isserlis", "Orchestral Chamber", "", "Hyperion"],
    ["Ensemble Pygmalion", "Vocal", "", "Harmonia Mundi"],
  ];
  const ERA_OK = { "Medieval": /Christie|Savall|Sixteen|Herreweghe/, "Renaissance": /Savall|Sixteen|Herreweghe|Pichon/,
    "Baroque": /Gardiner|Herreweghe|Christie|Savall|Pichon|Faust|Isserlis|Tharaud|Levit|Argerich|Hahn|Sixteen/ };
  const LABELS = ["Deutsche Grammophon", "Decca", "Harmonia Mundi", "Hyperion", "Chandos", "BIS", "Alpha Classics", "Naxos", "Erato",
    "Sony Classical", "Warner Classics", "ECM New Series", "Archiv Produktion", "Channel Classics", "Pentatone", "Linn Records", "Ondine",
    "Glossa", "Ricercar", "Mirare", "Aparté", "cpo", "Decca Gold", "L'Oiseau-Lyre"];
  const labelId = (n) => `lbl-${hash(n).toString(16)}`;

  // --- Utilitaires -------------------------------------------------------------
  function norm(s) {
    return (s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }
  function hash(s) { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; }
  const HUES = [8, 28, 205, 222, 262, 340, 160, 45, 190, 12];
  function cover(title, artist) {
    const hv = hash(title + artist), a = HUES[hv % HUES.length], b = (a + 40 + (hv >> 4) % 80) % 360;
    const esc = (s) => s.replace(/[&<>"']/g, " ");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${a} 45% 32%)"/><stop offset="1" stop-color="hsl(${b} 50% 16%)"/></linearGradient></defs><rect width="250" height="250" fill="url(#g)"/><circle cx="${60 + hv % 130}" cy="${70 + (hv >> 3) % 90}" r="${40 + hv % 50}" fill="hsl(${b} 60% 70% / .18)"/><text x="18" y="200" font-family="Georgia,serif" font-size="22" fill="#fff" opacity=".92">${esc(artist).slice(0, 22)}</text><text x="18" y="226" font-family="Helvetica,Arial,sans-serif" font-size="13" fill="#fff" opacity=".7">${esc(title).slice(0, 30)}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  const MOVES = {
    Orchestral: ["I. Allegro", "II. Adagio", "III. Scherzo. Allegro vivace", "IV. Finale. Presto"],
    Chamber: ["I. Allegro moderato", "II. Andante", "III. Menuetto", "IV. Rondo. Allegro"],
    Keyboard: ["I. Moderato", "II. Andante cantabile", "III. Presto agitato"],
    Vocal: ["I. Kyrie", "II. Gloria", "III. Credo", "IV. Sanctus", "V. Agnus Dei"],
    Stage: ["Ouverture", "Act I: Scène 1", "Act I: Aria", "Act II: Finale"],
  };

  // --- Albums (générés de façon déterministe pour chaque œuvre) --------------------
  const albums = new Map(), byWork = new Map(), byArtist = new Map(), tracks = new Map();
  let tid = 900000;
  const artistOf = new Map(P.map(([n, g, ens, lab], i) => [n, { id: 5000 + i, name: n, genres: g, ens, label: lab }]));
  function albumsForWork(c, w) {
    const key = w.id;
    if (byWork.has(key)) return byWork.get(key);
    const era = ERA_OK[c.epoch];
    const fit = P.filter(([n, g]) => g.split(" ").includes(w.genre) && (!era || era.test(n)));
    const pool = fit.length ? fit : P.filter(([, g]) => g.includes(w.genre));
    const h0 = hash(w.title);
    const n = Math.min(pool.length, 4 + (h0 % 4));
    const list = [];
    for (let i = 0; i < n; i++) {
      const [pname] = pool[(h0 + i * 7) % pool.length];
      const art = artistOf.get(pname);
      if (list.some((x) => x.artist.id === art.id)) continue;
      const id = 300000 + (hash(w.id + pname) % 600000);
      const short = w.title.replace(/,? (op|K|BWV|D|Hob|L|RV|HWV)\.? .*$/i, "").replace(/ in [A-G](-flat|-sharp)? (major|minor)/, "");
      const year = 1962 + (hash(pname + w.id) % 62);
      const label = i === 1 && art.label === "Decca" ? "Decca Gold" : art.label;
      const alb = {
        id, title: `${c.name}: ${short}${i % 3 === 2 ? ` · ${art.name.split(" ").pop()}` : ""}`, upc: String(3700000000000 + (id % 99999999)),
        label, release_date: `${year}-0${1 + (id % 9)}-1${id % 9}`, fans: 200 + (hash(id) % 40000), record_type: "album",
        genres: { data: [{ id: 98, name: "Classique" }] },
        artist: { id: art.id, name: art.name },
        contributors: [{ id: art.id, name: art.name }, ...(art.ens ? [{ id: art.id + 100, name: art.ens }] : []), { id: 7000 + Number(c.id), name: c.complete_name }],
        cover_medium: cover(short, art.name),
      };
      const mv = MOVES[w.genre] || MOVES.Orchestral;
      alb.tracks = { data: mv.map((m, k) => {
        const t = { id: tid++, title: `${w.title}: ${m}`, duration: 180 + (hash(id + m) % 600), rank: 900000 - i * 90000 - k * 1000,
          isrc: `FR${id}${k}`, album: { id, title: alb.title, cover_medium: alb.cover_medium }, artist: { id: art.id, name: art.name } };
        tracks.set(t.id, { ...t, alb, art, c });
        return t;
      }) };
      alb.nb_tracks = alb.tracks.data.length;
      albums.set(id, alb);
      list.push(alb);
    }
    byWork.set(key, list);
    return list;
  }
  // Discographie de chaque interprète : toutes les œuvres où il apparaît.
  function ensureAll() {
    if (byArtist.size) return;
    for (const { c, w } of allWorks) for (const a of albumsForWork(c, w)) {
      if (!byArtist.has(a.artist.id)) byArtist.set(a.artist.id, []);
      byArtist.get(a.artist.id).push(a);
    }
  }

  // --- Réponses des API -----------------------------------------------------------
  const ooWorksOf = (c) => ({ status: { success: "true" }, composer: c, works: worksBy.get(c.id) });
  function openOpus(p) {
    let m;
    if (p === "/composer/list/name/all.json") return { composers };
    if (p === "/composer/list/pop.json") return { composers: POP.map((n) => composers.find((c) => c.name === n)) };
    if ((m = p.match(/^\/composer\/list\/search\/(.+)\.json$/))) {
      const q = norm(decodeURIComponent(m[1]));
      return { composers: composers.filter((c) => norm(c.complete_name).includes(q)) };
    }
    if ((m = p.match(/^\/composer\/list\/epoch\/(.+)\.json$/))) {
      const e = decodeURIComponent(m[1]);
      return { composers: composers.filter((c) => c.epoch === e) };
    }
    if ((m = p.match(/^\/work\/list\/composer\/(\d+)\//))) {
      const c = composers.find((x) => x.id === m[1]);
      return c ? ooWorksOf(c) : { works: [] };
    }
    if ((m = p.match(/^\/omnisearch\/(.+)\/(\d+)\.json$/))) {
      const words = norm(decodeURIComponent(m[1])).split(" ").filter(Boolean);
      const hits = allWorks.filter(({ c, w }) => { const t = ` ${norm(`${c.complete_name} ${w.title}`)} `; return words.every((x) => t.includes(` ${x}`)); });
      const off = Number(m[2]);
      return { results: hits.slice(off, off + 20).map(({ c, w }) => ({ composer: c, work: w })), next: hits.length > off + 20 ? off + 20 : null };
    }
    return {};
  }
  function deezer(u) {
    const p = u.pathname, q = u.searchParams.get("q") || "";
    let m;
    if (p === "/search/track") {
      if (Number(u.searchParams.get("index") || 0) > 0) return { data: [] };
      const c = compByName(q);
      if (!c) return { data: [] };
      const rest = ` ${norm(q).slice(norm(c.name).length)} `;
      let best = null, score = 0;
      for (const w of worksBy.get(c.id)) {
        const ws = norm(w.title).split(" ");
        const s = ws.filter((x) => rest.includes(` ${x} `)).length / ws.length;
        if (s > score) { score = s; best = w; }
      }
      if (!best || score < 0.6) return { data: [] };
      return { data: albumsForWork(c, best).flatMap((a) => a.tracks.data.map((t) => ({ ...t }))), total: 0 };
    }
    if ((m = p.match(/^\/album\/upc:(\d+)$/))) { ensureAll(); return [...albums.values()].find((a) => a.upc === m[1]) || { error: { code: 800 } }; }
    if ((m = p.match(/^\/album\/(\d+)\/tracks$/))) return albums.get(Number(m[1]))?.tracks || { data: [] };
    if ((m = p.match(/^\/album\/(\d+)$/))) { ensureAll(); return albums.get(Number(m[1])) || { error: { code: 800 } }; }
    if ((m = p.match(/^\/track\/(\d+)$/))) { const t = tracks.get(Number(m[1])); return t ? { id: t.id, isrc: t.isrc } : {}; }
    if ((m = p.match(/^\/artist\/(\d+)\/albums$/))) {
      ensureAll();
      const list = (byArtist.get(Number(m[1])) || []).slice(0, 24);
      const idx = Number(u.searchParams.get("index") || 0);
      return { data: idx ? [] : list.map((a) => ({ id: a.id, title: a.title, release_date: a.release_date, record_type: "album", cover_medium: a.cover_medium })), total: list.length };
    }
    if ((m = p.match(/^\/artist\/(\d+)$/))) {
      const a = [...artistOf.values()].find((x) => x.id === Number(m[1]));
      return a ? { id: a.id, name: a.name, picture_medium: "", nb_album: 24, nb_fan: 10000 + hash(a.name) % 300000 } : { error: { code: 800 } };
    }
    if (p === "/search/artist") {
      const nq = norm(q);
      return { data: [...artistOf.values()].filter((a) => norm(a.name).includes(nq)).map((a) => ({ id: a.id, name: a.name, picture_medium: "", nb_album: 24, nb_fan: 10000 + hash(a.name) % 300000 })) };
    }
    if (p === "/search/album") return { data: [] };
    return { data: [] };
  }
  const PLACES = [["Philharmonie", "Berlin"], ["Abbey Road Studios", "London"], ["Salle Pleyel", "Paris"], ["Musikverein", "Wien"], ["Teldex Studio", "Berlin"], ["Arsenal de Metz", "Metz"]];
  function musicbrainz(u) {
    const p = u.pathname.replace(/^\/ws\/2/, ""), q = u.searchParams.get("query") || "";
    let m;
    if ((m = p.match(/^\/isrc\/FR(\d+)\d$/))) {
      const t = [...tracks.values()].find((x) => x.isrc === p.slice(6));
      if (!t) return { recordings: [] };
      const pl = PLACES[hash(t.alb.id) % PLACES.length], y = t.alb.release_date.slice(0, 4) - 1;
      const rel = [], who = t.art.name;
      if (t.art.ens) {
        rel.push({ type: "performing orchestra", artist: { name: t.art.ens, type: "Orchestra" }, begin: `${y}` });
        rel.push({ type: "conductor", artist: { name: who, type: "Person" }, begin: `${y}` });
      } else if (/Quartet|Quatuor|Sixteen|Ensemble/.test(who)) {
        rel.push({ type: "performer", artist: { name: who, type: "Group" }, begin: `${y}` });
      } else {
        const inst = /Hahn|Faust|Renaud/.test(who) ? "violin" : /Gautier|Isserlis/.test(who) ? "cello" : "piano";
        rel.push({ type: "instrument", attributes: [inst], artist: { name: who, type: "Person" }, begin: `${y}` });
      }
      rel.push({ type: "recorded at", place: { name: pl[0], area: { name: pl[1] } } });
      rel.push({ type: "engineer", attributes: [], artist: { name: "Stephan Flock" } });
      rel.push({ type: "producer", attributes: [], artist: { name: "Christopher Alder" } });
      if (hash(t.alb.id) % 5 === 0) rel.push({ type: "performance", attributes: ["live"] });
      return { recordings: [{ id: `rec-${t.id}`, relations: rel }] };
    }
    if (p === "/label") {
      const t = (q.match(/label:"([^"]+)"/) || [])[1] || "";
      const nt = norm(t);
      return { labels: LABELS.filter((l) => norm(l) === nt || norm(l).startsWith(`${nt} `))
        .map((l) => ({ id: labelId(l), name: l, type: "Original Production", country: "XW", disambiguation: "classical", score: norm(l) === nt ? 100 : 80 })) };
    }
    if ((m = p.match(/^\/label\/(.+)$/))) {
      const name = LABELS.find((l) => labelId(l) === m[1]) || "?";
      const relations = name === "Decca" ? ["Decca Gold", "L'Oiseau-Lyre"].map((s) => ({ type: "imprint", direction: "forward", label: { id: labelId(s), name: s } })) : [];
      return { id: m[1], name, type: "Original Production", country: "XW", disambiguation: "classical", "life-span": { begin: "1929" }, relations, aliases: [] };
    }
    if (p === "/release") {
      ensureAll();
      const lid = u.searchParams.get("label");
      if (lid) {
        if (Number(u.searchParams.get("offset") || 0) > 0) return { releases: [], "release-count": 0 };
        const name = LABELS.find((l) => labelId(l) === lid);
        const list = [...albums.values()].filter((a) => a.label === name).slice(0, 60);
        return { "release-count": list.length, releases: list.map((a) => ({
          id: `rel-${a.id}`, title: a.title, date: a.release_date, barcode: a.upc, country: "XE",
          "release-group": { id: `rg-${a.id}`, title: a.title, "primary-type": "Album", "first-release-date": a.release_date, "artist-credit": [{ name: a.artist.name }] },
          "label-info": [{ "catalog-number": `${(name || "X").slice(0, 3).toUpperCase()} ${a.id % 100000}`, label: { id: lid, name } }],
        })) };
      }
      const bc = (q.match(/barcode:(\d+)/) || [])[1];
      const a = [...albums.values()].find((x) => x.upc === bc);
      return { releases: a ? [{ id: `rel-${a.id}`, "label-info": [{ "catalog-number": "", label: { id: labelId(a.label), name: a.label } }] }] : [] };
    }
    return {};
  }

  window.fetch = async (input) => {
    const u = new URL(String(input instanceof Request ? input.url : input), location.href);
    let data = {};
    try {
      if (u.host === "api.openopus.org") data = openOpus(decodeURI(u.pathname));
      else if (u.host === "api.deezer.com") data = deezer(u);
      else if (u.host === "musicbrainz.org") data = musicbrainz(u);
    } catch (e) { console.error("maquette", e); }
    await new Promise((r) => setTimeout(r, 40));
    return new Response(JSON.stringify(data), { status: 200, headers: { "content-type": "application/json" } });
  };

  // --- Stockage en mémoire, préchargé avec l'index des œuvres ------------------------
  const mem = new Map();
  const compact = composers.map((c) => ({ id: c.id, name: c.name, complete_name: c.complete_name, epoch: c.epoch, birth: c.birth.slice(0, 4), death: (c.death || "").slice(0, 4), portrait: "" }));
  const now = Date.now();
  mem.set("ooall", { v: compact, t: now });
  mem.set("ooindex", { v: { composers: compact, works: allWorks.map(({ c, w }) => ({ id: w.id, title: w.title, subtitle: "", genre: w.genre, popular: w.popular === "1", recommended: w.recommended === "1", c: c.id })), t: now }, t: now });
  const clone = (v) => (v === undefined ? v : structuredClone(v));
  chrome.storage.local = {
    async get(keys) { const out = {}; for (const k of keys == null ? [] : [].concat(keys)) if (mem.has(k)) out[k] = clone(mem.get(k)); return out; },
    async set(obj) { for (const [k, v] of Object.entries(obj)) mem.set(k, clone(v)); },
    async remove(keys) { for (const k of [].concat(keys)) mem.delete(k); },
  };
})();
