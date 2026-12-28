// Mode « Œuvres » (interface) : compositeur → œuvres → enregistrements
// disponibles sur Deezer, avec filtres à facettes. Chargé avant content.js,
// qui appelle window.__dzWorks(ctx) pour créer le mode.
// Icônes Lucide (licence ISC, lucide.dev), partagées avec app.js : trait fin
// monochrome qui prend la couleur du texte (currentColor). Toute nouvelle icône
// vient de Lucide, jamais d'un emoji.
window.__dzIcon = (() => {
  const ICONS = {
    music: '<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
    feather: '<path d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"/><path d="M16 8 2 22"/><path d="M17.488 15H9"/>',
    hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    disc: '<circle cx="12" cy="12" r="10"/><path d="M6 12c0-1.7.7-3.2 1.8-4.2"/><circle cx="12" cy="12" r="2"/><path d="M18 12c0 1.7-.7 3.2-1.8 4.2"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    play: '<path fill="currentColor" d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1" fill="currentColor"/><rect x="5" y="3" width="5" height="18" rx="1" fill="currentColor"/>',
    "skip-back": '<path fill="currentColor" d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"/><path d="M3 20V4"/>',
    "skip-forward": '<path d="M21 4v16"/><path fill="currentColor" d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    settings: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    puzzle: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  };
  // Renvoie un <span class="ico …"> contenant l'icône (taille réglée en CSS).
  return (name, cls = "") => {
    const span = document.createElement("span");
    span.className = `ico ${cls}`.trim();
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
    return span;
  };
})();

// Logo : le mot (point d'orgue sur le i, q en loupe) et le symbole seul (point
// d'orgue prolongé en manche de loupe). Lettres tracées d'après Gloock et point
// d'orgue d'après Bravura (licence OFL).
window.__dzLogo = (kind = "word") => {
  const [viewBox, body] = kind === "mark"
    ? ["0 0 100 101", '<path d="M18.9 65.7L17.8 64.2L16.7 62.8L15.8 61.3L15 59.8L14.2 58.2L13.6 56.5L13 54.9L12.6 53.2L12.2 51.5L12 49.8L11.8 48.1L11.7 46.4L11.8 44.7L11.9 43L12.1 41.3L12.4 39.7L12.8 38L13.2 36.5L13.8 34.9L14.4 33.4L15.1 31.9L15.9 30.5L16.7 29.1L17.6 27.8L18.5 26.5L19.6 25.2L20.6 24.1L21.7 23L22.9 21.9L24.1 20.9L25.4 20L26.6 19.1L28 18.3L29.3 17.6L30.7 16.9L32.1 16.3L33.5 15.8L35 15.3L36.5 14.9L38 14.6L39.5 14.3L41 14.1L42.5 14L44 13.9L45.5 13.9L47 14L48.6 14.2L50.1 14.4L51.6 14.7L53.1 15.1L54.6 15.5L56 16L57.5 16.6L58.9 17.2L60.3 17.9L61.6 18.7L63 19.6L64.2 20.5L65.5 21.5L66.7 22.6L67.9 23.7L69 24.9L70 26.1L71 27.4L71.9 28.8L72.8 30.2L73.6 31.6L74.3 33.2L74.9 34.7L75.5 36.3L75.9 37.9L76.3 39.6L76.6 41.3L76.8 43L76.9 44.7L76.9 46.5L76.8 48.2L76.6 49.9L76.3 51.7L75.9 53.4L75.4 55.1L74.8 56.7L74.1 58.3L73.2 59.9L72.2 61.3L71.1 62.7L69.9 64L68.7 65.2L66.5 68.1L68.3 71.7L69.2 72.8L70.1 74L71 75.1L72 76.3L72.9 77.4L73.8 78.6L74.7 79.8L75.7 80.9L76.6 82.1L77.5 83.2L78.4 84.4L79.4 85.5L80.3 86.7L81.2 87.9L82.1 89L83.1 90.2L84 91.3L84.9 92.5L85.8 93.7L86.8 94.8L87.7 96L88.6 97.1L89.5 98.3L98.5 89.7L97.3 88.7L96.2 87.8L95.1 86.8L94 85.8L92.9 84.8L91.8 83.9L90.6 82.9L89.5 81.9L88.4 81L87.3 80L86.1 79L85 78.1L83.9 77.1L82.8 76.1L81.7 75.2L80.5 74.2L79.4 73.2L78.3 72.2L77.2 71.3L76 70.3L74.9 69.3L73.8 68.4L72.7 67.4L72.4 68.8L72.8 69L74 67.3L75.2 65.6L76.2 63.9L77.1 62.1L78 60.4L79 58.6L79.8 56.7L80.6 54.9L81.2 53L81.8 51L82.3 49.1L82.7 47.1L83 45L83.2 43L83.3 40.9L83.3 38.9L83.2 36.8L83 34.7L82.6 32.6L82.2 30.6L81.7 28.6L81 26.5L80.2 24.5L79.3 22.6L78.4 20.7L77.3 18.8L76.1 17L74.8 15.3L73.4 13.6L71.9 12L70.3 10.5L68.7 9L66.9 7.7L65.1 6.4L63.2 5.3L61.3 4.2L59.2 3.3L57.2 2.5L55 1.8L52.9 1.2L50.7 0.7L48.5 0.4L46.2 0.2L44 0.1L41.8 0.1L39.5 0.3L37.3 0.6L35.1 1L32.9 1.6L30.8 2.2L28.6 3L26.6 3.9L24.6 4.9L22.7 6.1L20.8 7.3L19 8.6L17.3 10.1L15.7 11.6L14.2 13.2L12.8 14.9L11.4 16.6L10.2 18.4L9.1 20.3L8.1 22.2L7.2 24.2L6.4 26.2L5.7 28.3L5.1 30.4L4.7 32.5L4.3 34.6L4.1 36.7L4 38.8L4 40.9L4.1 43L4.3 45.1L4.7 47.1L5.1 49.2L5.6 51.2L6.2 53.1L6.9 55L7.8 56.9L8.6 58.7L9.6 60.5L10.7 62.2L11.8 63.9L13 65.5L14.3 67.1L15.6 68.5Z"/><path d="M14.3 67.1a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0Z"/><path d="M87.8 94a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z"/><path d="M36.6 52a7.4 7.4 0 1 0 14.8 0a7.4 7.4 0 1 0 -14.8 0Z"/>']
    : ["2 -10 445 139", '<path d="M47.2 101.4Q34.2 101.4 24.4 96.5Q14.6 91.7 9.2 82.9Q3.7 74.1 3.7 62.4Q3.7 50.6 9.2 41.9Q14.6 33.2 24.6 28.4Q34.6 23.6 48.3 23.6Q51.6 23.6 53.8 23.9Q56 24.1 57.9 24.4Q59.8 24.7 62.2 24.9Q64.7 25.2 68.4 25.2L71.4 45.2H70.4Q69.3 39.3 66 34.8Q62.8 30.2 58 27.6Q53.1 24.9 47.2 24.9Q41.4 24.9 36.5 27.7Q31.6 30.5 28.1 35.5Q24.6 40.6 22.6 47.6Q20.7 54.7 20.7 63.1Q20.7 74.2 24.1 82.5Q27.5 90.7 33.7 95.2Q39.9 99.8 48.3 99.8Q57.9 99.8 64.2 94Q70.4 88.3 71.9 78H72.9L70 99.6Q65.3 99.6 61.7 100Q58.1 100.5 54.8 101Q51.4 101.4 47.2 101.4ZM74.2 100V99Q77.8 99 80 96.8Q82.3 94.7 82.3 91V34Q82.3 30.4 80 28.2Q77.8 26 74.2 26V25H84.4Q89.5 25 92.2 23.9Q94.7 22.8 95.7 21.2H96.7V91Q96.7 94.7 99 96.8Q101.2 99 104.8 99V100ZM119.7 101.4Q113.6 101.4 109.9 98.1Q106.2 94.8 106.2 89.4Q106.2 87.1 107 85Q107.8 83 110 81Q112.3 79 116.3 76.8Q120.3 74.7 126.9 72.3L136.2 68.9V61.4Q136.2 55.7 134.4 52.4Q132.6 49 129.4 49Q125.6 49.1 123 54Q120.3 58.9 119.4 67.6L108.6 61.4Q110.3 57.3 113.8 54.2Q117.3 51.1 121.8 49.4Q126.4 47.7 131.4 47.7Q139.9 47.7 145.2 52.5Q150.6 57.2 150.6 65.4V89.5Q150.6 95.3 154.5 95.3Q156.8 95.3 159 92.8L159.8 93.5Q157.2 97 153.5 99.2Q149.8 101.4 146.3 101.4Q142.5 101.4 139.8 98.8Q137 96.2 136.3 91.9Q131.4 96.9 127.8 99.2Q124.1 101.4 119.7 101.4ZM127.2 95.2Q129.4 95.2 131.4 94.1Q133.5 93 136.1 90.5L136.2 70.2L132.2 71.7Q127.1 73.6 124.4 75.5Q121.7 77.5 120.7 79.9Q119.6 82.3 119.6 85.4Q119.6 89.7 121.8 92.5Q123.9 95.2 127.2 95.2ZM178.6 101.4Q176 101.4 174.7 101.2Q173.4 101 172.2 100.7Q171.1 100.4 169.2 100.2Q167.3 100 163.4 100L161 81.2H162.3Q163.9 90.6 168.3 95.3Q172.7 100.1 177.9 100.1Q183 100.1 185.7 98Q188.3 95.9 188.3 92.3Q188.3 90 187.2 88.2Q186 86.5 183.2 84.7Q180.4 82.8 175.6 80.2L172.7 78.6Q167.2 75.5 164.6 71.3Q161.9 67.2 161.9 62.4Q161.9 55.6 166.8 51.7Q171.8 47.8 180.1 47.8Q182.2 47.8 183.5 48Q184.8 48.2 186 48.5Q187.2 48.8 189 49Q190.8 49.2 193.8 49.2L195.2 65.3H194Q193.4 60.6 191.3 57Q189.3 53.3 186.5 51.2Q183.7 49.2 180.8 49.2Q177 49.2 174.8 51.2Q172.5 53.2 172.5 56.8Q172.5 59.5 174.2 61.8Q176 64 181 66.6L184 68.1Q191 71.7 194.2 75.6Q197.4 79.5 197.4 85.6Q197.4 101.2 178.6 101.4ZM220.2 101.4Q217.6 101.4 216.3 101.2Q215 101 213.8 100.7Q212.7 100.4 210.8 100.2Q208.9 100 205 100L202.6 81.2H203.9Q205.5 90.6 209.9 95.3Q214.3 100.1 219.5 100.1Q224.6 100.1 227.2 98Q229.9 95.9 229.9 92.3Q229.9 90 228.8 88.2Q227.6 86.5 224.8 84.7Q222 82.8 217.2 80.2L214.3 78.6Q208.8 75.5 206.2 71.3Q203.5 67.2 203.5 62.4Q203.5 55.6 208.4 51.7Q213.4 47.8 221.7 47.8Q223.8 47.8 225.1 48Q226.4 48.2 227.6 48.5Q228.8 48.8 230.6 49Q232.4 49.2 235.4 49.2L236.8 65.3H235.6Q235 60.6 232.9 57Q230.9 53.3 228.1 51.2Q225.3 49.2 222.4 49.2Q218.6 49.2 216.3 51.2Q214.1 53.2 214.1 56.8Q214.1 59.5 215.8 61.8Q217.6 64 222.6 66.6L225.6 68.1Q232.6 71.7 235.8 75.6Q239 79.5 239 85.6Q239 101.2 220.2 101.4ZM242.1 100V99H242.2Q245.8 99 248 96.8Q250.2 94.6 250.2 91V58.2Q250.2 54.4 248.7 52.3Q247.1 50.2 242.1 50.2V49.2H252.3Q257.4 49.2 260.1 48.1Q262.6 47 263.6 45.4H264.6V91Q264.6 94.6 266.8 96.8Q269 99 272.6 99H272.7V100Z"/><path class="logo-mark" d="M256.1 15.8C271.7 15.8 274.8 27.3 275.6 30.1C275.6 30.3 275.6 30.5 275.7 30.6C276.2 31.6 276.5 32.1 277.2 32.1C277.9 32.1 278.2 31.8 278.2 31.1C278.2 30.9 278.2 30.7 278.2 30.4C273.6 8 258.4 7.9 256.2 7.9C253.9 7.9 238.8 8 234.3 30.4C234.2 30.7 234.2 31 234.2 31.2C234.2 31.9 234.6 32.1 235.2 32.1C235.9 32.1 236.2 31.6 236.7 30.6C236.7 30.5 236.8 30.2 236.9 29.9C237.8 26.9 241.1 15.8 256.1 15.8ZM260.2 28.1C260.2 26 258.4 24.2 256.2 24.2C254.1 24.2 252.2 26 252.2 28.1C252.2 30.3 254.1 32.1 256.2 32.1C258.4 32.1 260.2 30.3 260.2 28.1Z"/><path class="logo-mark" fill-rule="evenodd" d="M273.1 75.5a26.2 26.2 0 1 0 52.4 0a26.2 26.2 0 1 0 -52.4 0ZM299.3 52.4a15.7 23.1 0 1 0 .01 0Z"/><path class="logo-mark" d="M310.7 94.8L311.5 96.3L312.4 97.8L313.2 99.3L314.1 100.8L314.9 102.3L315.8 103.8L316.6 105.3L317.4 106.8L318.3 108.3L319.1 109.8L320 111.3L320.9 112.8L321.7 114.3L322.5 115.8L323.4 117.3L324.2 118.8L325.1 120.3L325.9 121.8L326.8 123.3L327.6 124.8L338 117.9L337 116.5L335.9 115.2L334.9 113.8L333.8 112.4L332.8 111.1L331.7 109.7L330.6 108.4L329.6 107L328.5 105.6L327.5 104.3L326.4 102.9L325.4 101.6L324.3 100.2L323.2 98.8L322.2 97.5L321.1 96.1L320.1 94.8L319 93.4L318 92L316.9 90.7Z"/><path class="logo-mark" d="M326.6 121.3a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z"/><path d="M372.3 102.8 372.2 89.9Q369.6 95 364.3 98.2Q359 101.4 353.1 101.4Q346.4 101.4 342.4 97Q338.3 92.6 338.3 85.4V58.2Q338.3 54.4 336.8 52.3Q335.3 50.2 330.2 50.2V49.2H340.3Q345.4 49.2 348.1 48.1Q350.6 47 351.6 45.4H352.6V86.4Q352.6 91.4 354.6 94.4Q356.6 97.4 359.8 97.4Q362.9 97.4 366.2 94.8Q369.5 92.1 372 87.6V58.2Q372 54.6 370.2 52.4Q368.4 50.2 364 50.2V49.2H374.1Q379.2 49.2 381.9 48.1Q384.5 47 385.5 45.4H386.5L386.4 91Q386.4 94.6 388.6 96.8Q390.8 99.1 394.4 99.1V100H384.5Q381.9 100 379.9 100.2Q377.9 100.3 376.6 100.5Q373.9 101.1 372.8 102.8ZM419.6 101.2Q412.7 101.2 407.4 97.8Q402 94.4 399 88.3Q396 82.3 396 74.5Q396 66.5 399.3 60.5Q402.6 54.5 408.4 51.1Q414.1 47.8 421.4 47.8Q427.5 47.8 432.2 50.2Q437 52.6 439.9 57Q442.7 61.3 443.1 67L443.2 68.5H409.6V69Q409.6 79.6 414.3 86Q419 92.3 426.9 92.3Q431.7 92.3 436.1 90Q440.4 87.6 443.1 83.6L444 83.9Q442.3 89 438.7 92.9Q435.1 96.8 430.2 99Q425.3 101.2 419.6 101.2ZM409.7 67H430Q430 59.1 427.4 54.2Q424.9 49.3 420.3 49.3Q415.9 49.3 413 54.1Q410.1 58.9 409.7 67Z"/>'];
  const t = document.createElement("template");
  t.innerHTML = `<svg class="logo-${kind}" viewBox="${viewBox}" fill="currentColor" role="img" aria-label="Classique">${body}</svg>`;
  return t.content.firstChild;
};

window.__dzWorks = function createWorks(ctx) {
  const { h, call, norm, openAlbum, schedule } = ctx;
  const PAGE = 48;

  // --- Vocabulaire ------------------------------------------------------------
  const GENRES = { Orchestral: "Orchestre", Chamber: "Musique de chambre", Keyboard: "Clavier", Vocal: "Vocal", Stage: "Scène" };
  const FORMS = [
    ["concerto", "Concerto"], ["symphon", "Symphonie"], ["sonata", "Sonate"], ["sonatina", "Sonatine"],
    ["quartet", "Quatuor"], ["quintet", "Quintette"], ["trio", "Trio"], ["sextet", "Sextuor"], ["octet", "Octuor"],
    ["prelude", "Prélude"], ["fugue", "Fugue"], ["etude", "Étude"], ["nocturne", "Nocturne"], ["waltz", "Valse"],
    ["mazurka", "Mazurka"], ["polonaise", "Polonaise"], ["ballade", "Ballade"], ["scherzo", "Scherzo"],
    ["impromptu", "Impromptu"], ["variation", "Variations"], ["suite", "Suite"], ["rhapsod", "Rhapsodie"],
    ["overture", "Ouverture"], ["mass\\b", "Messe"], ["missa", "Messe"], ["requiem", "Requiem"], ["cantata", "Cantate"], ["oratorio", "Oratorio"],
    ["opera", "Opéra"], ["song", "Mélodie / lied"], ["lied", "Mélodie / lied"], ["partita", "Partita"],
    ["fantasi", "Fantaisie"], ["fantasy", "Fantaisie"], ["serenade", "Sérénade"], ["divertimento", "Divertimento"],
    ["toccata", "Toccata"], ["bagatelle", "Bagatelle"], ["intermezzo", "Intermezzo"], ["romance", "Romance"],
    ["vespers", "Vêpres"], ["motet", "Motet"], ["madrigal", "Madrigal"], ["march", "Marche"], ["dance", "Danse"],
    ["poem", "Poème symphonique"], ["ballet", "Ballet"],
  ];
  const INSTRUMENTS = [
    ["piano", "Piano"], ["violin", "Violon"], ["cello", "Violoncelle"], ["viola", "Alto"], ["flute", "Flûte"],
    ["oboe", "Hautbois"], ["clarinet", "Clarinette"], ["bassoon", "Basson"], ["horns?\\b", "Cor"], ["trumpet", "Trompette"],
    ["trombone", "Trombone"], ["organs?\\b", "Orgue"], ["harpsichord", "Clavecin"], ["guitar", "Guitare"], ["harps?\\b", "Harpe"],
    ["string", "Cordes"], ["orchestra", "Orchestre"], ["choir", "Chœur"], ["chorus", "Chœur"], ["soprano", "Voix"],
    ["voice", "Voix"], ["keyboard", "Clavier"],
  ];
  const PLACE_TYPES = {
    Studio: "Studio", "Concert hall / Theatre": "Salle de concert", Venue: "Salle / lieu de concert",
    "Religious building": "Église / lieu de culte", "Indoor arena": "Arène", "Educational institution": "Établissement d'enseignement",
  };
  const ENSEMBLE_RE = /orchest|philharm|symphon|sinfoni|ensemble|quartet|quatuor|quartett|trio\b|choir|chœur|choeur|chor\b|consort|academy|akademie|camerata|players|soloists|solistes|band|filharm|kapelle|concerto (koln|köln|italiano)|baroque|virtuos|staatskapelle|gewandhaus|concertgebouw|chamber/i;
  const titleTags = (title, table) => {
    const t = ` ${norm(title)} `;
    const out = new Set();
    for (const [k, label] of table) if (new RegExp(`\\b${k}`).test(t)) out.add(label);
    return [...out];
  };

  // --- Tri mémorisé ----------------------------------------------------------
  // Le dernier tri choisi est retenu par le navigateur (localStorage), un par
  // type de liste puisque les choix diffèrent : enregistrements d'une œuvre,
  // discographie d'un interprète, catalogue de label, catalogue des œuvres.
  const SORTS = {
    work: ["popular", "fast", "slow", "recent", "old", "artist"],
    artist: ["recent", "old", "popular", "title"],
    label: ["date-desc", "date-asc", "catno", "title"],
    browse: ["grouped", "relevance", "epoch", "title"],
  };
  const savedSort = (kind, dflt) => {
    try { const v = localStorage.getItem(`dzc-sort:${kind}`); return SORTS[kind].includes(v) ? v : dflt; } catch { return dflt; }
  };
  const saveSort = (kind, v) => { try { localStorage.setItem(`dzc-sort:${kind}`, v); } catch {} };

  // --- État -------------------------------------------------------------------
  const S = {
    view: "home",                // home (œuvres) | search | composers | epochs | labels | composer | work | omni | epoch | artist | album | label | browse
    tab: "home",                 // onglet actif de la barre du bas : home (œuvres) | composers | epochs | labels
    q: "", results: null, searching: false, popular: null,
    workHits: null, mbWorkHits: null, artistHits: null, // recherche unique : œuvres (Open Opus, MusicBrainz) et interprètes
    omni: null,                                 // œuvres d'un type, tous compositeurs { q, label, results, next, loading }
    epoch: null,                                // { id, label, composers }
    artist: null,                               // discographie d'un interprète
    albumView: null,                            // fiche d'un album { id, preview, album, works, recs, prev }
    labelHits: null,                            // recherche unique : labels
    labelView: null,                            // catalogue d'un ou plusieurs labels
    browse: null,                               // catalogue des œuvres (index local) { id, label, sel, open, text, essential, sort, shown }
    allComposers: null, cfText: "",            // onglet Compositeurs : liste complète d'Open Opus, filtre
    pick: { form: [], instrument: [], formation: [], genre: [], essential: false }, // œuvres : filtres cumulés avant d'ouvrir le catalogue
    composer: null, works: null, wf: { text: "", genre: "all", form: null, instrument: null, popularOnly: false },
    work: null, entries: new Map(), enrich: new Map(), progress: null, done: false, error: null, cachedAt: null,
    sel: {}, open: {}, sort: savedSort("work", "popular"), text: "", shown: PAGE,
    mov: "all",                  // durée prise en compte pour le tempo : "all" ou n° de mouvement
  };
  let port = null, requested = new Set(), lastPrio = "", cards = new Map();
  let artistPort = null, artistCards = new Map(), albumPort = null, labelPort = null, labelCards = new Map();
  const scrollMemo = new Map(); // positions de défilement à retrouver au retour
  let container = null, refs = null, builtKey = "";

  // --- Navigation et historique -------------------------------------------------
  // Chaque changement de page empile l'état de la page quittée (filtres, données
  // déjà chargées, position de défilement). « ← » revient exactement à la page
  // précédente, quel que soit le chemin suivi.
  const backStack = [];
  let restoreKey = null;

  function captureScroll() {
    if (!refs?.root) return [];
    return [...refs.root.querySelectorAll(".w-root, .w-scroll, .w-results, .w-facets")].concat(refs.root).map((el) => [el.className, el.scrollTop]);
  }

  // Connexions aux données : une seule page active à la fois (les autres sont
  // fermées), sauf la liste d'origine qu'on garde pendant la fiche d'un album.
  function closePorts(view) {
    if (view !== "work" && view !== "album" && port) { port.disconnect(); port = null; }
    if (view !== "artist" && view !== "album" && artistPort) { artistPort.disconnect(); artistPort = null; }
    if (view !== "album" && albumPort) { albumPort.disconnect(); albumPort = null; }
    if (view !== "label" && view !== "album" && labelPort) { labelPort.disconnect(); labelPort = null; }
  }

  function go(view, patch = {}, { push = true } = {}) {
    if (push && refs) {
      backStack.push({ S: { ...S }, key: builtKey, scroll: captureScroll() });
      if (backStack.length > 50) backStack.shift();
    }
    Object.assign(S, patch, { view });
    closePorts(view);
    schedule(true);
  }

  function goHome() { go("home", { tab: "home" }); }

  // Clic sur le titre de l'application : retour à la première page dans son état
  // initial (recherche vidée, choix de l'accueil effacés, haut de page).
  function goStart() {
    if (shell && document.activeElement === shell.input) shell.input.blur();
    Object.assign(S, { q: "", results: null, workHits: null, artistHits: null, labelHits: null, pick: { ...PICK_NONE } });
    builtKey = ""; // reconstruit l'accueil même s'il est déjà affiché : défilement remis en haut
    go("home", { tab: "home" });
  }

  function goBack() {
    const snap = backStack.pop();
    if (!snap) return go("home", {}, { push: false });
    Object.assign(S, snap.S);
    restoreKey = snap.key;
    scrollMemo.set(snap.key, snap.scroll);
    closePorts(S.view);
    // Données interrompues en quittant la page : on les relance (le cache rend
    // la reprise immédiate) sans toucher aux filtres.
    if (S.view === "work" && !port) connectWork();
    if (S.view === "artist" && !artistPort && !S.artist.done) connectArtist();
    if (S.view === "album" && !albumPort && !S.albumView.done) connectAlbum();
    if (S.view === "label" && !labelPort && S.labelView.infosLoaded && S.labelView.ids.length) connectLabel();
    schedule(true);
  }
  const canGoBack = () => backStack.length > 0;
  const backTarget = () => backStack[backStack.length - 1]?.S.view;

  // --- Fiche d'album -----------------------------------------------------------
  function openAlbumDetail(id, preview) {
    go("album", { albumView: { id: String(id), preview, album: null, works: [], recs: [], done: false, error: null } });
    connectAlbum();
  }
  function connectAlbum() {
    if (albumPort) albumPort.disconnect();
    albumPort = chrome.runtime.connect({ name: "album" });
    const my = albumPort, V = S.albumView;
    my.onMessage.addListener((m) => {
      if (my !== albumPort) return;
      if (m.kind === "album") Object.assign(V, { album: m.album, works: m.works, totalDuration: m.totalDuration, nbTracks: m.nbTracks });
      else if (m.kind === "rec") V.recs[m.index] = m.data || false;
      else if (m.kind === "done") V.done = true;
      else if (m.kind === "error") V.error = m.error;
      schedule();
    });
    my.postMessage({ cmd: "load", albumId: V.id });
  }

  // --- Labels ------------------------------------------------------------------
  const LABEL_NOISE_RE = /\b(records?|recordings?|music|musique|musik|label|ltd|limited|inc|gmbh|sa|sarl|llc|co|company|classics?|entertainment|productions?|editions?)\b/g;
  const labelKeyOf = (x) => norm(x).replace(LABEL_NOISE_RE, " ").replace(/\s+/g, " ").trim();
  const sameLabel = (a, b) => { const x = labelKeyOf(a), y = labelKeyOf(b); return !!x && !!y && (x === y || x.includes(y) || y.includes(x)); };
  const NOT_RECORD_LABEL = /publisher|distributor|holding|rights society|manufacturer|bootleg/i;
  // Sous-labels : filiales, marques (imprint), autres noms du même label.
  const isSubLabel = (r) => ((r.type === "label ownership" || r.type === "imprint") && r.direction === "forward") || r.type === "label rename";
  const emptyLabelView = (extra) => ({ ids: [], labels: [], off: [], groups: new Map(), groupLabels: new Map(), matches: new Map(), progress: {}, doneIds: new Set(),
    sel: {}, open: {}, sort: savedSort("label", "date-desc"), text: "", shown: PAGE, requested: new Set(), lastPrio: "", ...extra });

  // Label désigné par son nom (fiche d'album, raccourci de l'accueil) : identifié
  // par le code-barres de l'album s'il est connu (exact), sinon par son nom.
  async function openLabelFromAlbum(album) {
    go("label", { labelView: emptyLabelView({ title: album.label, resolving: true, candidates: null }) });
    const V = S.labelView;
    try {
      const byBarcode = album.upc ? await call("labelsByBarcode", { upc: album.upc }) : [];
      const pick = byBarcode.find((l) => sameLabel(l.name, album.label)) || (byBarcode.length === 1 ? byBarcode[0] : null);
      if (pick && S.labelView === V) return openLabels([pick.id], { push: false });
      const byName = await call("searchLabels", { q: album.label });
      if (S.labelView !== V) return;
      const exact = byName.filter((l) => labelKeyOf(l.name) === labelKeyOf(album.label) && !NOT_RECORD_LABEL.test(l.type || ""))
        .sort((x, y) => (y.score || 0) - (x.score || 0));
      // Plusieurs labels du même nom (Hyperion GB / Hyperion Records DE) : on prend celui
      // décrit comme classique, ou celui qui est nettement en tête de la recherche.
      const classical = exact.filter((l) => /classi/i.test(l.disambiguation || ""));
      const best = exact.length === 1 ? exact[0]
        : classical.length === 1 ? classical[0]
        : exact.length && (exact[0].score || 0) >= 95 && (exact[0].score || 0) - (exact[1].score || 0) >= 20 ? exact[0] : null;
      if (best) return openLabels([best.id], { push: false });
      // Plusieurs labels du même nom (Decca Classics, Decca Records, Decca Gold…) :
      // réunis en un seul catalogue, chaque sous-label devient un filtre.
      const family = labelFamily(byName, album.label);
      if (family.length) return openLabels(family.map((l) => l.id), { push: false, title: album.label });
      V.resolving = false;
      V.candidates = [...byBarcode, ...byName.filter((l) => !byBarcode.some((b) => b.id === l.id))];
    } catch (e) { V.resolving = false; V.error = e.message; }
    schedule(true);
  }
  const openLabelByName = (name) => openLabelFromAlbum({ label: name, upc: "" });

  // Labels d'une même famille : même nom, éventuellement suivi d'un mot
  // (« Decca Gold », « Decca Italy »). Sont écartés les sociétés sans disques,
  // les contrefaçons, les branches non classiques et les labels hors alphabet latin.
  const NOT_CLASSICAL_LABEL = /\b(jazz|broadway|nashville|country|crossover|junior|family|pop|rock|gospel|soul|dance)\b/i;
  function labelFamily(found, name) {
    const key = labelKeyOf(name);
    if (!key) return [];
    return found.filter((l) => {
      const k = labelKeyOf(l.name);
      return (k === key || k.startsWith(`${key} `)) && (l.score || 0) >= 35
        && !NOT_RECORD_LABEL.test(l.type || "") && !/not for release|not a release|copyright|bootleg/i.test(l.disambiguation || "")
        && !NOT_CLASSICAL_LABEL.test(`${l.name} ${l.disambiguation || ""}`) && !/[^\u0000-\u024f\s]/.test(l.name);
    }).sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 10);
  }

  // Catalogue d'un ou plusieurs labels. Les sous-labels sont ajoutés (et cochés)
  // automatiquement ; off = labels décochés, affichés pour pouvoir les recocher.
  async function openLabels(ids, { expand = true, off = [], push = true, title = "" } = {}) {
    ids = [...new Set(ids)];
    if (labelPort) { labelPort.disconnect(); labelPort = null; }
    go("label", { labelView: emptyLabelView({ ids, labels: ids.map((id) => ({ id, name: "…", relations: [] })), off, infosLoaded: false,
      expanding: expand, loadDone: !ids.length, error: null, title }) }, { push });
    labelCards = new Map();
    const V = S.labelView;
    const infos = new Map();
    const fetchInfo = async (id) => { try { infos.set(id, await call("labelInfo", { mbid: id })); } catch (e) { V.error = e.message; } };
    await Promise.all(ids.map(fetchInfo));
    if (S.labelView !== V) return;
    if (expand) {
      const subs = new Map();
      for (const id of ids) for (const r of infos.get(id)?.relations || []) {
        if (isSubLabel(r) && !ids.includes(r.id) && !off.some((o) => o.id === r.id) && !NOT_CLASSICAL_LABEL.test(r.name || "")) subs.set(r.id, r);
      }
      await Promise.all([...subs.keys()].map(fetchInfo));
      if (S.labelView !== V) return;
      ids = [...ids, ...subs.keys()];
      V.ids = ids;
    }
    V.labels = ids.map((id) => infos.get(id) || { id, name: id, relations: [] });
    V.infosLoaded = true; V.expanding = false;
    schedule(true);
    if (ids.length) connectLabel();
  }
  function connectLabel() {
    const V = S.labelView;
    if (labelPort) labelPort.disconnect();
    labelPort = chrome.runtime.connect({ name: "catalog" });
    const my = labelPort;
    V.requested = new Set(); V.lastPrio = ""; V.doneIds = new Set();
    my.onMessage.addListener((m) => {
      if (my !== labelPort) return;
      if (m.kind === "groups") {
        for (const g of m.groups) {
          // Label(s) d'où vient l'album, pour le filtre « Label ».
          if (!V.groupLabels.has(g.id)) V.groupLabels.set(g.id, new Set());
          V.groupLabels.get(g.id).add(m.mbid);
          const ex = V.groups.get(g.id);
          if (!ex) { V.groups.set(g.id, { ...g, releases: [...g.releases] }); continue; }
          const seen = new Set(ex.releases.map((r) => r.id));
          for (const r of g.releases) if (!seen.has(r.id)) ex.releases.push(r);
        }
      } else if (m.kind === "progress") V.progress[m.mbid] = m;
      else if (m.kind === "done") { V.doneIds.add(m.mbid); if (m.cached) V.cachedAt = Math.min(V.cachedAt || Infinity, m.t); V.loadDone = V.doneIds.size === V.ids.length; }
      else if (m.kind === "match") V.matches.set(m.id, m.result);
      else if (m.kind === "error") V.error = m.error;
      schedule();
    });
    my.postMessage({ cmd: "load", mbids: V.ids });
  }

  // Cocher / décocher un label remplace la page courante (pas d'entrée d'historique).
  function toggleLabel(id, name) {
    const V = S.labelView;
    if (V.ids.includes(id)) openLabels(V.ids.filter((x) => x !== id), { expand: false, off: [...V.off, { id, name }], push: false, title: V.title });
    else openLabels([...V.ids, id], { expand: false, off: V.off.filter((o) => o.id !== id), push: false, title: V.title });
  }

  // Interprète cliqué : sa page Deezer (par identifiant, sinon par recherche du nom).
  async function openArtistByName(name, id) {
    if (id) return openArtist({ id, name });
    try {
      const hits = await call("dzArtistSearch", { q: name });
      const exact = hits.find((a) => norm(a.name) === norm(name)) || hits[0];
      if (exact) openArtist(exact);
    } catch { /* recherche indisponible */ }
  }

  // Œuvre choisie depuis une autre page (recherche, catalogue, interprète, album).
  function openWorkOf(composer, work) {
    openWork(work, composer);
  }

  // Œuvres d'une recherche, tous compositeurs (« toutes les œuvres » de l'accueil).
  // Toutes les pages sont chargées pour que les filtres portent sur la liste entière.
  async function openOmni(q, label) {
    go("omni", { omni: { q, label: label || `« ${q} »`, results: [], next: 0, loading: true, sel: {}, open: {}, text: "", popularOnly: false } });
    const o = S.omni;
    // Œuvres des compositeurs absents d'Open Opus, en parallèle des pages d'Open Opus.
    const mbHits = call("mbWorkSearch", { q }).then((d) => d.results).catch(() => []);
    for (let page = 0; page < 30 && o.next != null; page++) {
      try {
        const d = await call("ooOmni", { q: o.q, offset: o.next });
        if (S.omni !== o) return;
        o.results.push(...d.results);
        o.next = d.next;
      } catch (e) { o.error = e.message; break; }
      schedule();
    }
    const extra = await mbHits;
    if (S.omni !== o) return;
    const seen = new Set(o.results.map((x) => x.work.id));
    o.results.push(...extra.filter((x) => !seen.has(x.work.id)));
    o.loading = false; schedule();
  }

  async function openEpoch(id, label) {
    go("epoch", { epoch: { id, label, composers: null } });
    const e = S.epoch;
    try { e.composers = await call("ooEpoch", { epoch: id }); } catch (err) { e.error = err.message; }
    schedule();
  }

  // Discographie d'un interprète, analysée album par album.
  function openArtist(a) {
    go("artist", { artist: { info: a, albums: new Map(), progress: null, done: false, error: null, cachedAt: null,
      sel: {}, open: {}, sort: savedSort("artist", "recent"), text: "", shown: PAGE } });
    artistCards = new Map();
    connectArtist();
  }
  function connectArtist() {
    if (artistPort) artistPort.disconnect();
    artistPort = chrome.runtime.connect({ name: "artist" });
    const my = artistPort, A = S.artist;
    my.onMessage.addListener((m) => {
      if (my !== artistPort) return;
      if (m.kind === "artist") A.info = { ...A.info, ...m.artist };
      else if (m.kind === "albums") for (const al of m.albums) A.albums.set(al.id, al);
      else if (m.kind === "progress") A.progress = m;
      else if (m.kind === "done") { A.done = true; A.cachedAt = m.cached ? m.t : null; }
      else if (m.kind === "error") A.error = m.error;
      schedule();
    });
    my.postMessage({ cmd: "load", artistId: A.info.id });
  }

  async function openComposer(c) {
    if (S.view === "composer" && S.composer?.id === c.id) return;
    go("composer", { composer: c, works: null, wf: { text: "", genre: "all", form: null, instrument: null, popularOnly: false } });
    try {
      const d = await call("ooWorks", { composerId: c.id });
      if (S.composer !== c) return;
      S.works = d.works.map((w) => ({ ...w, forms: titleTags(w.title, FORMS), instruments: titleTags(`${w.title} ${w.subtitle}`, INSTRUMENTS) }));
      if (d.composer) Object.assign(c, d.composer);
    } catch (e) { S.works = { error: e.message }; }
    schedule();
  }

  function openWork(w, composer = S.composer) {
    go("work", {
      composer, work: w, entries: new Map(), enrich: new Map(), progress: null, done: false, error: null, cachedAt: null,
      // Par défaut, seules les versions complètes (les compilations d'extraits sont nombreuses).
      // Les albums douteux (IA, hors classique) sont masqués par défaut, mais comptés dans « Fiabilité ».
      sel: { version: new Set(["Œuvre complète"]), trust: new Set(["Classique"]) }, open: {}, text: "", shown: PAGE, mov: "all",
    });
    connectWork();
  }
  function connectWork() {
    if (port) port.disconnect();
    requested = new Set(); lastPrio = ""; cards = new Map();
    port = chrome.runtime.connect({ name: "works" });
    const my = port, entries = S.entries, enrich = S.enrich;
    my.onMessage.addListener((m) => {
      if (my !== port) return;
      if (m.kind === "entries") for (const e of m.entries) entries.set(e.id, e);
      else if (m.kind === "progress") S.progress = m;
      else if (m.kind === "done") { S.done = true; S.cachedAt = m.cached ? m.t : null; }
      else if (m.kind === "enrich") { enrich.set(m.id, m.data); cards.delete(m.id); S.mbWait = 0; }
      else if (m.kind === "mbwait") S.mbWait = m.until;
      else if (m.kind === "error") S.error = m.error;
      schedule();
    });
    my.postMessage({ cmd: "search", composer: S.composer, work: S.work });
  }

  let searchTimer = null;
  function onSearchInput(v) {
    S.q = v;
    clearTimeout(searchTimer);
    if (v.trim().length < 3) { S.results = null; S.workHits = null; S.mbWorkHits = null; S.artistHits = null; S.labelHits = null; schedule(); return; }
    // Deux sources en parallèle : Open Opus (rapide, compositeurs principaux)
    // puis MusicBrainz (tous les autres, tolère les fautes de frappe).
    searchTimer = setTimeout(async () => {
      const token = (S.searchToken = {});
      S.searching = true; S.results = []; schedule();
      const key = (c) => `${norm(c.complete_name)}`.split(" ").pop() + (c.birth || "");
      const merge = (list) => {
        if (S.searchToken !== token) return;
        const seen = new Set(S.results.map(key));
        S.results = [...S.results, ...list.filter((c) => !seen.has(key(c)))];
        schedule();
      };
      S.workHits = null; S.mbWorkHits = null; S.artistHits = null; S.labelHits = null;
      const oo = call("ooComposerSearch", { q: v }).then(merge).catch(() => {});
      const mbz = call("mbComposerSearch", { q: v }).then(merge).catch(() => {});
      // Œuvres de tous les compositeurs et interprètes, en même temps.
      const works = call("ooOmni", { q: v }).then((d) => { if (S.searchToken === token) { S.workHits = d.results; schedule(); } }).catch(() => {});
      // Œuvres des compositeurs absents d'Open Opus (MusicBrainz).
      const mbWorks = call("mbWorkSearch", { q: v }).then((d) => { if (S.searchToken === token) { S.mbWorkHits = d.results; schedule(); } }).catch(() => {});
      const artists = call("dzArtistSearch", { q: v }).then((d) => { if (S.searchToken === token) { S.artistHits = d; schedule(); } }).catch(() => {});
      const labels = call("searchLabels", { q: v }).then((d) => {
        if (S.searchToken !== token) return;
        S.labelHits = d.filter((l) => !NOT_RECORD_LABEL.test(l.type || "") && !/not for release/i.test(l.disambiguation || "")
          && norm(`${l.name} ${l.disambiguation}`).includes(norm(v)));
        schedule();
      }).catch(() => {});
      await Promise.all([oo, mbz, works, mbWorks, artists, labels]);
      if (S.searchToken === token) { S.searching = false; schedule(); }
    }, 350);
  }

  // --- Données dérivées d'un enregistrement -------------------------------------
  const composerKey = () => norm(S.composer?.name || "").replace(/\s/g, "").slice(0, 5);
  let modeTracks = 1;

  // --- Mouvements et durées -------------------------------------------------------
  // « …Op. 30: I. Allegro ma non tanto (Live) » -> { n: 1, name: "Allegro ma non tanto" }
  const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10, xi: 11, xii: 12 };
  function movementOf(title) {
    const clean = (x) => x.replace(/\s*[([][^)\]]*[)\]]\s*/g, " ").replace(/\s+/g, " ").trim();
    const tail = title.split(/\s[:\-–]\s|:\s/).pop();
    let m = tail.match(/^\s*([ivx]{1,4})\.\s*(.*)$/i);
    if (m && ROMAN[m[1].toLowerCase()]) return { n: ROMAN[m[1].toLowerCase()], name: clean(m[2]) };
    m = tail.match(/^\s*(\d{1,2})[.)]\s*(.*)$/);
    if (m) return { n: +m[1], name: clean(m[2]) };
    m = title.match(/[\s,]([IVX]{1,4})\.\s+([^:,]+)$/);
    if (m && ROMAN[m[1].toLowerCase()]) return { n: ROMAN[m[1].toLowerCase()], name: clean(m[2]) };
    return null;
  }
  // Durée de chaque mouvement (n° -> secondes) ; à défaut de numéros, l'ordre des pistes.
  function movementsOf(e) {
    const out = new Map();
    let numbered = true;
    for (const t of e.tracks) {
      const mv = movementOf(t.title);
      if (!mv) { numbered = false; break; }
      if (!out.has(mv.n)) out.set(mv.n, t.duration || 0);
    }
    if (!numbered) {
      out.clear();
      if (e.tracks.length === modeTracks) e.tracks.forEach((t, i) => out.set(i + 1, t.duration || 0));
    }
    return out;
  }
  const ROM = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  // Nom le plus fréquent de chaque mouvement (« I. Allegro ma non tanto »).
  function movementLabels() {
    const names = new Map();
    for (const e of S.entries.values()) for (const t of e.tracks) {
      const mv = movementOf(t.title);
      if (!mv || mv.n > modeTracks) continue;
      const m = names.get(mv.n) || new Map();
      const key = mv.name.replace(/\s*,\s*/g, " ").toLowerCase();
      m.set(key, { name: mv.name.replace(/\s*,\s*(?=ma |non )/i, " "), n: (m.get(key)?.n || 0) + 1 });
      names.set(mv.n, m);
    }
    return [...names.entries()].sort((a, b) => a[0] - b[0])
      .map(([n, m]) => [n, `${ROM[n] || n}. ${[...m.values()].sort((a, b) => b.n - a.n)[0].name}`]);
  }
  const fmtDur = (s) => {
    s = Math.round(s);
    const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = String(s % 60).padStart(2, "0");
    return hh ? `${hh}:${String(mm).padStart(2, "0")}:${ss}` : `${mm}:${ss}`;
  };
  const TEMPO = ["Très rapide", "Rapide", "Médian", "Lent", "Très lent"];
  const TEMPO_EDGES = [-0.10, -0.04, 0.04, 0.10]; // écart à la médiane
  const tempoOf = (dev) => TEMPO[TEMPO_EDGES.filter((x) => dev > x).length];
  let tempoStats = null; // { median, min, max, n }

  // Durée retenue pour chaque enregistrement (œuvre entière ou un mouvement),
  // écart à la médiane et tranche de tempo.
  function computeTempo(all) {
    for (const { e, d } of all) {
      const movs = movementsOf(e);
      d.hasMov = S.mov === "all" || movs.has(S.mov);
      let dur = 0;
      if (S.mov === "all") {
        if (d.version[0] === "Œuvre complète") {
          dur = movs.size >= modeTracks ? [...movs.values()].reduce((a, b) => a + b, 0)
            : e.tracks.length === modeTracks ? e.tracks.reduce((a, t) => a + (t.duration || 0), 0) : 0;
        }
      } else dur = movs.get(S.mov) || 0;
      d.dur = e.arrangement ? 0 : dur; // arrangements et adaptations : pas comparables
    }
    // Médiane, puis exclusion des valeurs aberrantes (extrait raccourci, mouvements
    // enchaînés dans une même piste…) : plus de 35 % d'écart.
    let durs = all.map(({ d }) => d.dur).filter(Boolean).sort((a, b) => a - b);
    if (durs.length >= 3) {
      const med = durs[Math.floor(durs.length / 2)];
      for (const { d } of all) if (d.dur && Math.abs(d.dur - med) / med > 0.35) d.dur = 0;
      durs = all.map(({ d }) => d.dur).filter(Boolean).sort((a, b) => a - b);
    }
    tempoStats = durs.length >= 3 ? { median: durs[Math.floor(durs.length / 2)], min: durs[0], max: durs[durs.length - 1], n: durs.length } : null;
    for (const { d } of all) {
      d.dev = tempoStats && d.dur ? (d.dur - tempoStats.median) / tempoStats.median : null;
      d.tempo = d.dev != null ? [tempoOf(d.dev)] : [];
    }
  }

  // Nom du compositeur de l'œuvre : mot entier, petite tolérance d'orthographe
  // (Rachmaninov ≈ Rachmaninoff), sans confondre « Berliner » et « Berlioz ».
  function lev(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  function isComposerName(n) {
    const last = norm(S.composer?.name || "").split(" ").pop() || "";
    if (last.length < 3) return false;
    const key = last.slice(0, 5);
    return norm(n).split(" ").some((w) => w === last || (w.startsWith(key) && lev(w, last) <= 2));
  }

  function derive(e) {
    const mb = S.enrich.get(e.id);
    const ck = composerKey();
    const contrib = e.album.contributors.filter((n) => !isComposerName(n) && !/^(various artists|divers|artistes divers|verschiedene)/i.test(n));
    let soloists, instruments = [], conductors, ensembles, guessed = false;
    if (mb) {
      soloists = mb.soloists.map((s) => s.name);
      instruments = mb.soloists.map((s) => s.instrument).filter(Boolean);
      conductors = mb.conductors;
      ensembles = mb.ensembles;
    } else {
      // Sans MusicBrainz : un nom d'ensemble se reconnaît à ses mots-clés ;
      // la personne citée après l'orchestre est en général le chef.
      ensembles = contrib.filter((n) => ENSEMBLE_RE.test(n));
      const persons = contrib.filter((n) => !ENSEMBLE_RE.test(n));
      conductors = [];
      const orch = ensembles.find((n) => /orchest|philharm|symphon|sinfoni|kapelle|gewandhaus|concertgebouw|academy|camerata|chamber/i.test(n));
      if (orch && persons.length > 1) {
        const after = contrib.slice(contrib.indexOf(orch) + 1).filter((n) => persons.includes(n));
        if (after.length) { conductors = [after[after.length - 1]]; guessed = true; }
      }
      soloists = persons.filter((p) => !conductors.includes(p));
    }
    const y = parseInt((mb?.date || e.album.date || "").slice(0, 4), 10);
    return {
      soloists, instruments, conductors, ensembles, guessed,
      label: e.album.label ? [e.album.label] : [],
      decade: y ? [`Années ${Math.floor(y / 10) * 10}`] : [],
      year: y || 0,
      live: mb ? [mb.live ? "Live" : "Studio"] : [],
      placeType: mb?.place ? [PLACE_TYPES[mb.place.type] || mb.place.type || "Autre"] : [],
      place: mb?.place ? [mb.place.name] : [],
      engineers: mb ? mb.engineers : [],
      producers: mb ? mb.producers : [],
      version: [e.arrangement ? "Arrangement / adaptation" : e.tracks.length >= modeTracks ? "Œuvre complète" : "Extrait"],
      trust: [e.suspect?.length ? "Douteux (IA, hors classique…)" : "Classique"],
      mb,
    };
  }

  const FACETS = [
    ["tempo", "Tempo"], ["soloists", "Soliste / interprète"], ["ensembles", "Orchestre / ensemble"], ["conductors", "Chef"],
    ["label", "Label"], ["decade", "Décennie"], ["live", "Live / studio"], ["placeType", "Type de lieu"],
    ["place", "Lieu d'enregistrement"], ["engineers", "Ingénieur du son"], ["producers", "Directeur artistique"],
    ["version", "Version"], ["trust", "Fiabilité"],
  ];

  function computeModeTracks() {
    const counts = new Map();
    for (const e of S.entries.values()) counts.set(e.tracks.length, (counts.get(e.tracks.length) || 0) + 1);
    let best = 1, n = 0;
    for (const [k, v] of counts) if (v > n || (v === n && k > best)) { best = k; n = v; }
    modeTracks = best;
  }

  function filtered(derived, exceptKey) {
    const q = norm(S.text);
    return derived.filter(({ e, d }) => {
      if (d.hasMov === false) return false;
      if (q && !norm(`${e.album.title} ${e.album.contributors.join(" ")} ${e.album.label} ${d.place.join(" ")} ${d.engineers.join(" ")}`).includes(q)) return false;
      for (const [k] of FACETS) {
        if (k === exceptKey) continue;
        const sel = S.sel[k];
        if (sel && sel.size && !d[k].some((v) => sel.has(v))) return false;
      }
      return true;
    });
  }

  function sorted(list) {
    const by = {
      popular: (a, b) => b.e.album.fans - a.e.album.fans,
      recent: (a, b) => b.d.year - a.d.year,
      fast: (a, b) => (a.d.dur || Infinity) - (b.d.dur || Infinity),
      slow: (a, b) => (b.d.dur || -1) - (a.d.dur || -1),
      old: (a, b) => (a.d.year || 9999) - (b.d.year || 9999),
      artist: (a, b) => (a.d.soloists[0] || a.d.ensembles[0] || "~").localeCompare(b.d.soloists[0] || b.d.ensembles[0] || "~"),
    };
    return list.sort(by[S.sort] || by.popular);
  }

  function requestEnrich(ordered) {
    if (!port) return;
    const pending = ordered.filter(({ e }) => !S.enrich.has(e.id)).slice(0, 24).map(({ e }) => e);
    const key = pending.map((e) => e.id).join(",");
    if (key && key !== lastPrio) {
      lastPrio = key;
      pending.forEach((e) => requested.add(e.id));
      port.postMessage({ cmd: "enrich", entries: pending, priority: true });
    }
    const rest = [...S.entries.values()].filter((e) => !requested.has(e.id) && !S.enrich.has(e.id));
    if (rest.length) {
      rest.forEach((e) => requested.add(e.id));
      port.postMessage({ cmd: "enrich", entries: rest, priority: false });
    }
  }

  // --- Rendu ------------------------------------------------------------------
  // Chaque vue est construite une fois, puis mise à jour sur place (patch) :
  // les listes ne sont pas reconstruites et le défilement n'est jamais touché.
  // Coque commune à toutes les pages, construite une fois : la page au milieu,
  // puis en bas la barre de recherche et la barre de menu (œuvres, compositeurs,
  // époques, labels), toujours visibles.
  const TABS = [["home", "Œuvres", "music"], ["composers", "Compositeurs", "feather"], ["epochs", "Époques", "hourglass"], ["labels", "Labels", "disc"]];
  let shell = null;
  function buildShell() {
    const input = h("input", { type: "search", class: "w-search", enterkeyhint: "search", "aria-label": "Rechercher",
      placeholder: "Compositeur, œuvre, interprète, label…", value: S.q, oninput: (e) => onBarSearch(e.target.value) });
    const view = h("div", { class: "w-view" });
    const tabs = TABS.map(([id, label, ic]) => h("button", { class: "w-tab", "data-tab": id, onclick: () => openTab(id) },
      window.__dzIcon(ic, "w-tab-icon"), h("span", { class: "w-tab-label" }, label)));
    // Sur grand écran, l'en-tête du site (ctx.header), le menu et la recherche
    // partagent la ligne du haut (voir .w-shell dans styles.js).
    const root = h("div", { class: "w-shell" },
      ctx.header || "", ctx.banner || "",
      view,
      ctx.player || "", // télécommande du lecteur Deezer (site) : construite une fois, jamais déplacée
      h("div", { class: "w-searchbar", role: "search" }, input),
      h("nav", { class: "w-nav", "aria-label": "Menu" }, tabs));
    return { root, input, view, tabs };
  }
  function patchShell() {
    if (document.activeElement !== shell.input && shell.input.value !== S.q) shell.input.value = S.q;
    for (const t of shell.tabs) t.classList.toggle("on", t.dataset.tab === S.tab);
  }
  function openTab(id) {
    if (S.view === id && S.tab === id) return;
    go(id, { tab: id });
    if (id === "composers") ensureComposers();
  }
  // Saisie dans la barre de recherche : la page de résultats s'ouvre dès la
  // première lettre ; effacer la recherche ramène à la page d'avant.
  function onBarSearch(v) {
    if (v.trim() && S.view !== "search") go("search");
    else if (!v.trim() && S.view === "search") { S.q = ""; S.results = null; return goBack(); }
    onSearchInput(v);
  }

  function render(el) {
    if (container !== el || !shell || !el.contains(shell.root)) {
      container = el;
      shell = buildShell();
      el.replaceChildren(shell.root);
      refs = null;
    }
    patchShell();
    const host = shell.view;
    const key = {
      work: () => `work:${S.work?.id}`, composer: () => `composer:${S.composer?.id}`, omni: () => `omni:${S.omni?.q}`,
      epoch: () => `epoch:${S.epoch?.id}`, artist: () => `artist:${S.artist?.info?.id}`, home: () => "home",
      search: () => "search", composers: () => "composers", epochs: () => "epochs", labels: () => "labels",
      album: () => `album:${S.albumView?.id}`, browse: () => `browse:${S.browse?.id}`,
      label: () => `label:${(S.labelView?.ids || []).join(",")}|${(S.labelView?.off || []).map((o) => o.id).join(",")}|${S.labelView?.infosLoaded}|${!!S.labelView?.candidates}`,
    }[S.view]();
    const views = {
      home: [buildWorks, patchWorks], search: [buildSearch, patchSearch], composer: [buildComposer, patchComposer], work: [buildWork, patchWork],
      omni: [buildOmni, patchOmni], epoch: [buildEpoch, patchEpoch], artist: [buildArtist, patchArtist],
      album: [buildAlbum, patchAlbum], label: [buildLabel, patchLabel], browse: [buildBrowse, patchBrowse],
      composers: [buildComposers, patchComposers], epochs: [buildEpochs, patchEpochs],
      labels: [buildLabels, () => {}],
    };
    if (key !== builtKey || !refs || !host.contains(refs.root)) {
      builtKey = key;
      refs = { root: h("div", { class: "w-root" }) };
      views[S.view][0](refs);
      host.replaceChildren(refs.root);
      views[S.view][1](refs);
      // Retour d'une fiche d'album : on retrouve la liste au même endroit.
      if (restoreKey === key && scrollMemo.has(key)) {
        const saved = scrollMemo.get(key);
        const els = [...refs.root.querySelectorAll(".w-root, .w-scroll, .w-results, .w-facets")].concat(refs.root);
        els.forEach((el, i) => { if (saved[i] && saved[i][0] === el.className) el.scrollTop = saved[i][1]; });
      }
      restoreKey = null;
      return;
    }
    views[S.view][1](refs);
  }

  // Fil d'Ariane, précédé d'un bouton « ← » dès qu'il existe une page précédente.
  const BACK_LABELS = { home: "Œuvres", search: "Recherche", composers: "Compositeurs", epochs: "Époques", labels: "Labels", composer: "Compositeur", work: "Enregistrements", omni: "Liste d'œuvres", browse: "Catalogue",
    epoch: "Époque", artist: "Interprète", album: "Album", label: "Label" };
  function crumbs(...items) {
    return h("nav", { class: "w-crumbs" },
      canGoBack() ? h("button", { class: "w-back", title: `Revenir à : ${BACK_LABELS[backTarget()] || "page précédente"}`, onclick: goBack }, window.__dzIcon("arrow-left")) : null,
      items.map((it, i) => [
        i ? window.__dzIcon("chevron-right", "sep") : null,
        it.onclick ? h("button", { class: "link", onclick: it.onclick }, it.label) : h("span", { class: "cur" }, it.label),
      ]));
  }


  // --- Accueil : recherche unique (compositeurs, œuvres, interprètes) + raccourcis ---
  // Raccourcis de l'accueil : on en coche plusieurs (un type d'œuvre, puis autant
  // d'instruments, formations, genres qu'on veut), puis on ouvre le catalogue des
  // œuvres avec ces filtres croisés (orgue + concertos = concertos pour orgue).
  const TYPE_SHORTCUTS = [
    ["Concertos", { form: ["Concerto"] }], ["Sonates", { form: ["Sonate"] }],
    ["Concertos pour piano", { form: ["Concerto"], instrument: ["Piano"] }], ["Concertos pour violon", { form: ["Concerto"], instrument: ["Violon"] }],
    ["Concertos pour violoncelle", { form: ["Concerto"], instrument: ["Violoncelle"] }], ["Symphonies", { form: ["Symphonie"] }],
    ["Quatuors à cordes", { formation: ["Quatuor"], instrument: ["Cordes"] }], ["Sonates pour piano", { form: ["Sonate"], formation: ["Clavier seul"] }],
    ["Sonates pour violon", { form: ["Sonate"], instrument: ["Violon"] }], ["Trios avec piano", { formation: ["Trio"], instrument: ["Piano"] }],
    ["Quintettes", { formation: ["Quintette"] }], ["Requiem", { form: ["Requiem"] }], ["Messes", { form: ["Messe"] }],
    ["Opéras", { form: ["Opéra"] }], ["Ballets", { form: ["Ballet"] }], ["Préludes", { form: ["Prélude"] }],
    ["Nocturnes", { form: ["Nocturne"] }], ["Variations", { form: ["Variations"] }], ["Cantates", { form: ["Cantate"] }],
    ["Poèmes symphoniques", { form: ["Poème symphonique"] }], ["Lieder et mélodies", { form: ["Mélodie / lied"] }],
  ];
  const INSTRUMENT_SHORTCUTS = ["Piano", "Violon", "Violoncelle", "Alto", "Orgue", "Clavecin", "Guitare", "Harpe", "Flûte", "Hautbois",
    "Clarinette", "Basson", "Cor", "Trompette", "Voix", "Chœur"];
  const FORMATIONS = ["Instrument seul", "Clavier seul", "Duo", "Trio", "Quatuor", "Quintette", "Sextuor et plus", "Musique de chambre (autre)",
    "Soliste et orchestre", "Orchestre", "Chœur", "Voix (mélodies, lieder, airs)", "Scène (opéra, ballet)"];
  const CLASSICAL_LABELS = ["Deutsche Grammophon", "Decca", "Harmonia Mundi", "Hyperion", "Chandos", "BIS", "Alpha Classics", "Naxos", "Erato",
    "Sony Classical", "Warner Classics", "ECM New Series", "Archiv Produktion", "Channel Classics", "Pentatone", "Linn Records", "Ondine",
    "Glossa", "Ricercar", "Mirare", "Aparté", "cpo"];

  const EPOCHS = [
    ["Medieval", "Médiéval"], ["Renaissance", "Renaissance"], ["Baroque", "Baroque"], ["Classical", "Classique"],
    ["Early Romantic", "Premier romantisme"], ["Romantic", "Romantique"], ["Late Romantic", "Romantisme tardif"],
    ["20th Century", "XXᵉ siècle"], ["Post-War", "Après-guerre"], ["21st Century", "XXIᵉ siècle"],
  ];
  const EPOCH_FR = Object.fromEntries(EPOCHS);

  const year4 = (d) => (d || "").slice(0, 4);

  // --- Accueil : filtres d'œuvres cumulables -------------------------------------
  const TYPE_PRESETS = new Map(TYPE_SHORTCUTS);
  const PICK_ROWS = ["form", "instrument", "formation", "genre"];
  const PICK_NONE = { form: [], instrument: [], formation: [], genre: [], essential: false };
  // Filtres du catalogue (rubrique → valeurs) correspondant aux choix de l'accueil.
  // Dans une même rubrique les valeurs s'additionnent (piano ou orgue) ; d'une
  // rubrique à l'autre elles se croisent (concerto et orgue).
  function pickSel(p) {
    const sel = {};
    for (const k of PICK_ROWS) if (p[k].length) sel[k] = new Set(p[k]);
    return sel;
  }
  const pickEmpty = (p) => PICK_ROWS.every((k) => !p[k].length) && !p.essential;
  // Un type d'œuvre (« Concertos pour piano ») est un raccourci qui règle la forme
  // et, s'il y a lieu, l'instrument ou la formation. Il est allumé quand ses
  // valeurs sont choisies (même forme, instrument ou formation compris).
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  function typeOn(p, label) {
    const t = TYPE_PRESETS.get(label);
    return sameSet(t.form || [], p.form) && Object.entries(t).every(([k, vals]) => k === "form" || vals.every((v) => p[k].includes(v)));
  }
  const pickHas = (p, row, v) => (row === "type" ? typeOn(p, v) : row === "essential" ? p.essential : p[row].includes(v));
  // Choix obtenus en touchant une puce. Un type remplace la forme (et l'instrument
  // ou la formation qu'il précise) ; les autres puces se cumulent dans leur rubrique.
  // only : rubrique réduite à cette seule valeur (compte affiché sur chaque puce).
  function pickWith(p, row, v, only = false) {
    const q = { ...p };
    if (row === "type") {
      const t = TYPE_PRESETS.get(v);
      if (!only && typeOn(p, v)) { q.form = []; for (const [k, vals] of Object.entries(t)) q[k] = q[k].filter((x) => !vals.includes(x)); }
      else { q.form = t.form || []; for (const [k, vals] of Object.entries(t)) if (k !== "form") q[k] = [...vals]; }
    } else if (row === "essential") q.essential = only || !p.essential;
    else q[row] = only ? [v] : p[row].includes(v) ? p[row].filter((x) => x !== v) : [...p[row], v];
    return q;
  }
  // Intitulé : le type le plus précis qui s'applique, puis les autres choix.
  function pickLabel(p) {
    const types = TYPE_SHORTCUTS.filter(([label]) => p.form.length && typeOn(p, label))
      .sort((a, b) => Object.values(b[1]).flat().length - Object.values(a[1]).flat().length);
    const t = types[0];
    const covered = new Set(t ? Object.values(t[1]).flat() : []);
    const parts = [t?.[0], ...PICK_ROWS.flatMap((k) => p[k].filter((v) => !covered.has(v)))].filter(Boolean);
    if (p.essential) parts.push(parts.length ? "incontournables" : "Les incontournables");
    return parts.join(" · ");
  }
  function pickChip(r, row, v) {
    const btn = h("button", { class: "chip", onclick: () => {
      S.pick = pickWith(S.pick, row, v);
      ensureIndex();
      patchWorks(r);
    } }, v, h("span", { class: "n" }));
    (r.pickChips || (r.pickChips = [])).push({ row, v, btn });
    return btn;
  }
  // Raccourcis de l'accueil : les combinaisons de filtres ouvertes le plus souvent
  // (à partir de la 2e fois), retenues par le navigateur. Le × d'un raccourci
  // efface son historique : il ne revient que s'il est de nouveau ouvert 2 fois.
  const SHORTCUT_KEY = "dzc-shortcuts", SHORTCUT_MIN = 2, SHORTCUT_MAX = 6;
  const loadShortcuts = () => { try { return JSON.parse(localStorage.getItem(SHORTCUT_KEY)) || {}; } catch { return {}; } };
  const saveShortcuts = (m) => { try { localStorage.setItem(SHORTCUT_KEY, JSON.stringify(m)); } catch {} };
  const pickKey = (p) => JSON.stringify([...PICK_ROWS.map((k) => [...p[k]].sort()), !!p.essential]);
  function recordShortcut(p) {
    const m = loadShortcuts(), k = pickKey(p);
    m[k] = { pick: p, label: pickLabel(p), n: (m[k]?.n || 0) + 1, last: Date.now() };
    // On garde les 30 plus récents pour que la liste ne grossisse pas sans fin.
    const keep = Object.entries(m).sort((a, b) => b[1].last - a[1].last).slice(0, 30);
    saveShortcuts(Object.fromEntries(keep));
  }
  function topShortcuts() {
    return Object.entries(loadShortcuts()).filter(([, v]) => v.n >= SHORTCUT_MIN && v.pick)
      .sort((a, b) => b[1].n - a[1].n || b[1].last - a[1].last).slice(0, SHORTCUT_MAX);
  }
  function removeShortcut(k) { const m = loadShortcuts(); delete m[k]; saveShortcuts(m); }
  function openPick() {
    const p = S.pick;
    recordShortcut(p);
    openBrowse(pickLabel(p) || "Toutes les œuvres", Object.fromEntries(Object.entries(pickSel(p)).map(([k, set]) => [k, [...set]])), { essential: p.essential });
  }
  let pickCountsKey = "", pickCounts = null;
  function patchPick(r) {
    if (!r.pickChips) return;
    const p = S.pick;
    // Nombre d'œuvres de chaque puce, croisée avec les autres choix (index chargé).
    const key = `${INDEX?.length}|${JSON.stringify(p)}`;
    if (INDEX && key !== pickCountsKey) {
      pickCountsKey = key;
      const count = (q) => { const sel = pickSel(q); return INDEX.reduce((n, x) => n + (indexPass(x, sel, q.essential) ? 1 : 0), 0); };
      pickCounts = { total: count(p), chips: r.pickChips.map(({ row, v }) => count(pickWith(p, row, v, true))) };
    }
    const counted = INDEX && pickCounts && pickCountsKey === key;
    r.pickChips.forEach(({ row, v, btn }, i) => {
      const on = pickHas(p, row, v), n = counted ? pickCounts.chips[i] : null;
      btn.className = `chip${on ? " sel" : ""}${n === 0 && !on ? " zero" : ""}`;
      btn.title = n == null ? "" : `${n} œuvre${n > 1 ? "s" : ""}${pickEmpty(p) ? "" : " avec les autres choix"}`;
      btn.lastChild.textContent = n == null || pickEmpty(p) ? "" : ` ${n}`;
    });
    if (pickEmpty(p)) { r.pickBar.hidden = true; return; }
    r.pickBar.hidden = false;
    const total = counted ? pickCounts.total : null;
    const ip = indexProgress;
    r.pickBar.replaceChildren(
      h("div", { class: "w-pickbar-sum" }, h("span", { class: "strong" }, pickLabel(p)),
        h("span", { class: "small" }, h("span", { class: "muted" }, INDEX ? `${total} œuvre${total > 1 ? "s" : ""}`
          : ip?.error ? `Catalogue indisponible : ${ip.error}` : `Préparation du catalogue… ${ip ? `${ip.done} / ${ip.total}` : ""}`),
          " · ", h("button", { class: "link small", onclick: () => { S.pick = { ...PICK_NONE }; patchWorks(r); } }, "effacer"))),
      h("button", { class: "btn primary", disabled: total === 0, onclick: openPick }, "Voir les œuvres", window.__dzIcon("arrow-right")));
  }

  // Onglet « Œuvres » (page d'accueil) : filtres cumulables vers le catalogue,
  // une ligne de puces par famille, toutes visibles (les onglets ajoutaient un clic).
  function buildWorks(r) {
    r.pickBar = h("div", { class: "w-pickbar", hidden: true });
    const row = (label, chips) => h("div", { class: "w-chiprow" }, h("span", { class: "muted small lbl" }, label), chips);
    r.root.append(h("div", { class: "w-scroll" },
      h("div", { class: "w-section-head" }, h("h2", {}, "Parcourir les œuvres"),
        h("button", { class: "link small", onclick: () => openBrowse("Toutes les œuvres", {}) }, "tout le catalogue", window.__dzIcon("arrow-right"))),
      r.shortcuts = h("div", { class: "w-shortcuts", "aria-label": "Raccourcis" }),
      h("div", { class: "muted small" }, "Cochez un type d'œuvre, un instrument, une formation, un genre… puis « Voir les œuvres » : les choix se croisent (Orgue + Concertos = concertos pour orgue)."),
      h("div", { class: "w-chiprows" },
        row("Type d'œuvre", TYPE_SHORTCUTS.map(([label]) => pickChip(r, "type", label))),
        row("Instrument", INSTRUMENT_SHORTCUTS.map((i) => pickChip(r, "instrument", i))),
        row("Formation", FORMATIONS.map((f) => pickChip(r, "formation", f))),
        row("Genre", Object.values(GENRES).map((g) => pickChip(r, "genre", g))),
        row("Sélection", [pickChip(r, "essential", "★ Les incontournables")])),
      r.pickBar,
      // Extension : réglage en bas de l'accueil (le site a sa roue dentée).
      ctx.homeFooter === null ? "" : ctx.homeFooter ? ctx.homeFooter() : h("label", { class: "pref small muted" },
        h("input", { type: "checkbox", checked: ctx.prefs().inApp !== false, onchange: (e) => ctx.setPref("inApp", e.target.checked) }),
        " Ouvrir les albums sans recharger la page (décochez si un clic sur un album ne fait rien)")));
  }
  function patchWorks(r) {
    patchShortcuts(r);
    patchPick(r);
  }
  let shortcutsKey = null;
  function patchShortcuts(r) {
    const list = topShortcuts();
    const key = `${INDEX?.length}|${JSON.stringify(list.map(([k]) => k))}`;
    if (key === shortcutsKey && r.shortcuts.childElementCount === list.length) return;
    shortcutsKey = key;
    const count = (p) => { const sel = pickSel(p); return INDEX.reduce((n, x) => n + (indexPass(x, sel, p.essential) ? 1 : 0), 0); };
    r.shortcuts.hidden = !list.length;
    r.shortcuts.replaceChildren(...list.map(([k, v]) => {
      const n = INDEX ? count(v.pick) : null;
      return h("div", { class: "w-shortcut" },
        h("button", { class: "w-shortcut-open", type: "button", onclick: () => { S.pick = { ...PICK_NONE, ...v.pick }; openPick(); } },
          h("span", { class: "strong" }, v.label || "Toutes les œuvres"),
          h("span", { class: "muted small" }, n == null ? `ouvert ${v.n} fois` : `${n} œuvre${n > 1 ? "s" : ""}`)),
        h("button", { class: "w-shortcut-x", type: "button", title: "Retirer ce raccourci", "aria-label": `Retirer le raccourci ${v.label}`,
          onclick: () => { removeShortcut(k); patchShortcuts(r); } }, window.__dzIcon("x")));
    }));
  }

  // Résultats de la barre de recherche (compositeurs, œuvres, interprètes, labels).
  function buildSearch(r) {
    r.results = h("div", { class: "w-sections" });
    r.root.append(h("div", { class: "w-scroll" }, h("h2", {}, "Recherche"), r.results));
  }

  // Onglet « Compositeurs » : les plus connus, puis tous ceux d'Open Opus.
  function ensureComposers() {
    if (!S.popular) call("ooPopularComposers").then((p) => { S.popular = p; schedule(); }).catch(() => {});
    if (!S.allComposers) call("ooAllComposers").then((p) => { S.allComposers = p; schedule(); }).catch(() => { S.allComposers = []; schedule(); });
  }
  function buildComposers(r) {
    ensureComposers();
    r.popular = h("div", { class: "w-composers" });
    r.all = h("div", { class: "w-composers" });
    r.count = h("span", { class: "muted small" });
    r.root.append(h("div", { class: "w-scroll" },
      h("h2", {}, "Compositeurs"),
      h("h3", {}, "Les plus écoutés"),
      r.popular,
      h("div", { class: "w-section-head" }, h("h3", {}, "Tous les compositeurs"), r.count),
      h("div", { class: "w-toolbar" }, h("input", { type: "search", placeholder: "Filtrer par nom…", value: S.cfText,
        oninput: (e) => { S.cfText = e.target.value; patchComposers(r); } })),
      h("div", { class: "muted small" }, "Les autres compositeurs (moins connus) se trouvent avec la barre de recherche."),
      r.all));
  }
  function patchComposers(r) {
    if (r.popular.childElementCount !== (S.popular || []).length) r.popular.replaceChildren(...(S.popular || []).map(composerCard));
    if (!S.allComposers) { r.all.replaceChildren(h("div", { class: "muted" }, "Chargement…")); return; }
    const q = norm(S.cfText);
    const list = S.allComposers.filter((c) => !q || norm(`${c.complete_name} ${c.name}`).includes(q))
      .sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    const key = `${q}|${list.length}`;
    r.count.textContent = `${list.length} compositeur${list.length > 1 ? "s" : ""}`;
    if (r.all.dataset.key !== key) { r.all.dataset.key = key; r.all.replaceChildren(...list.map(composerCard)); }
  }

  // Onglet « Époques » : chaque époque, ses dates et quelques compositeurs.
  const EPOCH_YEARS = {
    Medieval: "avant 1400", Renaissance: "1400 – 1600", Baroque: "1600 – 1750", Classical: "1750 – 1820", "Early Romantic": "1800 – 1850",
    Romantic: "1830 – 1900", "Late Romantic": "1870 – 1920", "20th Century": "1900 – 1950", "Post-War": "1945 – 2000", "21st Century": "depuis 2000",
  };
  function buildEpochs(r) {
    ensureComposers();
    r.list = h("div", { class: "w-works" });
    r.root.append(h("div", { class: "w-scroll" }, h("h2", {}, "Époques"), r.list));
  }
  function patchEpochs(r) {
    const key = String(S.allComposers?.length || 0);
    if (r.list.dataset.key === key) return;
    r.list.dataset.key = key;
    r.list.replaceChildren(...EPOCHS.map(([id, label]) => {
      const names = (S.allComposers || []).filter((c) => c.epoch === id)
        .sort((a, b) => (parseInt(a.birth, 10) || 0) - (parseInt(b.birth, 10) || 0)).map((c) => c.name);
      return h("button", { class: "w-work", onclick: () => openEpoch(id, label) },
        h("div", {}, h("div", { class: "strong" }, label),
          h("div", { class: "muted small" }, [EPOCH_YEARS[id], names.slice(0, 5).join(", ") + (names.length > 5 ? "…" : "")].filter(Boolean).join(" · "))),
        names.length ? h("span", { class: "tag" }, `${names.length}`) : "");
    }));
  }

  // Onglet « Labels » : les grands labels classiques (sous-labels regroupés).
  function buildLabels(r) {
    r.root.append(h("div", { class: "w-scroll" },
      h("h2", {}, "Labels"),
      h("div", { class: "muted small" }, "Chaque label s'ouvre avec ses sous-labels réunis, que l'on peut ensuite filtrer. Les autres labels se trouvent avec la barre de recherche."),
      h("div", { class: "w-works" }, CLASSICAL_LABELS.map((l) => h("button", { class: "w-work", onclick: () => openLabelByName(l) },
        h("div", { class: "strong" }, l), h("span", { class: "tag" }, "Label"))))));
  }

  function composerCard(c) {
    const img = h("img", { src: c.portrait, alt: "", loading: "lazy" });
    img.addEventListener("error", () => img.replaceWith(h("div", { class: "ph" }, (c.name || "?")[0])));
    return h("button", { class: "w-composer", onclick: () => openComposer(c) },
      c.portrait ? img : h("div", { class: "ph" }, (c.name || "?")[0]),
      h("div", {}, h("div", { class: "strong" }, c.complete_name || c.name),
        h("div", { class: "muted small" }, [c.birth && `${c.birth}–${c.death || ""}`, EPOCH_FR[c.epoch] || c.epoch, c.source === "mb" ? "MusicBrainz" : ""].filter(Boolean).join(" · "))));
  }
  function artistCard(a) {
    const img = h("img", { src: a.picture, alt: "", loading: "lazy" });
    img.addEventListener("error", () => img.replaceWith(h("div", { class: "ph" }, (a.name || "?")[0])));
    return h("button", { class: "w-composer", onclick: () => openArtist(a) },
      a.picture ? img : h("div", { class: "ph" }, (a.name || "?")[0]),
      h("div", {}, h("div", { class: "strong" }, a.name),
        h("div", { class: "muted small" }, `${a.nbAlbums} album${a.nbAlbums > 1 ? "s" : ""} sur Deezer`)));
  }
  function workRow(c, w, { withComposer = true } = {}) {
    const sub = [withComposer ? c.complete_name || c.name : "", w.subtitle].filter(Boolean).join(" · ");
    return h("button", { class: "w-work", onclick: () => openWorkOf(c, w) },
      h("div", {}, h("div", { class: "strong" }, w.title, w.popular ? h("span", { class: "star", title: "Œuvre populaire (selon Open Opus)" }, " ★") : ""),
        sub ? h("div", { class: "muted small" }, sub) : ""),
      w.genre ? h("span", { class: "tag" }, GENRES[w.genre] || w.genre) : "");
  }

  // Liste d'œuvres regroupée par compositeur : compositeurs dans l'ordre
  // chronologique (époque, puis année de naissance), incontournables en tête de
  // chaque groupe. limit : nombre d'œuvres à afficher (les groupes restent entiers).
  function groupedWorks(items, limit = Infinity) {
    const groups = new Map();
    for (const it of items) {
      const id = it.c?.id || it.c?.complete_name || "?";
      if (!groups.has(id)) groups.set(id, { c: it.c, works: [] });
      groups.get(id).works.push(it.w);
    }
    const epochIdx = (c) => { const i = EPOCHS.findIndex(([id]) => id === c?.epoch); return i < 0 ? 99 : i; };
    const ordered = [...groups.values()].sort((a, b) => epochIdx(a.c) - epochIdx(b.c)
      || (parseInt(a.c?.birth, 10) || 9999) - (parseInt(b.c?.birth, 10) || 9999) || (a.c?.name || "").localeCompare(b.c?.name || ""));
    const rank = (w) => (w.recommended ? 2 : 0) + (w.popular ? 1 : 0);
    const nodes = [];
    let shown = 0;
    for (const g of ordered) {
      if (shown >= limit) break;
      g.works.sort((a, b) => rank(b) - rank(a) || a.title.localeCompare(b.title, undefined, { numeric: true }));
      const c = g.c || {};
      nodes.push(h("section", { class: "w-group" },
        h("div", { class: "w-group-head" },
          h("button", { class: "link w-group-name", title: "Voir toutes les œuvres de ce compositeur", onclick: () => openComposer(c) }, c.complete_name || c.name || "?"),
          h("span", { class: "muted small" }, [c.birth && `${c.birth}–${c.death || ""}`, EPOCH_FR[c.epoch] || c.epoch, `${g.works.length} œuvre${g.works.length > 1 ? "s" : ""}`].filter(Boolean).join(" · "))),
        h("div", { class: "w-works" }, g.works.map((w) => workRow(c, w, { withComposer: false })))));
      shown += g.works.length;
    }
    return { nodes, shown, groups: ordered.length };
  }
  // Œuvres affichées dans la recherche : celles d'Open Opus, puis à part celles des
  // compositeurs absents d'Open Opus (MusicBrainz).
  function searchWorks() {
    const ooHits = S.workHits || [], mbHits = S.mbWorkHits || [];
    return { oo: ooHits.slice(0, 8), mb: mbHits.slice(0, 6), more: ooHits.length > 8 || ooHits.length === 20 || mbHits.length > 6 };
  }

  function patchSearch(r) {
    const searching = Array.isArray(S.results);
    const works = searchWorks();
    const section = (title, body, more) => h("section", { class: "w-section" }, h("div", { class: "w-section-head" }, h("h3", {}, title), more || ""), body);
    r.results.replaceChildren(...[
      searching && S.results.length ? section("Compositeurs", h("div", { class: "w-composers" }, S.results.map(composerCard))) : "",
      searching && works.oo.length ? section("Œuvres", h("div", { class: "w-works" }, works.oo.map((x) => workRow(x.composer, x.work))),
        works.more ? h("button", { class: "link small", onclick: () => openOmni(S.q.trim()) }, "toutes les œuvres", window.__dzIcon("arrow-right")) : "") : "",
      searching && works.mb.length ? section("Œuvres d'autres compositeurs", h("div", { class: "w-works" }, works.mb.map((x) => workRow(x.composer, x.work))),
        !works.oo.length && works.more ? h("button", { class: "link small", onclick: () => openOmni(S.q.trim()) }, "toutes les œuvres", window.__dzIcon("arrow-right")) : "") : "",
      searching && S.artistHits?.length ? section("Interprètes", h("div", { class: "w-composers" }, S.artistHits.slice(0, 6).map(artistCard))) : "",
      searching && S.labelHits?.length ? section("Labels", h("div", { class: "w-works" }, S.labelHits.slice(0, 6).map((l) =>
        h("button", { class: "w-work", onclick: () => openLabels([l.id]) },
          h("div", {}, h("div", { class: "strong" }, l.name), h("div", { class: "muted small" }, [l.disambiguation, l.type, l.country, l.begin && year4(l.begin)].filter(Boolean).join(" · "))),
          h("span", { class: "tag" }, "Label"))))) : "",
      S.searching ? h("div", { class: "muted small" }, "Recherche…") : "",
      searching && !S.searching && !S.results.length && !works.oo.length && !works.mb.length && !S.artistHits?.length && !S.labelHits?.length ? h("div", { class: "muted" }, "Aucun résultat.") : "",
      !searching && !S.searching ? h("div", { class: "muted" }, "Tapez au moins 3 lettres.") : "",
    ].flat());
  }

  // --- Œuvres d'un type, tous compositeurs, avec filtres --------------------------
  const EPOCH_ORDER = EPOCHS.map(([id]) => id);
  const OMNI_FACETS = [["epoch", "Époque"], ["composer", "Compositeur"], ["genre", "Genre"], ["instrument", "Instrument"]];
  const omniValues = (x) => ({
    epoch: [EPOCH_FR[x.composer.epoch] || x.composer.epoch].filter(Boolean),
    composer: [x.composer.complete_name || x.composer.name],
    genre: [GENRES[x.work.genre] || x.work.genre].filter(Boolean),
    instrument: titleTags(`${x.work.title} ${x.work.subtitle}`, INSTRUMENTS),
  });

  function buildOmni(r) {
    const o = S.omni;
    r.status = h("div", { class: "muted small" });
    r.facets = h("div", { class: "w-facets-body" });
    r.list = h("div", { class: "w-works" });
    r.tail = h("div", { class: "tail" });
    r.count = h("span", { class: "muted small" });
    r.filterBtn = h("button", { class: "btn w-filter-btn", onclick: () => r.root.classList.add("show-filters") }, "Filtres");
    r.root.append(
      h("div", { class: "w-workhead" },
        crumbs({ label: "Œuvres", onclick: goHome }, { label: o.label }),
        h("h2", {}, o.label), r.status),
      h("div", { class: "w-cols" },
        h("aside", { class: "w-facets" },
          h("div", { class: "w-facets-head" }, h("span", { class: "strong" }, "Filtres"),
            h("button", { class: "btn primary", onclick: () => r.root.classList.remove("show-filters") }, "Voir les résultats")),
          r.facets),
        h("section", { class: "w-results" },
          h("div", { class: "w-toolbar" },
            r.filterBtn,
            h("input", { type: "search", placeholder: "Filtrer : titre, compositeur, op. …", value: o.text,
              oninput: (e) => { o.text = e.target.value; patchOmni(r); } }),
            h("label", { class: "small" }, h("input", { type: "checkbox", checked: o.popularOnly,
              onchange: (e) => { o.popularOnly = e.target.checked; patchOmni(r); } }), " Populaires et recommandées"),
            r.count),
          r.list, r.tail)));
  }

  function patchOmni(r) {
    const o = S.omni;
    const all = o.results.map((x) => ({ x, v: omniValues(x) }));
    const q = norm(o.text);
    const pass = ({ x, v }, except) => {
      if (o.popularOnly && !x.work.popular && !x.work.recommended) return false;
      if (q && !norm(`${x.work.title} ${x.work.subtitle} ${x.composer.complete_name}`).includes(q)) return false;
      for (const [k] of OMNI_FACETS) {
        if (k === except) continue;
        const sel = o.sel[k];
        if (sel?.size && !v[k].some((val) => sel.has(val))) return false;
      }
      return true;
    };
    r.status.textContent = o.loading ? `Chargement des œuvres… ${o.results.length}` : `${o.results.length} œuvres de ${new Set(o.results.map((x) => x.composer.id)).size} compositeurs`;
    r.facets.replaceChildren(...OMNI_FACETS.map(([k, label]) => {
      const counts = new Map();
      for (const it of all) if (pass(it, k)) for (const val of it.v[k]) counts.set(val, (counts.get(val) || 0) + 1);
      const sel = o.sel[k] || new Set();
      for (const val of sel) if (!counts.has(val)) counts.set(val, 0);
      if (!counts.size) return "";
      const items = [...counts.entries()].sort(k === "epoch"
        ? (a, b) => EPOCH_ORDER.indexOf(EPOCHS.find(([, fr]) => fr === a[0])?.[0]) - EPOCH_ORDER.indexOf(EPOCHS.find(([, fr]) => fr === b[0])?.[0])
        : (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const limit = o.open[k] || k === "epoch" ? items.length : 8;
      return h("div", { class: "w-facet" },
        h("div", { class: "w-facet-title" }, label, sel.size ? h("button", { class: "link small", onclick: () => { o.sel[k] = new Set(); patchOmni(r); } }, "effacer") : ""),
        items.filter(([val], i) => i < limit || sel.has(val)).map(([val, n]) => h("label", { class: `w-opt${sel.has(val) ? " on" : ""}` },
          h("input", { type: "checkbox", checked: sel.has(val), onchange: (e) => {
            const set = o.sel[k] || (o.sel[k] = new Set());
            e.target.checked ? set.add(val) : set.delete(val);
            patchOmni(r);
          } }),
          h("span", { class: "v" }, val), h("span", { class: "n" }, n))),
        items.length > limit || o.open[k] ? (items.length > 8 && k !== "epoch" ? h("button", { class: "link small", onclick: () => { o.open[k] = !o.open[k]; patchOmni(r); } }, o.open[k] ? "moins" : `+ ${items.length - 8} autres`) : "") : "");
    }));
    // Ordre : époque, puis compositeur, puis titre.
    const list = all.filter((it) => pass(it)).sort((a, b) =>
      (EPOCH_ORDER.indexOf(a.x.composer.epoch) - EPOCH_ORDER.indexOf(b.x.composer.epoch))
      || (a.x.composer.name || "").localeCompare(b.x.composer.name || "")
      || a.x.work.title.localeCompare(b.x.work.title, undefined, { numeric: true }));
    const active = Object.values(o.sel).reduce((n, set) => n + (set?.size || 0), 0);
    r.filterBtn.textContent = active ? `Filtres (${active})` : "Filtres";
    r.count.textContent = `${list.length} œuvre${list.length > 1 ? "s" : ""}`;
    const key = list.map((it) => it.x.work.id).join(",");
    if (r.list.dataset.key !== key) { r.list.dataset.key = key; r.list.replaceChildren(...groupedWorks(list.map((it) => ({ c: it.x.composer, w: it.x.work }))).nodes); }
    r.tail.replaceChildren(
      o.error ? h("div", { class: "error" }, o.error) : "",
      !o.loading && !list.length ? h("div", { class: "muted empty" }, o.results.length ? "Aucune œuvre ne correspond à ces filtres." : "Aucune œuvre trouvée.") : "");
  }

  // --- Compositeurs d'une époque -------------------------------------------------
  function buildEpoch(r) {
    r.list = h("div", { class: "w-composers" });
    r.root.append(h("div", { class: "w-scroll" },
      crumbs({ label: "Œuvres", onclick: goHome }, { label: S.epoch.label }),
      h("h2", {}, S.epoch.label), r.list));
  }
  function patchEpoch(r) {
    const e = S.epoch;
    if (e.error) r.list.replaceChildren(h("div", { class: "error" }, e.error));
    else if (!e.composers) r.list.replaceChildren(h("div", { class: "muted" }, "Chargement…"));
    else if (r.list.childElementCount !== e.composers.length) r.list.replaceChildren(...e.composers.map(composerCard));
  }

  // Compositeur : liste de ses œuvres, filtrable par genre, forme, instrument.
  function buildComposer(r) {
    const c = S.composer;
    r.chips = h("div", { class: "w-chiprows" });
    r.list = h("div", { class: "w-works" });
    r.count = h("span", { class: "muted small" });
    r.root.append(h("div", { class: "w-scroll" },
      crumbs({ label: "Œuvres", onclick: goHome }, { label: c.complete_name || c.name }),
      h("div", { class: "w-composer-head" },
        c.portrait ? h("img", { src: c.portrait, alt: "" }) : null,
        h("div", {}, h("h2", {}, c.complete_name || c.name),
          h("div", { class: "muted" }, [c.birth && `${c.birth}–${c.death || ""}`, EPOCH_FR[c.epoch] || c.epoch].filter(Boolean).join(" · ")))),
      h("div", { class: "w-toolbar" },
        h("input", { type: "search", placeholder: "Filtrer les œuvres : concerto, op. 18, sonate…", value: S.wf.text,
          oninput: (e) => { S.wf.text = e.target.value; patchComposer(r); } }),
        h("label", { class: "small" }, h("input", { type: "checkbox", checked: S.wf.popularOnly,
          onchange: (e) => { S.wf.popularOnly = e.target.checked; patchComposer(r); } }), " Œuvres populaires et recommandées"),
        h("span", { class: "muted small", title: "Selon Open Opus. « Recommandée » : œuvre jugée essentielle, sans étoile." }, "★ = œuvre populaire"),
        r.count),
      r.chips, r.list));
  }
  function patchComposer(r) {
    if (!S.works) {
      r.list.replaceChildren(h("div", { class: "muted" }, S.composer?.source === "mb"
        ? "Chargement des œuvres depuis MusicBrainz (quelques secondes la première fois)…" : "Chargement des œuvres…"));
      return;
    }
    if (S.works.error) { r.list.replaceChildren(h("div", { class: "error" }, S.works.error)); return; }
    const f = S.wf, q = norm(f.text);
    const pass = (w, except) =>
      (except === "genre" || f.genre === "all" || (w.genre || "Autre") === f.genre) &&
      (except === "form" || !f.form || w.forms.includes(f.form)) &&
      (except === "instrument" || !f.instrument || w.instruments.includes(f.instrument)) &&
      (!f.popularOnly || w.popular || w.recommended) &&
      (!q || norm(`${w.title} ${w.subtitle}`).includes(q));
    const countBy = (except, get) => {
      const m = new Map();
      for (const w of S.works) if (pass(w, except)) for (const v of get(w)) m.set(v, (m.get(v) || 0) + 1);
      return [...m.entries()].sort((a, b) => b[1] - a[1]);
    };
    const chipRow = (title, key, entries, labelOf = (v) => v) => entries.length ? h("div", { class: "w-chiprow" },
      h("span", { class: "muted small lbl" }, title),
      [["__all", null]].concat(entries).map(([v, n]) => {
        const val = v === "__all" ? (key === "genre" ? "all" : null) : v;
        const on = f[key] === val;
        return h("button", { class: `chip${on ? " sel" : ""}`, onclick: () => { f[key] = val; patchComposer(r); } },
          v === "__all" ? "Tous" : `${labelOf(v)} `, v === "__all" ? "" : h("span", { class: "n" }, n));
      })) : "";
    r.chips.replaceChildren(
      chipRow("Genre", "genre", countBy("genre", (w) => [w.genre || "Autre"]), (v) => GENRES[v] || v),
      chipRow("Forme", "form", countBy("form", (w) => w.forms).slice(0, 16)),
      chipRow("Instrument", "instrument", countBy("instrument", (w) => w.instruments).slice(0, 14)));
    const list = S.works.filter((w) => pass(w))
      .sort((a, b) => (b.popular + b.recommended) - (a.popular + a.recommended) || a.title.localeCompare(b.title, undefined, { numeric: true }));
    r.count.textContent = `${list.length} œuvre${list.length > 1 ? "s" : ""}`;
    r.list.replaceChildren(...list.map((w) => h("button", { class: "w-work", onclick: () => openWork(w) },
      h("div", {}, h("div", { class: "strong" }, w.title, w.popular ? h("span", { class: "star", title: "Œuvre populaire : parmi les plus jouées et les plus connues du compositeur (selon Open Opus)" }, " ★") : ""),
        w.subtitle ? h("div", { class: "muted small" }, w.subtitle) : ""),
      w.genre ? h("span", { class: "tag" }, GENRES[w.genre] || w.genre) : "")));
  }

  // Œuvre : enregistrements disponibles sur Deezer + facettes.
  function buildWork(r) {
    const c = S.composer, w = S.work;
    r.status = h("div", { class: "w-status" });
    // Filtres : colonne de gauche ; sur écran étroit, panneau qui glisse depuis le bas.
    r.facets = h("div", { class: "w-facets-body" });
    r.filterBtn = h("button", { class: "btn w-filter-btn", onclick: () => r.root.classList.add("show-filters") }, "Filtres");
    const facetsBox = h("aside", { class: "w-facets" },
      h("div", { class: "w-facets-head" }, h("span", { class: "strong" }, "Filtres"),
        h("button", { class: "btn primary", onclick: () => r.root.classList.remove("show-filters") }, "Voir les résultats")),
      r.facets);
    r.grid = h("div", { class: "grid w-grid" });
    r.tail = h("div", { class: "tail" });
    r.count = h("span", { class: "muted small" });
    r.root.append(
      h("div", { class: "w-workhead" },
        crumbs({ label: "Œuvres", onclick: goHome }, { label: c.complete_name || c.name, onclick: () => openComposer(c) }, { label: w.title }),
        h("h2", {}, w.title), r.movs = h("div", { class: "w-movs" }), r.status),
      h("div", { class: "w-cols" },
        facetsBox,
        h("section", { class: "w-results" },
          h("div", { class: "w-toolbar" },
            r.filterBtn,
            h("input", { type: "search", placeholder: "Filtrer : interprète, orchestre, label, lieu…", value: S.text,
              oninput: (e) => { S.text = e.target.value; S.shown = PAGE; patchWork(r); } }),
            h("span", { class: "select" }, h("select", { onchange: (e) => { S.sort = e.target.value; saveSort("work", S.sort); patchWork(r); } },
              [["popular", "Popularité"], ["fast", "Plus rapide"], ["slow", "Plus lent"], ["recent", "Plus récents"], ["old", "Plus anciens"], ["artist", "Interprète"]]
                .map(([v, t]) => h("option", { value: v, selected: S.sort === v }, t)))),
            r.count),
          r.grid, r.tail)));
  }

  function selectMovement(r, v) {
    if (S.mov === v) return;
    if (v !== "all" && S.mov === "all") { S.savedVersion = S.sel.version; S.sel.version = new Set(); }
    if (v === "all") S.sel.version = S.savedVersion || new Set(["Œuvre complète"]);
    S.mov = v;
    S.sel.tempo = new Set();
    S.shown = PAGE;
    patchWork(r);
  }

  function patchWork(r) {
    computeModeTracks();
    const all = [...S.entries.values()].map((e) => ({ e, d: derive(e) }));
    // Aucune version complète trouvée : on ne masque pas tout.
    if (S.done && S.sel.version?.has("Œuvre complète") && S.sel.version.size === 1 && !all.some(({ d }) => d.version[0] === "Œuvre complète")) S.sel.version = new Set();
    const enriched = [...S.enrich.values()];
    const p = S.progress;
    const nMb = enriched.filter(Boolean).length;
    const phase = !S.done
      ? `Recherche sur Deezer… ${p ? (p.phase === "deezer" ? "pistes" : `albums ${p.done}/${p.total}`) : ""}`
      : `${all.length} enregistrement${all.length > 1 ? "s" : ""} sur Deezer`;
    const mbLine = S.done && all.length
      ? (S.enrich.size < all.length
        ? ` · détails MusicBrainz ${S.enrich.size}/${all.length} (${nMb} trouvés)${S.mbWait ? " · MusicBrainz refuse les requêtes pour l'instant, reprise automatique" : ""}`
        : ` · détails MusicBrainz pour ${nMb} sur ${all.length}`)
      : "";
    const bar = h("div", { class: "bar" }, h("div"));
    const frac = !S.done ? (p ? p.done / Math.max(1, p.total) : 0) : S.enrich.size / Math.max(1, all.length);
    bar.firstChild.style.width = `${Math.round(100 * Math.min(1, frac))}%`;
    r.status.replaceChildren(h("div", { class: "muted small" }, phase, mbLine,
      S.cachedAt ? ` · résultats du ${new Date(S.cachedAt).toLocaleDateString()}` : ""),
      S.error ? h("div", { class: "error" }, S.error) : "",
      (!S.done || S.enrich.size < all.length) ? bar : "");

    // Mouvements : « Œuvre entière » ou un mouvement précis. Un mouvement choisi
    // affiche tous les enregistrements qui le contiennent (extraits compris) et
    // sert de référence pour le tempo.
    const labels = modeTracks >= 2 && modeTracks <= 12 ? movementLabels() : [];
    if (S.mov !== "all" && labels.length && !labels.some(([n]) => n === S.mov)) S.mov = "all";
    const movKey = `${labels.map((l) => l.join(":")).join("|")}#${S.mov}`;
    if (r.movs.dataset.key !== movKey) {
      r.movs.dataset.key = movKey;
      const chip = (v, label) => h("button", { class: `chip${S.mov === v ? " sel" : ""}`, onclick: () => selectMovement(r, v) }, label);
      r.movs.replaceChildren(...(labels.length ? [chip("all", "Œuvre entière"), ...labels.map(([n, l]) => chip(n, l))] : []));
    }
    computeTempo(all);

    // Facettes : nombre de résultats par valeur, compte tenu des autres filtres.
    r.facets.replaceChildren(...FACETS.map(([k, label]) => {
      const counts = new Map();
      for (const { d } of filtered(all, k)) for (const v of new Set(d[k])) counts.set(v, (counts.get(v) || 0) + 1);
      const sel = S.sel[k] || new Set();
      for (const v of sel) if (!counts.has(v)) counts.set(v, 0);
      if (!counts.size) return "";
      const items = k === "tempo"
        ? [...counts.entries()].sort((a, b) => TEMPO.indexOf(a[0]) - TEMPO.indexOf(b[0]))
        : [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const limit = S.open[k] || k === "tempo" ? items.length : 6;
      const shown = items.filter(([v], i) => i < limit || sel.has(v));
      // Tranches de tempo : bornes en minutes:secondes, d'après la médiane.
      const hint = (v) => {
        if (k !== "tempo" || !tempoStats) return "";
        const i = TEMPO.indexOf(v), m = tempoStats.median;
        const lo = i > 0 ? fmtDur(m * (1 + TEMPO_EDGES[i - 1])) : "", hi = i < 4 ? fmtDur(m * (1 + TEMPO_EDGES[i])) : "";
        return lo && hi ? `${lo}–${hi}` : lo ? `> ${lo}` : `< ${hi}`;
      };
      return h("div", { class: "w-facet" },
        h("div", { class: "w-facet-title" }, k === "tempo" ? `Tempo (${S.mov === "all" ? "œuvre entière" : `mouvement ${S.mov}`})` : label,
          sel.size ? h("button", { class: "link small", onclick: () => { S.sel[k] = new Set(); S.shown = PAGE; patchWork(r); } }, "effacer") : ""),
        k === "tempo" && tempoStats ? h("div", { class: "muted small w-tempo-stats" },
          `Médiane ${fmtDur(tempoStats.median)} · de ${fmtDur(tempoStats.min)} à ${fmtDur(tempoStats.max)} (${tempoStats.n} versions)`) : "",
        shown.map(([v, n]) => h("label", { class: `w-opt${sel.has(v) ? " on" : ""}` },
          h("input", { type: "checkbox", checked: sel.has(v), onchange: (e) => {
            const s = S.sel[k] || (S.sel[k] = new Set());
            e.target.checked ? s.add(v) : s.delete(v);
            S.shown = PAGE;
            patchWork(r);
          } }),
          h("span", { class: "v" }, v, hint(v) ? h("span", { class: "muted small" }, ` ${hint(v)}`) : ""), h("span", { class: "n" }, n))),
        items.length > 6 ? h("button", { class: "link small", onclick: () => { S.open[k] = !S.open[k]; patchWork(r); } },
          S.open[k] ? "moins" : `+ ${items.length - 6} autres`) : "");
    }));

    const active = Object.values(S.sel).reduce((n, set) => n + (set?.size || 0), 0);
    r.filterBtn.textContent = active ? `Filtres (${active})` : "Filtres";
    const list = sorted(filtered(all));
    requestEnrich(list);
    r.count.textContent = `${list.length} résultat${list.length > 1 ? "s" : ""}`;
    const visible = list.slice(0, S.shown);
    reconcile(r.grid, visible.map(cardFor));
    r.tail.replaceChildren(
      !visible.length && S.done ? h("div", { class: "muted empty" }, all.length ? "Aucun enregistrement ne correspond à ces filtres." : "Aucun enregistrement trouvé sur Deezer pour cette œuvre.") : "",
      list.length > S.shown ? h("button", { class: "btn more", onclick: () => { S.shown += PAGE; patchWork(r); } }, `Afficher plus (${list.length - S.shown} restants)`) : "");
  }

  function reconcile(parent, els) {
    const wanted = new Set(els);
    for (const c of [...parent.children]) if (!wanted.has(c)) c.remove();
    els.forEach((el, i) => { if (parent.children[i] !== el) parent.insertBefore(el, parent.children[i] || null); });
  }

  const pct = (dev) => {
    const p = Math.round(dev * 100);
    return p === 0 ? "0 %" : `${p > 0 ? "+" : "−"}${Math.abs(p)} %`;
  };

  // Bouton ▶ : écouter sans ouvrir la fiche. ctx.play reçoit le premier titre de
  // l'œuvre quand on les connaît (« what »), sinon l'album : l'extension le lance
  // dans le lecteur de deezer.com, l'application web l'ouvre dans Deezer ou Spotify.
  const playLabel = `Écouter dans ${ctx.service || "Deezer"}`;
  function playButton(a, big, what) {
    const id = a.id;
    if (ctx.play) return h("button", { type: "button", class: `w-play${big ? " big" : ""}`, title: playLabel, "aria-label": playLabel,
      onclick: (ev) => { ev.stopPropagation(); ctx.play(what || { type: "album", ids: [String(id)], albumId: String(id), ...describe(a) }); } }, window.__dzIcon("play"), big ? "Écouter" : "");
    return h("a", { class: `w-play${big ? " big" : ""}`, href: ctx.albumUrl(id), target: ctx.albumTarget || null, rel: ctx.albumTarget ? "noopener" : null,
      title: "Écouter sur Deezer", "aria-label": "Écouter sur Deezer",
      onclick: (ev) => { ev.stopPropagation(); openAlbum(id, ev); } }, window.__dzIcon("play"), big ? "Écouter sur Deezer" : "");
  }

  // Titre et interprètes de l'album : servent à le retrouver ailleurs que sur Deezer.
  const describe = (a) => ({ albumTitle: a.title || "", artists: (a.contributors?.length ? a.contributors : [a.artistName || a.artist]).filter(Boolean) });

  // Ce qu'il faut écouter : les pistes d'une œuvre sur un album.
  function trackPlay(tracks, a, title) {
    const ids = (tracks || []).map((t) => t.id).filter(Boolean).map(String);
    if (!ids.length) return null;
    return { type: "tracks", ids, albumId: String(a.id), title: [title, a.title].filter(Boolean).join(" — "),
      trackTitle: tracks[0].title || "", isrc: tracks[0].isrc || "", ...describe(a) };
  }

  function cardFor({ e, d }) {
    let el = cards.get(e.id);
    if (!el) { el = card(e, d); cards.set(e.id, el); }
    // Durée et écart à la médiane : mis à jour sans reconstruire la carte.
    const txt = d.dur ? `⏱ ${S.mov === "all" ? "" : `${ROM[S.mov] || S.mov}. `}${fmtDur(d.dur)}${d.dev != null ? ` · ${pct(d.dev)}` : ""}` : "";
    if (el._dur.textContent !== txt) el._dur.textContent = txt;
    return el;
  }

  function card(e, d) {
    const a = e.album;
    const cover = a.cover ? h("img", { src: a.cover, alt: "", loading: "lazy" }) : h("div", { class: "ph" }, (a.title || "?")[0]);
    const solo = d.mb ? d.mb.soloists.map((s) => s.name + (s.instrument ? ` (${s.instrument})` : "")) : d.soloists;
    const line2 = [d.ensembles.join(", "), d.conductors.length ? `dir. ${d.conductors.join(", ")}${d.guessed ? " ?" : ""}` : ""].filter(Boolean).join(" · ");
    const meta = [d.year || "", a.label].filter(Boolean).join(" · ");
    const dur = h("div", { class: "m dur" });
    const rec = d.mb ? [d.mb.live ? "Live" : "", d.mb.place ? d.mb.place.name : "", d.mb.engineers.length ? `ing. ${d.mb.engineers.join(", ")}` : ""].filter(Boolean).join(" · ") : "";
    const el = h("div", { class: "item", role: "button", tabindex: "0", title: `${a.title}\n${a.contributors.join(", ")}\n(cliquez pour la fiche de l'album)`,
      onclick: () => openAlbumDetail(a.id, a), onkeydown: (ev) => { if (ev.key === "Enter") openAlbumDetail(a.id, a); } },
      h("div", { class: "cover" }, cover, playButton(a, false, trackPlay(e.tracks, a, S.work?.title)), e.suspect?.length
        ? h("span", { class: "w-badge warn", title: `Album douteux : ${e.suspect.join(" · ")}` }, "Douteux")
        : d.version[0] !== "Œuvre complète" ? h("span", { class: "w-badge" }, d.version[0] === "Extrait" ? `Extrait (${e.tracks.length}/${modeTracks})` : "Arrangement") : ""),
      h("div", { class: "t" }, a.title),
      solo.length ? h("div", { class: "a" }, solo.join(", ")) : "",
      line2 ? h("div", { class: "a" }, line2) : "",
      h("div", { class: "m" }, meta),
      rec ? h("div", { class: "m rec" }, rec) : "",
      e.suspect?.length ? h("div", { class: "m warn" }, `⚠ ${e.suspect.join(" · ")}`) : "",
      dur);
    el._dur = dur;
    return el;
  }

  // --- Interprète : discographie analysée, filtrable --------------------------------
  const RECORD_TYPES = { album: "Album", single: "Single", ep: "EP", compile: "Compilation" };

  function deriveAlbum(al) {
    const y = parseInt((al.album.date || "").slice(0, 4), 10);
    const works = al.works || [];
    return {
      composer: [...new Set(works.map((w) => w.composer?.complete_name || w.composerName).filter(Boolean))],
      genre: [...new Set(works.map((w) => w.work?.genre).filter(Boolean).map((g) => GENRES[g] || g))],
      form: [...new Set(works.flatMap((w) => titleTags(w.title, FORMS)))],
      decade: y ? [`Années ${Math.floor(y / 10) * 10}`] : [],
      label: al.album.label ? [al.album.label] : [],
      type: [RECORD_TYPES[al.album.recordType] || "Album"],
      year: y || 0,
    };
  }
  const ARTIST_FACETS = [["composer", "Compositeur"], ["genre", "Genre"], ["form", "Forme"], ["decade", "Décennie"], ["label", "Label"], ["type", "Type d'album"]];

  function buildArtist(r) {
    const A = S.artist;
    r.status = h("div", { class: "w-status" });
    r.facets = h("div", { class: "w-facets-body" });
    r.grid = h("div", { class: "w-albums" });
    r.tail = h("div", { class: "tail" });
    r.count = h("span", { class: "muted small" });
    r.head = h("div", { class: "w-composer-head" });
    r.filterBtn = h("button", { class: "btn w-filter-btn", onclick: () => r.root.classList.add("show-filters") }, "Filtres");
    r.root.append(
      h("div", { class: "w-workhead" },
        crumbs({ label: "Œuvres", onclick: goHome }, { label: A.info.name }), r.head, r.status),
      h("div", { class: "w-cols" },
        h("aside", { class: "w-facets" },
          h("div", { class: "w-facets-head" }, h("span", { class: "strong" }, "Filtres"),
            h("button", { class: "btn primary", onclick: () => r.root.classList.remove("show-filters") }, "Voir les résultats")),
          r.facets),
        h("section", { class: "w-results" },
          h("div", { class: "w-toolbar" },
            r.filterBtn,
            h("input", { type: "search", placeholder: "Filtrer : œuvre, compositeur, album…", value: A.text,
              oninput: (e) => { A.text = e.target.value; A.shown = PAGE; patchArtist(r); } }),
            h("span", { class: "select" }, h("select", { onchange: (e) => { A.sort = e.target.value; saveSort("artist", A.sort); patchArtist(r); } },
              [["recent", "Plus récents"], ["old", "Plus anciens"], ["popular", "Popularité"], ["title", "Titre"]]
                .map(([v, t]) => h("option", { value: v, selected: A.sort === v }, t)))),
            r.count),
          r.grid, r.tail)));
  }

  function patchArtist(r) {
    const A = S.artist, info = A.info;
    const headKey = `${info.name}|${info.picture}|${info.nbAlbums}`;
    if (r.head.dataset.key !== headKey) {
      r.head.dataset.key = headKey;
      const img = info.picture ? h("img", { src: info.picture, alt: "" }) : "";
      r.head.replaceChildren(img, h("div", {}, h("h2", {}, info.name),
        h("div", { class: "muted" }, `${info.nbAlbums || "?"} albums sur Deezer`)));
    }
    const all = [...A.albums.values()].map((al) => ({ al, d: deriveAlbum(al) }));
    const p = A.progress;
    const nWorks = all.reduce((n, { al }) => n + al.works.length, 0);
    const bar = h("div", { class: "bar" }, h("div"));
    bar.firstChild.style.width = `${Math.round(100 * Math.min(1, p ? p.done / Math.max(1, p.total) : 0))}%`;
    r.status.replaceChildren(h("div", { class: "muted small" },
      A.done ? `${all.length} albums analysés · ${nWorks} œuvres` : `Analyse de la discographie… ${p ? (p.phase === "list" ? "liste des albums" : `${p.done}/${p.total} albums`) : ""}`,
      A.cachedAt ? ` · du ${new Date(A.cachedAt).toLocaleDateString()}` : ""),
      A.error ? h("div", { class: "error" }, A.error) : "", !A.done ? bar : "");

    const q = norm(A.text);
    const pass = ({ al, d }, except) => {
      if (q && !norm(`${al.album.title} ${al.works.map((w) => `${w.title} ${w.composerName}`).join(" ")}`).includes(q)) return false;
      for (const [k] of ARTIST_FACETS) {
        if (k === except) continue;
        const sel = A.sel[k];
        if (sel?.size && !d[k].some((v) => sel.has(v))) return false;
      }
      return true;
    };
    r.facets.replaceChildren(...ARTIST_FACETS.map(([k, label]) => {
      const counts = new Map();
      for (const x of all) if (pass(x, k)) for (const v of x.d[k]) counts.set(v, (counts.get(v) || 0) + 1);
      const sel = A.sel[k] || new Set();
      for (const v of sel) if (!counts.has(v)) counts.set(v, 0);
      if (!counts.size) return "";
      const items = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const limit = A.open[k] ? items.length : 8;
      return h("div", { class: "w-facet" },
        h("div", { class: "w-facet-title" }, label, sel.size ? h("button", { class: "link small", onclick: () => { A.sel[k] = new Set(); A.shown = PAGE; patchArtist(r); } }, "effacer") : ""),
        items.filter(([v], i) => i < limit || sel.has(v)).map(([v, n]) => h("label", { class: `w-opt${sel.has(v) ? " on" : ""}` },
          h("input", { type: "checkbox", checked: sel.has(v), onchange: (e) => {
            const set = A.sel[k] || (A.sel[k] = new Set());
            e.target.checked ? set.add(v) : set.delete(v);
            A.shown = PAGE;
            patchArtist(r);
          } }),
          h("span", { class: "v" }, v), h("span", { class: "n" }, n))),
        items.length > 8 ? h("button", { class: "link small", onclick: () => { A.open[k] = !A.open[k]; patchArtist(r); } }, A.open[k] ? "moins" : `+ ${items.length - 8} autres`) : "");
    }));

    const by = {
      recent: (a, b) => b.d.year - a.d.year, old: (a, b) => (a.d.year || 9999) - (b.d.year || 9999),
      popular: (a, b) => b.al.album.fans - a.al.album.fans, title: (a, b) => a.al.album.title.localeCompare(b.al.album.title),
    };
    const list = all.filter((x) => pass(x)).sort(by[A.sort] || by.recent);
    const active = Object.values(A.sel).reduce((n, set) => n + (set?.size || 0), 0);
    r.filterBtn.textContent = active ? `Filtres (${active})` : "Filtres";
    r.count.textContent = `${list.length} album${list.length > 1 ? "s" : ""}`;
    const visible = list.slice(0, A.shown);
    reconcile(r.grid, visible.map(({ al }) => artistCards.get(al.id) || (artistCards.set(al.id, albumCard(al)), artistCards.get(al.id))));
    r.tail.replaceChildren(
      !visible.length && A.done ? h("div", { class: "muted empty" }, "Aucun album ne correspond.") : "",
      list.length > A.shown ? h("button", { class: "btn more", onclick: () => { A.shown += PAGE; patchArtist(r); } }, `Afficher plus (${list.length - A.shown} restants)`) : "");
  }

  // Carte d'album : pochette et titre ouvrent l'album dans Deezer ; chaque œuvre
  // reconnue ouvre la page de ses enregistrements.
  function albumCard(al) {
    const a = al.album;
    const link = (child, cls) => h("button", { class: `${cls} w-plain`, title: "Fiche de l'album", onclick: () => openAlbumDetail(a.id, a) }, child);
    const y = (a.date || "").slice(0, 4);
    const works = al.works.slice(0, 6);
    return h("div", { class: "w-album" },
      h("div", { class: "w-album-cover" }, link(h("div", { class: "cover" }, a.cover ? h("img", { src: a.cover, alt: "", loading: "lazy" }) : h("div", { class: "ph" }, (a.title || "?")[0])), "w-cover-btn"), playButton(a)),
      h("div", { class: "w-album-body" },
        link(a.title, "t"),
        h("div", { class: "m" }, [y, a.label, RECORD_TYPES[a.recordType] && a.recordType !== "album" ? RECORD_TYPES[a.recordType] : ""].filter(Boolean).join(" · ")),
        h("ul", { class: "w-album-works" }, works.map((w) => {
          const label = [w.composer?.name || w.composerName, w.title].filter(Boolean).join(" — ");
          return h("li", {}, w.work && w.composer
            ? h("button", { class: "link", title: "Voir tous les enregistrements de cette œuvre", onclick: () => openWorkOf(w.composer, w.work) }, label)
            : h("span", { class: "muted" }, label));
        }), al.works.length > works.length ? h("li", { class: "muted small" }, `+ ${al.works.length - works.length} autres`) : "")));
  }

  // --- Fiche d'album : contenu, interprètes, détails d'enregistrement --------------
  const movementTail = (title) => title.split(/\s[:\-–]\s|:\s/).pop().replace(/\s*[([][^)\]]*[)\]]\s*/g, " ").replace(/[\s–-]+$/, "").trim();

  function buildAlbum(r) {
    r.body = h("div", { class: "w-scroll w-albumview" });
    r.root.append(r.body);
  }

  function patchAlbum(r) {
    const V = S.albumView, a = V.album || V.preview || {};
    const key = `${!!V.album}|${V.recs.map((x) => (x === undefined ? "?" : x ? 1 : 0)).join("")}|${V.error || ""}|${V.done}`;
    if (r.body.dataset.key === key) return;
    r.body.dataset.key = key;
    const backLabel = { work: "Retour aux enregistrements", artist: "Retour à l'interprète", omni: "Retour à la liste", browse: "Retour au catalogue",
      epoch: "Retour à la liste", label: "Retour au label", album: "Retour à l'album précédent", composer: "Retour au compositeur",
      home: "Retour à l'accueil" }[backTarget()] || "Retour";

    // Interprètes : rôles MusicBrainz quand on les connaît, sinon les artistes Deezer.
    const contribs = a.contribs || (a.contributors || []).map((name) => ({ name }));
    // Compositeurs comparés sur les 5 premières lettres du nom (Rachmaninoff / Rachmaninov).
    const k5 = (n) => (norm(n).split(" ").pop() || "").slice(0, 5);
    const composerKeys = new Set(V.works.map((w) => k5(w.composer?.name || w.composerName || "")).filter(Boolean));
    const isComposer = (n) => composerKeys.has(k5(n));
    const idOf = (name) => {
      const n = norm(name), last = n.split(" ").pop();
      const hit = contribs.find((c) => norm(c.name) === n) || contribs.find((c) => norm(c.name).split(" ").pop() === last && norm(c.name)[0] === n[0]);
      return hit?.id;
    };
    const roles = { soloists: new Map(), conductors: new Set(), ensembles: new Set() };
    for (const rec of V.recs) if (rec) {
      rec.soloists.forEach((x) => roles.soloists.set(x.name, x.instrument));
      rec.conductors.forEach((x) => roles.conductors.add(x));
      rec.ensembles.forEach((x) => roles.ensembles.add(x));
    }
    const known = new Set([...roles.soloists.keys(), ...roles.conductors, ...roles.ensembles].map(norm));
    const others = contribs.filter((c) => !isComposer(c.name) && !known.has(norm(c.name)) && !/^various artists/i.test(c.name));
    const person = (name, extra) => h("button", { class: "chip", title: `Voir la discographie de ${name}`, onclick: () => openArtistByName(name, idOf(name)) }, name, extra ? h("span", { class: "muted" }, ` · ${extra}`) : "");
    const peopleRow = (label, items) => items.length ? h("div", { class: "w-people" }, h("span", { class: "muted small lbl" }, label), h("div", { class: "chips" }, items)) : "";

    const y = (a.date || "").slice(0, 4);
    const cover = a.cover ? h("img", { src: (a.cover || "").replace("250x250", "500x500"), alt: "" }) : h("div", { class: "ph" }, (a.title || "?")[0]);
    r.body.replaceChildren(
      h("div", { class: "w-toolbar" }, h("button", { class: "btn", onclick: goBack }, window.__dzIcon("arrow-left"), backLabel)),
      h("div", { class: "w-album-head" },
        h("div", { class: "cover big" }, cover),
        h("div", { class: "w-album-info" },
          h("div", { class: "muted small" }, a.recordType === "single" ? "Single" : a.recordType === "compile" ? "Compilation" : a.recordType === "ep" ? "EP" : "Album"),
          h("h2", {}, a.title || "…"),
          h("div", { class: "muted" }, y, a.label ? [" · Label : ", h("button", { class: "link", title: "Voir tous les albums de ce label", onclick: () => openLabelFromAlbum(a) }, a.label)] : "",
            [V.nbTracks ? `${V.nbTracks} pistes` : "", V.totalDuration ? fmtDur(V.totalDuration) : ""].filter(Boolean).map((x) => ` · ${x}`).join("")),
          playButton({ ...a, id: V.id }, true, { type: "album", ids: [String(V.id)], albumId: String(V.id), title: a.title, ...describe(a) }),
          peopleRow("Soliste", [...roles.soloists].map(([n, inst]) => person(n, inst))),
          peopleRow("Chef", [...roles.conductors].map((n) => person(n))),
          peopleRow("Orchestre / ensemble", [...roles.ensembles].map((n) => person(n))),
          peopleRow(known.size ? "Autres artistes" : "Interprètes", others.map((c) => person(c.name))))),
      V.error ? h("div", { class: "error" }, V.error) : "",
      !V.album && !V.error ? h("div", { class: "muted" }, "Chargement de l'album…") : "",
      V.works.length ? h("h3", {}, V.works.length > 1 ? `${V.works.length} œuvres` : "Œuvre") : "",
      ...V.works.map((w, i) => workBlock(w, V.recs[i])));
  }

  // « le 26 avril 1959 », « en novembre 1991 », « en 1963 »
  function recDate(d) {
    if (d.length >= 10) return `le ${new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}`;
    if (d.length >= 7) return `en ${new Date(`${d.slice(0, 7)}-15`).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}`;
    return `en ${d}`;
  }

  function workBlock(w, rec) {
    const comp = w.composer
      ? h("button", { class: "link strong", title: "Voir les œuvres de ce compositeur", onclick: () => openComposer(w.composer) }, w.composer.complete_name || w.composer.name)
      : (w.composerName ? h("span", { class: "strong" }, w.composerName) : "");
    const title = w.work && w.composer
      ? h("button", { class: "link w-wtitle", title: "Voir tous les enregistrements de cette œuvre", onclick: () => openWorkOf(w.composer, w.work) }, w.title)
      : h("span", { class: "w-wtitle" }, w.title);
    const recLine = rec ? [
      rec.date ? `enregistré ${recDate(rec.date)}` : "",
      rec.live ? "en concert (live)" : "en studio",
      rec.place ? `${rec.place.name}${rec.place.type ? ` (${PLACE_TYPES[rec.place.type] || rec.place.type})` : ""}${rec.place.area ? `, ${rec.place.area}` : ""}` : "",
    ].filter(Boolean).join(" · ") : "";
    const team = rec ? [rec.engineers.length ? `Ingénieur du son : ${rec.engineers.join(", ")}` : "", rec.producers.length ? `Direction artistique : ${rec.producers.join(", ")}` : ""].filter(Boolean) : [];
    const performers = rec ? [
      ...rec.soloists.map((x) => [x.name, x.instrument]), ...rec.conductors.map((x) => [x, "direction"]), ...rec.ensembles.map((x) => [x, ""]),
    ] : [];
    return h("section", { class: "w-work-block" },
      h("div", { class: "w-work-title" }, comp, comp ? h("span", { class: "muted" }, " — ") : "", title,
        ctx.play && w.tracks?.length ? h("button", { type: "button", class: "btn w-work-play", title: "Écouter cette œuvre",
          onclick: () => ctx.play(trackPlay(w.tracks, { ...S.albumView?.album, id: S.albumView?.id }, w.title)) }, window.__dzIcon("play"), "Écouter") : ""),
      performers.length ? h("div", { class: "chips" }, performers.map(([n, role]) => h("button", { class: "chip", onclick: () => openArtistByName(n) }, n, role ? h("span", { class: "muted" }, ` · ${role}`) : ""))) : "",
      recLine ? h("div", { class: "m rec" }, recLine) : "",
      team.map((t) => h("div", { class: "m" }, t)),
      rec === undefined ? h("div", { class: "muted small" }, "Recherche des détails d'enregistrement…") : rec === false ? h("div", { class: "muted small" }, "Pas de détails d'enregistrement dans MusicBrainz.") : "",
      h("ol", { class: "w-tracks" }, (w.tracks || []).map((t, i) => {
        const inner = [h("span", { class: "tt" }, movementTail(t.title)), h("span", { class: "td" }, fmtDur(t.duration || 0))];
        // Un titre se touche pour l'écouter.
        if (!ctx.play || !t.id) return h("li", {}, inner);
        const album = { ...S.albumView?.album, id: S.albumView?.id };
        const what = { ...trackPlay(w.tracks.slice(i), album, `${movementTail(t.title)} — ${w.title}`), trackId: String(t.id) };
        return h("li", {}, h("button", { type: "button", class: "w-plain w-track", title: "Écouter ce titre", onclick: () => ctx.play(what) },
          window.__dzIcon("play", "w-track-play"), inner));
      })));
  }

  // --- Catalogue d'un label ------------------------------------------------------
  const LABEL_FACETS = [["artist", "Artiste principal"], ["decade", "Décennie"], ["type", "Type"]];
  const LABEL_REL = {
    "label ownership": ["Label parent", "Sous-label"], imprint: ["Marque de", "Marque"], "label rename": ["Ancien nom", "Nouveau nom"],
    "label reissue": ["Rééditions par", "Réédite"], "label distribution": ["Distribué par", "Distribue"],
  };

  function buildLabel(r) {
    const V = S.labelView;
    const back = canGoBack() ? h("button", { class: "btn", onclick: goBack }, window.__dzIcon("arrow-left"), backTarget() === "album" ? "Retour à l'album" : "Retour") : "";
    if (V.resolving || V.candidates || V.error && !V.infosLoaded) {
      r.body = h("div", { class: "w-scroll" });
      r.root.append(r.body);
      r.body.append(...[back, h("h2", {}, V.title || "Label"),
        V.resolving ? h("div", { class: "muted" }, "Recherche du label dans MusicBrainz…") : "",
        V.error ? h("div", { class: "error" }, V.error) : "",
        V.candidates ? [h("div", { class: "muted" }, V.candidates.length ? "Plusieurs labels possibles : choisissez." : "Label introuvable dans MusicBrainz."),
          h("div", { class: "w-works" }, V.candidates.map((l) => h("button", { class: "w-work", onclick: () => openLabels([l.id], { push: false }) },
            h("div", {}, h("div", { class: "strong" }, l.name), h("div", { class: "muted small" }, [l.disambiguation, l.type, l.country, l.catno].filter(Boolean).join(" · "))))))] : ""].flat());
      r.resolveOnly = true;
      return;
    }
    r.chips = h("div", {});
    r.status = h("div", { class: "w-status" });
    r.facets = h("div", { class: "w-facets-body" });
    r.grid = h("div", { class: "grid w-grid" });
    r.tail = h("div", { class: "tail" });
    r.count = h("span", { class: "muted small" });
    r.title = h("h2", {});
    r.filterBtn = h("button", { class: "btn w-filter-btn", onclick: () => r.root.classList.add("show-filters") }, "Filtres");
    r.root.append(
      h("div", { class: "w-workhead" },
        crumbs({ label: "Œuvres", onclick: goHome }, { label: "Label" }), r.title, r.chips, r.status),
      h("div", { class: "w-cols" },
        h("aside", { class: "w-facets" },
          h("div", { class: "w-facets-head" }, h("span", { class: "strong" }, "Filtres"),
            h("button", { class: "btn primary", onclick: () => r.root.classList.remove("show-filters") }, "Voir les résultats")),
          r.facets),
        h("section", { class: "w-results" },
          h("div", { class: "w-toolbar" },
            r.filterBtn,
            h("input", { type: "search", placeholder: "Filtrer : titre, compositeur, interprète, n° de catalogue", value: V.text,
              oninput: (e) => { V.text = e.target.value; V.shown = PAGE; patchLabel(r); } }),
            h("span", { class: "select" }, h("select", { onchange: (e) => { V.sort = e.target.value; saveSort("label", V.sort); patchLabel(r); } },
              [["date-desc", "Plus récents"], ["date-asc", "Plus anciens"], ["catno", "N° de catalogue"], ["title", "Titre"]]
                .map(([v, t]) => h("option", { value: v, selected: V.sort === v }, t)))),
            r.count),
          r.grid, r.tail)));
  }

  function patchLabel(r) {
    if (r.resolveOnly) return;
    const V = S.labelView;
    const names = V.labels.map((l) => l.name);
    r.title.textContent = V.title || names[0] || "Label";
    // Labels inclus (cochés) / décochés, puis autres labels liés (« + »).
    const chipKey = `${V.infosLoaded}|${V.ids.join(",")}|${V.off.map((o) => o.id).join(",")}`;
    if (r.chips.dataset.key !== chipKey) {
      r.chips.dataset.key = chipKey;
      const chip = (id, name, on) => h("button", { class: `chip toggle${on ? " on" : ""}`, title: on ? `Retirer ${name}` : `Ajouter ${name}`, onclick: () => toggleLabel(id, name) },
        h("span", { class: "box" }, on ? window.__dzIcon("check") : ""), name);
      const known = new Set([...V.ids, ...V.off.map((o) => o.id)]);
      const related = new Map();
      for (const l of V.labels) for (const rel of l.relations || []) if (!known.has(rel.id) && !related.has(rel.id)) related.set(rel.id, rel);
      r.chips.replaceChildren(
        !V.infosLoaded ? h("div", { class: "muted small" }, V.expanding ? "Recherche des sous-labels…" : "Chargement…") : "",
        V.infosLoaded && V.labels.length > 1 ? h("div", { class: "muted small" }, `${V.labels.length} labels réunis : ${V.labels.map((l) => l.name).join(", ")}. Filtrez-les avec « Label ».`) : "",
        V.infosLoaded && V.off.length ? h("div", { class: "chips" }, V.off.map((o) => chip(o.id, o.name, false))) : "",
        V.infosLoaded && related.size ? h("div", { class: "chips w-related" }, h("span", { class: "muted small" }, "Labels liés :"),
          [...related.values()].map((rel) => {
            const nm = LABEL_REL[rel.type] || [rel.type, rel.type];
            return h("button", { class: "chip", onclick: () => toggleLabel(rel.id, rel.name) }, h("span", { class: "plus" }, "+ "), rel.name, h("span", { class: "muted" }, ` · ${rel.direction === "backward" ? nm[0] : nm[1]}`));
          })) : "");
    }

    const nameOf = new Map(V.labels.map((l) => [l.id, l.name]));
    const facets = V.labels.length > 1 ? [["label", "Label"], ...LABEL_FACETS] : LABEL_FACETS;
    const all = [...V.groups.values()].map((g) => {
      const m = V.matches.get(g.id);
      const y = parseInt((g.date || "").slice(0, 4), 10);
      const lbl = [...new Set([...(V.groupLabels.get(g.id) || [])].map((id) => nameOf.get(id)).filter(Boolean))];
      return { g, m, d: { label: lbl, artist: g.firstArtist ? [g.firstArtist] : [], decade: y ? [`Années ${Math.floor(y / 10) * 10}`] : [], type: [(g.type || "Album").split(" · ")[0]], year: y || 0 } };
    });
    const available = (x) => x.m && ["exact", "label", "probable"].includes(x.m.status);
    const q = norm(V.text);
    const pass = (x, except) => {
      if (q && !norm(`${g2text(x.g)} ${x.m?.album?.title || ""}`).includes(q)) return false;
      for (const [k] of facets) {
        if (k === except) continue;
        const sel = V.sel[k];
        if (sel?.size && !x.d[k].some((v) => sel.has(v))) return false;
      }
      return true;
    };
    const catno = (g) => g.releases.map((rr) => rr.catno).filter(Boolean).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))[0] || "~~~~";
    const by = {
      "date-desc": (a, b) => (b.g.date || "").localeCompare(a.g.date || ""), "date-asc": (a, b) => (a.g.date || "9999").localeCompare(b.g.date || "9999"),
      catno: (a, b) => catno(a.g).localeCompare(catno(b.g), undefined, { numeric: true }), title: (a, b) => a.g.title.localeCompare(b.g.title),
    };
    const ordered = all.filter((x) => pass(x)).sort(by[V.sort] || by["date-desc"]);

    // Vérification sur Deezer : d'abord les albums affichés, puis tout le catalogue.
    if (labelPort && V.infosLoaded) {
      const labelNames = V.labels.flatMap((l) => [l.name, ...(l.aliases || [])]).filter(Boolean);
      const head = ordered.filter((x) => !V.matches.has(x.g.id)).slice(0, PAGE * 2).map((x) => x.g);
      const k = head.map((g) => g.id).join(",");
      if (k && k !== V.lastPrio) { V.lastPrio = k; head.forEach((g) => V.requested.add(g.id)); labelPort.postMessage({ cmd: "match", groups: head, labelNames, priority: true }); }
      const rest = [...V.groups.values()].filter((g) => !V.requested.has(g.id) && !V.matches.has(g.id));
      if (rest.length) { rest.forEach((g) => V.requested.add(g.id)); labelPort.postMessage({ cmd: "match", groups: rest, labelNames, priority: false }); }
    }

    const ps = Object.values(V.progress);
    const p = ps.length ? { loaded: ps.reduce((n, x) => n + x.loaded, 0), total: ps.reduce((n, x) => n + x.total, 0) } : null;
    const nGroups = V.groups.size, checked = V.matches.size, avail = all.filter(available).length;
    const checking = V.loadDone && checked < nGroups;
    const bar = h("div", { class: "bar" }, h("div"));
    bar.firstChild.style.width = `${Math.round(100 * Math.min(1, !V.loadDone ? (p ? p.loaded / Math.max(1, p.total) : 0) : checked / Math.max(1, nGroups)))}%`;
    r.status.replaceChildren(h("div", { class: "muted small" },
      !V.loadDone ? `Chargement du catalogue MusicBrainz… ${p ? `${p.loaded} / ${p.total} éditions` : ""}${
        // Grand label : 100 éditions par seconde au mieux (limite de MusicBrainz).
        p && p.total - p.loaded > 3000 ? ` · grand label, environ ${Math.ceil((p.total - p.loaded) / 100 / 50)} min restantes (les albums s'affichent au fur et à mesure)` : ""}`
        : checking ? `Recherche sur Deezer… ${checked} / ${nGroups} albums · ${avail} trouvés` : `${avail} albums sur Deezer (${nGroups} au catalogue)`,
      V.cachedAt ? ` · catalogue du ${new Date(V.cachedAt).toLocaleDateString()}` : ""),
      V.error ? h("div", { class: "error" }, V.error) : "",
      !V.loadDone || checking ? bar : "");

    const shownAll = all.filter(available);
    r.facets.replaceChildren(...facets.map(([k, label]) => {
      const counts = new Map();
      for (const x of shownAll) if (pass(x, k)) for (const v of x.d[k]) counts.set(v, (counts.get(v) || 0) + 1);
      const sel = V.sel[k] || new Set();
      for (const v of sel) if (!counts.has(v)) counts.set(v, 0);
      if (!counts.size) return "";
      const items = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const limit = V.open[k] ? items.length : 8;
      return h("div", { class: "w-facet" },
        h("div", { class: "w-facet-title" }, label, sel.size ? h("button", { class: "link small", onclick: () => { V.sel[k] = new Set(); V.shown = PAGE; patchLabel(r); } }, "effacer") : ""),
        items.filter(([v], i) => i < limit || sel.has(v)).map(([v, n]) => h("label", { class: `w-opt${sel.has(v) ? " on" : ""}` },
          h("input", { type: "checkbox", checked: sel.has(v), onchange: (e) => {
            const set = V.sel[k] || (V.sel[k] = new Set());
            e.target.checked ? set.add(v) : set.delete(v);
            V.shown = PAGE;
            patchLabel(r);
          } }),
          h("span", { class: "v" }, v), h("span", { class: "n" }, n))),
        items.length > 8 ? h("button", { class: "link small", onclick: () => { V.open[k] = !V.open[k]; patchLabel(r); } }, V.open[k] ? "moins" : `+ ${items.length - 8} autres`) : "");
    }));

    const list = ordered.filter(available);
    const active = Object.values(V.sel).reduce((n, set) => n + (set?.size || 0), 0);
    r.filterBtn.textContent = active ? `Filtres (${active})` : "Filtres";
    r.count.textContent = `${list.length} album${list.length > 1 ? "s" : ""}`;
    const visible = list.slice(0, V.shown);
    reconcile(r.grid, visible.map((x) => labelCards.get(x.g.id) || (labelCards.set(x.g.id, labelCard(x.g, x.m.album)), labelCards.get(x.g.id))));
    r.tail.replaceChildren(
      !visible.length && V.loadDone && !checking ? h("div", { class: "muted empty" }, "Aucun album de ce label trouvé sur Deezer.") : "",
      list.length > V.shown ? h("button", { class: "btn more", onclick: () => { V.shown += PAGE; patchLabel(r); } }, `Afficher plus (${list.length - V.shown} restants)`) : "");
  }
  const g2text = (g) => `${g.title} ${g.artist} ${g.releases.map((rr) => rr.catno).join(" ")}`;

  function labelCard(g, a) {
    const catnos = [...new Set(g.releases.map((rr) => rr.catno).filter(Boolean))];
    const preview = { id: a.id, title: a.title, cover: a.cover, label: a.label, date: a.date };
    return h("div", { class: "item", role: "button", tabindex: "0", title: `${a.title}\n(cliquez pour la fiche de l'album)`,
      onclick: () => openAlbumDetail(a.id, preview), onkeydown: (ev) => { if (ev.key === "Enter") openAlbumDetail(a.id, preview); } },
      h("div", { class: "cover" }, a.cover ? h("img", { src: a.cover, alt: "", loading: "lazy" }) : h("div", { class: "ph" }, (a.title || "?")[0]), playButton({ ...a, artist: g.artist || a.artist })),
      h("div", { class: "t" }, a.title || g.title),
      h("div", { class: "a" }, g.artist || a.artist),
      h("div", { class: "m" }, [(g.date || "").slice(0, 4), catnos.slice(0, 2).join(", ")].filter(Boolean).join(" · ")));
  }

  // --- Catalogue des œuvres (index local d'Open Opus), filtres combinables -------------
  let INDEX = null, indexPort = null, indexProgress = null, browseSeq = 0;
  const KEY_FR = { c: "ut", d: "ré", e: "mi", f: "fa", g: "sol", a: "la", b: "si" };
  function keyFr(title) {
    const m = title.match(/\bin ([A-G])(?:[ -](flat|sharp))? (major|minor)\b/i);
    if (!m) return "";
    return `${KEY_FR[m[1].toLowerCase()]}${m[2] ? (m[2].toLowerCase() === "flat" ? " bémol" : " dièse") : ""} ${m[3].toLowerCase() === "major" ? "majeur" : "mineur"}`;
  }
  // Formation déduite du genre et du titre.
  // Surnoms entre guillemets (« Concerto sans orchestre ») : ignorés pour la forme.
  const noNickname = (t) => (t || "").replace(/["“”«»][^"“”«»]*["“”«»]/g, " ");
  function formationOf(w) {
    const t = ` ${norm(`${noNickname(w.title)} ${w.subtitle}`)} `;
    if (w.genre === "Stage") return "Scène (opéra, ballet)";
    if (/\b(concerto|concertino|konzertstuck)\b/.test(t) && !/\bconcerto grosso\b/.test(t)) return "Soliste et orchestre";
    if (w.genre === "Orchestral") return "Orchestre";
    if (w.genre === "Vocal") return /\b(mass|missa|requiem|cantata|oratorio|magnificat|psalm|motet|stabat|te deum|vespers|chorus|choir|choral|anthem|passion|hymn)\b/.test(t)
      ? "Chœur" : "Voix (mélodies, lieder, airs)";
    if (w.genre === "Keyboard") return "Clavier seul";
    if (w.genre === "Chamber") {
      if (/\b(solo|unaccompanied)\b/.test(t)) return "Instrument seul";
      if (/\btrio\b/.test(t)) return "Trio";
      if (/\bquartet\b/.test(t)) return "Quatuor";
      if (/\bquintet\b/.test(t)) return "Quintette";
      if (/\b(sextet|septet|octet|nonet)\b/.test(t)) return "Sextuor et plus";
      if (/\b(duo|sonata|sonatina|suite for [a-z]+ and)\b|\bfor [a-z]+ and (piano|harpsichord|continuo|guitar|organ)\b/.test(t)) return "Duo";
      return "Musique de chambre (autre)";
    }
    return "";
  }
  function indexValues(w, c) {
    let instruments = titleTags(`${w.title} ${w.subtitle}`, INSTRUMENTS);
    // Œuvres pour clavier sans instrument dans le titre (« Nocturne », « Ballade ») :
    // piano après le baroque, clavecin avant ; œuvres vocales : voix.
    // Avant le classicisme, les formes typiques de l'orgue (choral, toccata, fugue…) désignent l'orgue.
    if (!instruments.length && w.genre === "Keyboard") {
      const early = ["Medieval", "Renaissance", "Baroque"].includes(c?.epoch);
      const organish = /\b(chorale|choral|toccata|fugue|fuga|passacaglia|pastorale|voluntary|canzona|orgelbuchlein|trio sonata|magnificat|hymn|kyrie|ricercar|fantasia and fugue|prelude and fugue)/i.test(norm(`${w.title} ${w.subtitle}`))
        && !/well tempered|clavier|klavier|suite|partita|invention/i.test(norm(w.title));
      instruments = [early ? (organish ? "Orgue" : "Clavecin") : "Piano"];
    }
    if (!instruments.length && w.genre === "Vocal") instruments = [formationOf(w) === "Chœur" ? "Chœur" : "Voix"];
    return {
      epoch: [EPOCH_FR[c?.epoch] || c?.epoch].filter(Boolean),
      composer: [c?.complete_name || c?.name].filter(Boolean),
      genre: [GENRES[w.genre] || w.genre].filter(Boolean),
      formation: [formationOf(w)].filter(Boolean),
      form: titleTags(noNickname(w.title), FORMS),
      instrument: instruments,
      key: [keyFr(w.title)].filter(Boolean),
    };
  }
  function ensureIndex() {
    if (INDEX || indexPort) return;
    indexPort = chrome.runtime.connect({ name: "index" });
    indexPort.onMessage.addListener((m) => {
      if (m.kind === "progress") indexProgress = m;
      else if (m.kind === "index") {
        const byId = new Map(m.index.composers.map((c) => [c.id, c]));
        INDEX = m.index.works.map((w) => { const c = byId.get(w.c); return { w, c, v: indexValues(w, c), text: norm(`${w.title} ${w.subtitle} ${c?.complete_name || ""}`) }; });
        indexPort.disconnect(); indexPort = null;
      } else if (m.kind === "error") { indexProgress = { error: m.error }; indexPort = null; }
      schedule();
    });
    indexPort.postMessage({ cmd: "build" });
  }

  const BROWSE_FACETS = [["epoch", "Époque"], ["genre", "Genre"], ["formation", "Formation"], ["instrument", "Instrument"], ["form", "Forme"],
    ["composer", "Compositeur"], ["key", "Tonalité"]];
  // Une œuvre de l'index passe-t-elle les filtres ? Rubriques croisées entre elles,
  // valeurs d'une même rubrique additionnées. except : rubrique ignorée (comptes).
  function indexPass(x, sel, essential, q = "", except = null) {
    if (essential && !x.w.popular && !x.w.recommended) return false;
    if (q && !x.text.includes(q)) return false;
    for (const [k] of BROWSE_FACETS) {
      if (k === except) continue;
      const set = sel[k];
      if (set?.size && !x.v[k].some((v) => set.has(v))) return false;
    }
    return true;
  }

  function openBrowse(label, preset = {}, { essential = false } = {}) {
    const sel = {};
    for (const [k, vals] of Object.entries(preset)) sel[k] = new Set(vals);
    go("browse", { browse: { id: ++browseSeq, label, sel, open: {}, text: "", essential, sort: savedSort("browse", "grouped"), shown: 100 } });
    ensureIndex();
  }

  function buildBrowse(r) {
    const B = S.browse;
    r.status = h("div", { class: "muted small" });
    r.facets = h("div", { class: "w-facets-body" });
    r.list = h("div", { class: "w-works" });
    r.tail = h("div", { class: "tail" });
    r.count = h("span", { class: "muted small" });
    r.title = h("h2", {});
    r.active = h("div", { class: "chips" });
    r.filterBtn = h("button", { class: "btn w-filter-btn", onclick: () => r.root.classList.add("show-filters") }, "Filtres");
    r.root.append(
      h("div", { class: "w-workhead" }, crumbs({ label: "Œuvres", onclick: goHome }, { label: "Catalogue des œuvres" }), r.title, r.active, r.status),
      h("div", { class: "w-cols" },
        h("aside", { class: "w-facets" },
          h("div", { class: "w-facets-head" }, h("span", { class: "strong" }, "Filtres"),
            h("button", { class: "btn primary", onclick: () => r.root.classList.remove("show-filters") }, "Voir les résultats")),
          r.facets),
        h("section", { class: "w-results" },
          h("div", { class: "w-toolbar" },
            r.filterBtn,
            h("input", { type: "search", placeholder: "Filtrer : titre, compositeur, op. …", value: B.text,
              oninput: (e) => { B.text = e.target.value; B.shown = 100; patchBrowse(r); } }),
            h("label", { class: "small" }, h("input", { type: "checkbox", checked: B.essential,
              onchange: (e) => { B.essential = e.target.checked; B.shown = 100; patchBrowse(r); } }), " ★ Incontournables seulement"),
            h("span", { class: "select" }, h("select", { onchange: (e) => { B.sort = e.target.value; saveSort("browse", B.sort); patchBrowse(r); } },
              [["grouped", "Groupé par compositeur"], ["relevance", "Incontournables d'abord"], ["epoch", "Par époque"], ["title", "Par titre"]]
                .map(([v, t]) => h("option", { value: v, selected: B.sort === v }, t)))),
            r.count),
          r.list, r.tail)));
  }

  function patchBrowse(r) {
    const B = S.browse;
    // Titre : déduit des filtres choisis, ou celui du raccourci.
    const chosen = Object.entries(B.sel).flatMap(([k, set]) => [...(set || [])].map((v) => [k, v]));
    r.title.textContent = B.label || "Catalogue des œuvres";
    const activeKey = chosen.map((x) => x.join(":")).join("|") + B.essential;
    if (r.active.dataset.key !== activeKey) {
      r.active.dataset.key = activeKey;
      r.active.replaceChildren(...chosen.map(([k, v]) => h("button", { class: "chip toggle on", title: "Retirer ce filtre",
        onclick: () => { B.sel[k].delete(v); B.label = ""; B.shown = 100; patchBrowse(r); } }, v, window.__dzIcon("x", "chip-x"))),
        ...(B.essential ? [h("button", { class: "chip toggle on", onclick: () => { B.essential = false; patchBrowse(r); } }, "★ Incontournables", window.__dzIcon("x", "chip-x"))] : []));
    }
    if (!INDEX) {
      const p = indexProgress;
      r.status.textContent = p?.error ? `Erreur : ${p.error}` : `Préparation du catalogue (une seule fois, environ 30 secondes)… ${p ? `${p.done} / ${p.total} compositeurs` : ""}`;
      r.list.replaceChildren(); r.facets.replaceChildren(); r.count.textContent = "";
      return;
    }
    r.status.textContent = `${INDEX.length} œuvres de ${new Set(INDEX.map((x) => x.c?.id)).size} compositeurs (Open Opus)`;
    const q = norm(B.text);
    const pass = (x, except) => indexPass(x, B.sel, B.essential, q, except);
    const order = {
      epoch: (v) => EPOCHS.findIndex(([, fr]) => fr === v), formation: (v) => FORMATIONS.indexOf(v), genre: (v) => Object.values(GENRES).indexOf(v),
    };
    r.facets.replaceChildren(...BROWSE_FACETS.map(([k, label]) => {
      const counts = new Map();
      for (const x of INDEX) if (pass(x, k)) for (const v of x.v[k]) counts.set(v, (counts.get(v) || 0) + 1);
      const set = B.sel[k] || new Set();
      for (const v of set) if (!counts.has(v)) counts.set(v, 0);
      if (!counts.size) return "";
      const items = [...counts.entries()].sort(order[k] ? (a, b) => order[k](a[0]) - order[k](b[0]) : (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const full = order[k] && k !== "genre" ? true : B.open[k];
      const limit = full ? items.length : 8;
      return h("div", { class: "w-facet" },
        h("div", { class: "w-facet-title" }, label, set.size ? h("button", { class: "link small", onclick: () => { B.sel[k] = new Set(); B.label = ""; B.shown = 100; patchBrowse(r); } }, "effacer") : ""),
        items.filter(([v], i) => i < limit || set.has(v)).map(([v, n]) => h("label", { class: `w-opt${set.has(v) ? " on" : ""}` },
          h("input", { type: "checkbox", checked: set.has(v), onchange: (e) => {
            const s2 = B.sel[k] || (B.sel[k] = new Set());
            e.target.checked ? s2.add(v) : s2.delete(v);
            B.label = ""; B.shown = 100;
            patchBrowse(r);
          } }),
          h("span", { class: "v" }, v), h("span", { class: "n" }, n))),
        !full && items.length > 8 ? h("button", { class: "link small", onclick: () => { B.open[k] = !B.open[k]; patchBrowse(r); } }, B.open[k] ? "moins" : `+ ${items.length - 8} autres`) : "");
    }));
    if (!B.label) r.title.textContent = chosen.length ? chosen.map(([, v]) => v).join(" · ") : (B.essential ? "Les incontournables" : "Toutes les œuvres");

    const ep = (x) => EPOCHS.findIndex(([id]) => id === x.c?.epoch);
    const by = {
      relevance: (a, b) => ((b.w.recommended ? 2 : 0) + (b.w.popular ? 1 : 0)) - ((a.w.recommended ? 2 : 0) + (a.w.popular ? 1 : 0)) || ep(a) - ep(b) || (a.c?.name || "").localeCompare(b.c?.name || ""),
      epoch: (a, b) => ep(a) - ep(b) || (a.c?.name || "").localeCompare(b.c?.name || "") || a.w.title.localeCompare(b.w.title, undefined, { numeric: true }),
      composer: (a, b) => (a.c?.name || "").localeCompare(b.c?.name || "") || a.w.title.localeCompare(b.w.title, undefined, { numeric: true }),
      title: (a, b) => a.w.title.localeCompare(b.w.title, undefined, { numeric: true }),
    };
    const list = INDEX.filter((x) => pass(x)).sort(by[B.sort] || by.relevance);
    const active = Object.values(B.sel).reduce((n, set) => n + (set?.size || 0), 0) + (B.essential ? 1 : 0);
    r.filterBtn.textContent = active ? `Filtres (${active})` : "Filtres";
    r.count.textContent = `${list.length} œuvre${list.length > 1 ? "s" : ""}`;
    let shown;
    const key = `${B.sort}|${B.shown}|${list.map((x) => x.w.id).join(",")}`;
    if (B.sort === "grouped") {
      // Regroupé par compositeur (groupes entiers, environ 100 œuvres à la fois).
      const g = groupedWorks(list, B.shown);
      shown = g.shown;
      r.count.textContent = `${list.length} œuvre${list.length > 1 ? "s" : ""} · ${g.groups} compositeur${g.groups > 1 ? "s" : ""}`;
      if (r.list.dataset.key !== key) { r.list.dataset.key = key; r.list.replaceChildren(...g.nodes); }
    } else {
      const visible = list.slice(0, B.shown);
      shown = visible.length;
      if (r.list.dataset.key !== key) { r.list.dataset.key = key; r.list.replaceChildren(...visible.map((x) => workRow(x.c, x.w))); }
    }
    r.tail.replaceChildren(
      !list.length ? h("div", { class: "muted empty" }, "Aucune œuvre ne correspond à ces filtres.") : "",
      list.length > shown ? h("button", { class: "btn more", onclick: () => { B.shown = shown + 100; patchBrowse(r); } }, `Afficher plus (${list.length - shown} restantes)`) : "");
  }

  return {
    render,
    reset: goStart,
    get view() { return S.view; },
  };
};
