// Feuille de style commune : panneau de l'extension et application web.
// Règles de couleur : bleu plein = choisi ou ouvert ; ambre = l'action principale
// (une seule par écran) ; ▶ = disque bleu nuit et triangle ambre ; texte bleu =
// cliquable mais secondaire. Une zone se distingue par son fond, jamais par un filet.
// Les valeurs de :host sont celles du mode sombre ; celles-ci les remplacent en mode clair.
window.__dzClair = {
  "--bg2": "#eaf1f8", "--bg3": "#d8e5f1", "--line": "#c6d6e6", "--ctl-line": "#6b849e", "--mut": "#52647a",
  "--acc": "#54799f", "--on-acc": "#ffffff", "--link": "#3d6288", "--acc-soft": "#d8e5f1",
  "--cta-hover": "#e5952b", "--danger": "#b3372f", "--warn": "#96450f",
};
window.__dzClassiqueCSS = `
:host {
  all: initial;
  --font: "Deezer Product", system-ui, -apple-system, "Segoe UI", sans-serif;
  /* ===== Tokens de l'identité graphique : toute la feuille s'y réfère ===== */
  /* Fonds, du plus profond au plus proche : page, panneau, contrôle */
  --bg: #000000; --bg2: #0f1c2d; --bg3: #1b2f48;
  --fg: #ffffff; --mut: #a4b4c6;
  --line: #2a405b;                         /* entre deux lignes d'une liste, jamais autour d'une zone */
  --ctl-line: #6f8aa6;                     /* contour des champs */
  --acc: #8fb3d6; --on-acc: #16304d;       /* choisi, ouvert, progression, focus */
  --link: #8fb3d6; --acc-soft: #1b3a5a;    /* texte bleu, fond bleu léger */
  --cta: #f2a541; --cta-hover: #f7b868; --on-cta: #16304d; /* action principale */
  --play-bg: #16304d;                      /* disque de lecture, triangle --cta */
  --danger: #ff8080; --warn: #f0a070; --warn-strong: #b4561b;
  --scrim: rgba(0, 0, 0, .65); --on-scrim: #ffffff; /* pastilles sur une image */
  --logo: var(--acc); --logo-dot: var(--cta);
  /* Typographie */
  --fs-2xs: 10px; --fs-xs: 12px; --fs-sm: 13px; --fs-md: 14px; --fs-lg: 16px;
  --fs-xl: 18px; --fs-2xl: 22px; --fs-3xl: 26px;
  --fw-regular: 500; --fw-medium: 600; --fw-bold: 700; --fw-black: 800;
  --lh: 1.43; --tracking-tight: -.01em;
  /* Espacements (échelle unique) */
  --sp-3xs: 2px; --sp-2xs: 4px; --sp-xs: 6px; --sp-sm: 8px; --sp-md: 12px;
  --sp-lg: 16px; --sp-xl: 20px; --sp-2xl: 24px; --sp-3xl: 32px;
  /* Rayons */
  --r-xs: 4px; --r-sm: 6px; --r-md: 8px; --r-lg: 12px; --r-xl: 16px; --r-pill: 999px; --r-round: 50%;
  /* Ombres */
  --sh-sm: 0 1px 4px rgba(0, 0, 0, .2);
  --sh-md: 0 4px 16px rgba(0, 0, 0, .3);
  --sh-lg: 0 8px 32px rgba(0, 0, 0, .4);
  /* Hauteurs des contrôles (boutons, champs) */
  --ctl-sm: 30px; --ctl: 40px; --ctl-lg: 44px; --ctl-xl: 52px;
  /* Durée des transitions */
  --t-fast: .12s; --t: .2s;
}
* { box-sizing: border-box; }
.tab, .panel, button, input, select { font-family: var(--font), sans-serif; }
.tabs-float { position: fixed; right: 0; top: 26%; z-index: 2147483646; display: flex; flex-direction: column; align-items: flex-end; gap: var(--sp-sm); }
.tabs-float.hidden { display: none; }
.tab { display: flex; align-items: center; gap: var(--sp-xs);
  max-width: 220px; padding: var(--sp-md) var(--sp-lg) var(--sp-md) var(--sp-md); border: 0; border-radius: var(--r-pill) 0 0 var(--r-pill); cursor: pointer;
  background: var(--acc); color: var(--on-acc); font-size: var(--fs-sm); font-weight: var(--fw-bold); line-height: 1.2;
  box-shadow: var(--sh-md); }
.tab:hover { filter: brightness(1.08); }
.tab.hidden { display: none; }
.tab-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.panel { position: fixed; top: 0; right: 0; left: 0; bottom: var(--player, 0px); z-index: 2147483647; /* toute la largeur de la fenêtre */
  display: none; flex-direction: column; background: var(--bg); color: var(--fg);
  font-size: var(--fs-md); line-height: var(--lh); box-shadow: var(--sh-lg); }
.panel.open { display: flex; }
.head { display: flex; align-items: center; gap: var(--sp-sm); padding: var(--sp-lg) var(--sp-xl); }
.head-title { flex: 1; font-weight: var(--fw-bold); font-size: var(--fs-2xl); letter-spacing: var(--tracking-tight); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.brand-home { all: unset; cursor: pointer; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; }
.brand-home:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; border-radius: var(--r-sm); }
.logo-word { display: block; height: 41px; width: auto; }
.logo-word .logo-arc { fill: var(--logo); }
.logo-dot { fill: var(--logo-dot); }
.tab .logo-mark { display: block; width: 18px; height: 18px; }
.icon-btn { display: grid; place-items: center; width: 36px; height: 36px; background: none; border: 0; color: var(--fg);
  font-size: var(--fs-xl); cursor: pointer; border-radius: var(--r-round); }
.icon-btn:hover { background: var(--bg3); }
.body { flex: 1; overflow-y: auto; padding: var(--sp-2xs) var(--sp-xl) var(--sp-2xl); display: flex; flex-direction: column; gap: var(--sp-lg); }
h3 { margin: var(--sp-xs) 0 var(--sp-md); font-size: var(--fs-lg); font-weight: var(--fw-bold); color: var(--fg); }
a { color: var(--link); text-decoration: none; } a:hover { text-decoration: underline; }
.muted { color: var(--mut); } .small { font-size: var(--fs-xs); } .strong { font-weight: var(--fw-bold); font-size: var(--fs-lg); }
.error { color: var(--danger); }
.card-block { background: var(--bg2); border-radius: var(--r-md); padding: var(--sp-lg); display: flex; flex-direction: column; gap: var(--sp-xs); }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: var(--sp-xs); border: 0; border-radius: var(--r-pill); padding: 0 var(--sp-xl); height: var(--ctl); cursor: pointer; font-size: var(--fs-md); font-weight: var(--fw-bold);
  background: var(--bg3); color: var(--link); }
.btn:hover { background: var(--line); color: var(--fg); }
.btn.primary { background: var(--cta); color: var(--on-cta); align-self: flex-start; }
.btn.primary:hover { background: var(--cta-hover); color: var(--on-cta); }
.btn.more { align-self: center; margin-top: var(--sp-2xs); }
.link { background: none; border: 0; color: var(--link); cursor: pointer; font: inherit; padding: 0; }
.link:hover { text-decoration: underline; }
.search { display: flex; gap: var(--sp-sm); }
input[type=search], select { height: var(--ctl); background: var(--bg); color: var(--fg); border: 1.5px solid var(--ctl-line);
  border-radius: var(--r-pill); padding: 0 var(--sp-lg); font-size: var(--fs-md); min-width: 0; outline: none; }
input[type=search]:focus, select:focus { border-color: var(--acc); box-shadow: 0 0 0 1.5px var(--acc); }
input[type=search]::placeholder { color: var(--mut); }
/* Flèche dessinée en CSS, à l'intérieur de la pastille (la flèche native débordait) */
.select { position: relative; display: inline-flex; }
.select select { appearance: none; -webkit-appearance: none; padding: 0 40px 0 var(--sp-lg); cursor: pointer; }
.select::after { content: ""; position: absolute; right: 18px; top: 50%; width: 6px; height: 6px; pointer-events: none;
  border-right: 2px solid var(--link); border-bottom: 2px solid var(--link); transform: translateY(-70%) rotate(45deg); }
select option { background: var(--bg); color: var(--fg); }
.search input { flex: 1; }
.list { display: flex; flex-direction: column; gap: var(--sp-3xs); }
.label-row { text-align: left; background: none; color: var(--fg); border: 0; border-radius: var(--r-md); padding: var(--sp-md) var(--sp-md);
  cursor: pointer; font-size: var(--fs-md); }
.label-row:hover { background: var(--bg2); }
.label-name { font-weight: var(--fw-bold); }
.chips { display: flex; flex-wrap: wrap; gap: var(--sp-sm); }
.chip { background: var(--bg2); color: var(--fg); border: 0; border-radius: var(--r-pill); padding: var(--sp-xs) var(--sp-lg); cursor: pointer;
  font-size: var(--fs-sm); font-weight: var(--fw-medium); }
.chip:hover { background: var(--bg3); }
.pref { display: flex; gap: var(--sp-sm); align-items: flex-start; margin-top: var(--sp-sm); }
.pref input { accent-color: var(--acc); }
.status { color: var(--mut); }
.bar { height: 4px; background: var(--bg3); border-radius: 2px; overflow: hidden; }
.bar > div { height: 100%; background: var(--acc); transition: width var(--t); }
.filters { display: flex; flex-wrap: wrap; gap: var(--sp-sm); align-items: center; }
.filters input[type=search] { flex: 1 1 100%; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--sp-xl) var(--sp-lg); }
.item { display: flex; flex-direction: column; gap: var(--sp-3xs); color: var(--fg); text-decoration: none; }
.item:hover { text-decoration: none; }
.item:hover .cover img { filter: brightness(.85); }
.item:hover .t { text-decoration: underline; }
.cover { aspect-ratio: 1; border-radius: var(--r-md); overflow: hidden; background: var(--bg3); margin-bottom: var(--sp-sm); }
.cover img { width: 100%; height: 100%; object-fit: cover; display: block; transition: filter var(--t-fast); }
.ph { width: 100%; height: 100%; display: grid; place-items: center; font-size: 42px; font-weight: var(--fw-bold); color: var(--mut); }
.t { font-weight: var(--fw-medium); font-size: var(--fs-md); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.a { font-size: var(--fs-sm); color: var(--mut); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.m { font-size: var(--fs-xs); color: var(--mut); }
.empty { padding: var(--sp-2xl) 0; text-align: center; }
.sub { margin-bottom: var(--sp-xs); }
.sel-bar { display: flex; align-items: center; gap: var(--sp-lg); flex-wrap: wrap; }
.btn:disabled, .btn:disabled:hover { background: var(--bg2); color: var(--mut); cursor: default; }
.sel-row { display: flex; align-items: flex-start; gap: var(--sp-md); }
.sel-row input { margin-top: var(--sp-3xs); width: 16px; height: 16px; accent-color: var(--acc); flex: none; cursor: pointer; }
.chip.toggle { display: inline-flex; align-items: center; gap: var(--sp-sm); color: var(--mut); }
.chip.toggle.on { background: var(--acc); color: var(--on-acc); }
.chip .box { display: inline-grid; place-items: center; width: 14px; height: 14px; border-radius: var(--r-xs);
  border: 1.5px solid var(--mut); font-size: var(--fs-2xs); line-height: 1; color: var(--on-acc); }
.chip.on .box { border-color: currentColor; }
.plus { color: var(--link); font-weight: var(--fw-bold); }
/* --- Onglets de mode --- */
.modes { display: flex; gap: var(--sp-2xs); background: var(--bg2); border-radius: var(--r-pill); padding: var(--sp-2xs); }
.mode { border: 0; background: none; color: var(--mut); font-size: var(--fs-md); font-weight: var(--fw-bold); padding: var(--sp-xs) var(--sp-lg); border-radius: var(--r-pill); cursor: pointer; }
.mode.on { background: var(--acc); color: var(--on-acc); }
.mode:hover:not(.on) { color: var(--fg); }
/* --- Mode Œuvres --- */
.w-host, .w-root { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.w-scroll { flex: 1; overflow-y: auto; padding: var(--sp-2xs) var(--sp-2xl) var(--sp-3xl); display: flex; flex-direction: column; gap: var(--sp-lg); }
.w-scroll h2, .w-workhead h2 { margin: 0; font-size: var(--fs-3xl); font-weight: var(--fw-black); letter-spacing: var(--tracking-tight); }
.w-composers { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--sp-sm); }
.w-composer { display: flex; align-items: center; gap: var(--sp-md); text-align: left; background: none; border: 0; color: var(--fg);
  padding: var(--sp-sm); border-radius: var(--r-md); cursor: pointer; font-size: var(--fs-md); }
.w-composer:hover { background: var(--bg2); }
.w-composer img, .w-composer .ph { width: var(--ctl-xl); height: var(--ctl-xl); border-radius: var(--r-round); object-fit: cover; flex: none; font-size: var(--fs-2xl); background: var(--bg3); }
.w-composer-head { display: flex; align-items: center; gap: var(--sp-xl); }
.w-composer-head img { width: 88px; height: 88px; border-radius: var(--r-round); object-fit: cover; }
.w-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-xs); font-size: var(--fs-sm); color: var(--mut); }
.w-crumbs .cur { color: var(--fg); }
.w-back { border: 0; background: var(--bg2); color: var(--fg); width: var(--ctl-sm); height: var(--ctl-sm); border-radius: var(--r-round); cursor: pointer;
  font-size: var(--fs-md); display: inline-grid; place-items: center; margin-right: var(--sp-2xs); }
.w-back:hover { background: var(--bg3); }
.w-crumbs .sep { opacity: .6; }
.w-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-md); }
.w-toolbar input[type=search] { flex: 1 1 320px; }
.w-toolbar label { display: flex; align-items: center; gap: var(--sp-xs); }
.w-toolbar input[type=checkbox] { accent-color: var(--acc); }
.w-chiprows { display: flex; flex-direction: column; gap: var(--sp-sm); }
.w-chiprow { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-xs); }
.w-chiprow .lbl { width: 84px; flex: none; }
.chip.sel { background: var(--acc); color: var(--on-acc); }
.chip .n { color: var(--mut); font-weight: var(--fw-regular); font-size: var(--fs-xs); }
.chip.sel .n, .chip.on .n { color: inherit; }
.chip.zero:not(.sel) { background: none; box-shadow: inset 0 0 0 1px var(--line); color: var(--mut); }
/* Accueil : choix cumulés, résumé et bouton « Voir les œuvres » */
.w-pickbar { position: sticky; bottom: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-sm) var(--sp-lg);
  padding: var(--sp-md) var(--sp-lg); background: var(--bg2); border-radius: var(--r-lg); box-shadow: var(--sh-md); }
.w-pickbar[hidden] { display: none; }
.w-pickbar-sum { flex: 1 1 0; display: flex; flex-direction: column; gap: var(--sp-3xs); min-width: 0; }
.w-pickbar-sum .strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.w-pickbar .btn.primary { align-self: center; flex: none; white-space: nowrap; }
/* Accueil : raccourcis (filtres les plus ouverts) */
.w-shortcuts { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--sp-sm); }
.w-shortcuts:empty { display: none; }
.w-shortcut { position: relative; min-width: 0; }
.w-shortcut-open { width: 100%; min-height: 72px; display: flex; flex-direction: column; justify-content: space-between; gap: var(--sp-xs);
  text-align: left; padding: var(--sp-md) var(--sp-3xl) var(--sp-md) var(--sp-md); border: 0; border-radius: var(--r-lg);
  background: var(--bg2); color: var(--fg); cursor: pointer; font-size: var(--fs-md); line-height: 1.25; }
.w-shortcut-open:hover { background: var(--bg3); }
.w-shortcut-x { position: absolute; top: var(--sp-2xs); right: var(--sp-2xs); width: var(--ctl-sm); height: var(--ctl-sm); display: grid; place-items: center;
  border: 0; border-radius: var(--r-round); background: none; color: var(--mut); cursor: pointer; }
.w-shortcut-x:hover { background: var(--bg3); color: var(--fg); }
.w-works { display: flex; flex-direction: column; }
.w-work { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-md); text-align: left; background: none; border: 0;
  border-bottom: 1px solid var(--line); color: var(--fg); padding: var(--sp-md) var(--sp-sm); cursor: pointer; font-size: var(--fs-md); }
.w-work:hover { background: var(--bg2); }
.w-work .star { color: var(--link); }
/* Listes d'œuvres regroupées par compositeur */
.w-group { margin-top: var(--sp-md); }
.w-group + .w-group { margin-top: var(--sp-2xl); }
.w-group-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: var(--sp-2xs) var(--sp-md); padding: 0 var(--sp-sm) var(--sp-xs); border-bottom: 2px solid var(--acc); }
.w-group-name { font-size: var(--fs-xl); font-weight: var(--fw-black); color: var(--fg); text-align: left; }
.w-group-name:hover { color: var(--link); }
.w-group .w-work { padding-left: var(--sp-lg); }
.tag { font-size: var(--fs-xs); color: var(--link); background: var(--acc-soft); border-radius: var(--r-pill); padding: var(--sp-3xs) var(--sp-md); white-space: nowrap; }
.w-workhead { padding: var(--sp-2xs) var(--sp-2xl) var(--sp-md); display: flex; flex-direction: column; gap: var(--sp-sm); }
.w-status { display: flex; flex-direction: column; gap: var(--sp-xs); }
.w-movs { display: flex; flex-wrap: wrap; gap: var(--sp-xs); }
.w-movs:empty { display: none; }
.w-tempo-stats { margin: -2px 0 var(--sp-2xs); }
.m.dur { color: var(--fg); font-variant-numeric: tabular-nums; }
.w-cols { flex: 1; min-height: 0; display: grid; grid-template-columns: 270px 1fr; }
.w-facets { overflow-y: auto; padding: var(--sp-lg) var(--sp-lg) var(--sp-3xl) var(--sp-2xl); display: flex; flex-direction: column; gap: var(--sp-xl); }
.w-results { overflow-y: auto; padding: var(--sp-lg) var(--sp-2xl) var(--sp-3xl) var(--sp-xl); display: flex; flex-direction: column; gap: var(--sp-lg); }
.w-facet { display: flex; flex-direction: column; gap: var(--sp-3xs); }
.w-facet-title { display: flex; justify-content: space-between; align-items: baseline; font-weight: var(--fw-bold); font-size: var(--fs-md); margin-bottom: var(--sp-2xs); }
.w-opt { display: flex; align-items: center; gap: var(--sp-sm); padding: var(--sp-3xs) var(--sp-2xs); border-radius: var(--r-sm); cursor: pointer; font-size: var(--fs-sm); }
.w-opt:hover { background: var(--bg2); }
.w-opt input { accent-color: var(--acc); flex: none; margin: 0; }
.w-opt .v { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.w-opt .n { color: var(--mut); font-size: var(--fs-xs); }
.w-opt.on .v { font-weight: var(--fw-bold); }
.w-facet .link { align-self: flex-start; margin-top: var(--sp-3xs); }
.w-grid { grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); }
.cover { position: relative; }
.w-badge { position: absolute; left: 6px; top: 6px; font-size: var(--fs-xs); font-weight: var(--fw-bold); padding: var(--sp-3xs) var(--sp-sm); border-radius: var(--r-pill); background: var(--scrim); color: var(--on-scrim); }
.w-badge.warn { background: var(--warn-strong); }
/* Cartes : clic = fiche de l'album, ▶ = écouter sur Deezer */
.item[role=button] { cursor: pointer; border-radius: var(--r-md); }
.item[role=button]:hover .t { text-decoration: underline; }
.w-plain { background: none; border: 0; padding: 0; margin: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; display: block; width: 100%; }
.w-album-cover { position: relative; }
.w-play { position: absolute; right: 8px; bottom: 8px; width: var(--ctl); height: var(--ctl); border-radius: var(--r-round); display: grid; place-items: center;
  background: var(--play-bg); color: var(--cta) !important; text-decoration: none !important; font-size: var(--fs-md); box-shadow: var(--sh-md);
  transition: transform var(--t-fast), background var(--t-fast); z-index: 1; border: 0; cursor: pointer; font-family: inherit; }
.w-play:hover { background: var(--cta); color: var(--on-cta) !important; transform: scale(1.08); }
.w-play.big { background: var(--cta); color: var(--on-cta) !important; box-shadow: none; position: static; width: auto; height: var(--ctl-lg); border-radius: var(--r-pill); padding: 0 var(--sp-2xl); font-size: var(--fs-md); font-weight: var(--fw-bold); align-self: flex-start; display: inline-flex; align-items: center; gap: var(--sp-sm); }
.w-play.big:hover { background: var(--cta-hover); transform: none; }
/* Fiche d'album */
.w-albumview { gap: var(--sp-lg); }
.w-album-head { display: grid; grid-template-columns: 240px 1fr; gap: var(--sp-2xl); align-items: start; }
.cover.big { width: 240px; aspect-ratio: 1; }
.w-album-info { display: flex; flex-direction: column; gap: var(--sp-md); min-width: 0; }
.w-album-info h2 { margin: 0; }
.w-people { display: flex; align-items: baseline; gap: var(--sp-md); flex-wrap: wrap; }
.w-people .lbl { width: 140px; flex: none; }
.w-work-block { border-top: 1px solid var(--line); padding: var(--sp-lg) 0 var(--sp-2xs); display: flex; flex-direction: column; gap: var(--sp-sm); }
.w-work-title { font-size: var(--fs-lg); }
.w-wtitle { font-size: var(--fs-lg); font-weight: var(--fw-medium); text-align: left; }
.w-tracks { margin: var(--sp-2xs) 0 0; padding-left: var(--sp-2xl); display: flex; flex-direction: column; gap: var(--sp-3xs); font-size: var(--fs-sm); color: var(--mut); }
.w-tracks li { display: list-item; }
.w-tracks .tt { color: var(--fg); }
.w-work-play { margin-left: var(--sp-md); vertical-align: middle; }
.w-track { display: flex; align-items: center; gap: var(--sp-xs); padding: var(--sp-2xs) 0; color: var(--mut); border-radius: var(--r-sm); }
.w-track .tt { flex: 1; min-width: 0; }
.w-track:hover .tt { text-decoration: underline; }
.w-tracks .td { margin-left: var(--sp-md); font-variant-numeric: tabular-nums; }
.m.warn { color: var(--warn); }
.m.rec { color: var(--link); }
.w-facets-body { display: flex; flex-direction: column; gap: var(--sp-xl); }
/* Accueil : résultats par catégorie */
.w-sections { display: flex; flex-direction: column; gap: var(--sp-xl); }
.w-sections:empty { display: none; }
.w-section-head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--sp-md); }
.w-section-head h3 { margin: 0 0 var(--sp-xs); }
.w-section-head > .link { flex: none; white-space: nowrap; }
.w-scroll > h3 { margin-top: var(--sp-lg); }
.w-scroll > .btn, .w-workhead > .btn { align-self: flex-start; }
/* Interprète : cartes d'album (pochette + œuvres) */
.w-albums { display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: var(--sp-xl) var(--sp-2xl); }
.w-album { display: flex; gap: var(--sp-lg); min-width: 0; }
.w-album-cover { flex: none; width: 120px; }
.w-album-cover .cover { margin: 0; }
.w-album-body { min-width: 0; display: flex; flex-direction: column; gap: var(--sp-3xs); }
.w-album-body > .t { color: var(--fg); text-decoration: none; }
.w-album-body > .t:hover { text-decoration: underline; }
.w-album-works { list-style: none; margin: var(--sp-xs) 0 0; padding: 0; display: flex; flex-direction: column; gap: var(--sp-3xs); font-size: var(--fs-sm); }
.w-album-works li { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.w-album-works .link { text-align: left; font-size: var(--fs-sm); }
.w-facets-head, .w-filter-btn { display: none; }
/* Coque : la page au milieu, puis la recherche et la barre de menu, fixes en bas */
.w-shell, .w-view { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.w-searchbar { flex: none; padding: var(--sp-sm) var(--sp-2xl); background: var(--bg); }
input.w-search { width: 100%; height: var(--ctl-lg); font-size: var(--fs-lg); padding: 0 var(--sp-xl); }
.w-nav { flex: none; display: flex; background: var(--bg); }
.w-tab { flex: 1; display: flex; flex-direction: column; align-items: center; gap: var(--sp-3xs); padding: var(--sp-sm) var(--sp-2xs) var(--sp-md); border: 0; background: none;
  color: var(--mut); font-size: var(--fs-xs); font-weight: var(--fw-medium); cursor: pointer; }
.ico { display: inline-flex; flex: none; width: 1.15em; height: 1.15em; }
.ico svg { width: 100%; height: 100%; }
.link .ico, .ico.inline { vertical-align: -0.2em; }
.link .ico { margin-left: var(--sp-3xs); }
.ico.inline { width: 0.9em; height: 0.9em; }
.w-crumbs .ico.sep { width: 1em; height: 1em; }
.chip .ico.chip-x { width: 1em; height: 1em; margin-left: var(--sp-2xs); opacity: .6; vertical-align: -0.15em; }
.chip .box .ico { width: 12px; height: 12px; }
.chip .box .ico svg { stroke-width: 3; }
.w-play .ico { width: 1.1em; height: 1.1em; }
.w-track-play.ico { width: var(--ctl-sm); height: var(--ctl-sm); padding: 9px; align-self: center; border-radius: var(--r-round); background: var(--play-bg); color: var(--cta); }
.w-track:hover .w-track-play { background: var(--cta); color: var(--on-cta); }
.w-tab .w-tab-icon { width: 52px; height: 28px; padding: 4px 16px; border-radius: var(--r-pill); }
.w-tab-icon svg { stroke-width: 1.75; }
.w-tab:hover { color: var(--fg); }
.w-tab.on { color: var(--link); }
.w-tab.on .w-tab-icon { background: var(--acc); color: var(--on-acc); }
/* Grand écran : en-tête du site, menu et recherche sur une seule ligne en haut */
@media (min-width: 900px) {
  .w-shell { display: grid; grid-template-columns: minmax(228px, 1fr) auto minmax(180px, 360px);
    grid-template-rows: auto auto minmax(0, 1fr) auto; grid-template-areas: "head nav search" "banner banner banner" "view view view" "player player player"; }
  .w-shell > .head { grid-area: head; min-width: 0; }
  .w-shell > .web-ext { grid-area: banner; }
  .w-shell > .w-view { grid-area: view; }
  .w-shell > .dz-rc { grid-area: player; }
  .w-shell > .w-nav { grid-area: nav; align-self: center; gap: var(--sp-2xs); }
  .w-shell > .w-searchbar { grid-area: search; align-self: center; padding: 0 var(--sp-2xl) 0 var(--sp-md); }
  .w-shell > .w-searchbar input.w-search { height: var(--ctl); font-size: var(--fs-md); }
  .w-nav .w-tab { flex-direction: row; gap: var(--sp-xs); padding: var(--sp-sm) var(--sp-md); border-radius: var(--r-pill); font-size: var(--fs-sm); }
  .w-nav .w-tab:hover:not(.on) { background: var(--bg2); }
  .w-nav .w-tab.on { background: var(--acc); color: var(--on-acc); }
  .w-nav .w-tab .w-tab-icon { width: var(--fs-lg); height: var(--fs-lg); padding: 0; background: none; }
  /* Sans en-tête (extension) : le menu et la recherche occupent la ligne */
  .w-shell:not(:has(> .head)) > .w-nav { grid-column: 1 / 3; justify-self: start; padding-left: var(--sp-xl); }
}
/* Écran étroit (téléphone, fenêtre réduite) : filtres dans un panneau glissant */
@media (max-width: 760px) {
  .w-scroll, .w-workhead, .w-searchbar { padding-left: var(--sp-lg); padding-right: var(--sp-lg); }
  .w-scroll h2, .w-workhead h2 { font-size: var(--fs-2xl); }
  /* L'onglet du bas indique déjà la page : pas de titre en haut. */
  .w-tabtitle { display: none; }
  .w-composers { grid-template-columns: 1fr; gap: 0; }
  /* Toute la vue défile : l'en-tête de l'œuvre disparaît en faisant glisser. */
  .w-root { overflow-y: auto; -webkit-overflow-scrolling: touch; }
  .w-cols { grid-template-columns: 1fr; position: relative; flex: none; }
  .w-results { padding: var(--sp-md) var(--sp-lg) var(--sp-3xl); overflow: visible; }
  .w-facets { display: none; }
  .show-filters .w-facets { display: flex; position: fixed; left: 0; right: 0; bottom: 0; max-height: 78vh; z-index: 10;
    padding: 0 var(--sp-xl) var(--sp-3xl); background: var(--bg2); border-radius: var(--r-xl) var(--r-xl) 0 0;
    box-shadow: var(--sh-lg); }
  .w-facets-head { display: flex; position: sticky; top: 0; z-index: 1; justify-content: space-between; align-items: center;
    padding: var(--sp-lg) 0 var(--sp-md); background: var(--bg2); }
  .w-filter-btn { display: inline-flex; align-items: center; }
  .w-toolbar input[type=search] { flex-basis: 100%; order: 3; }
  .w-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: var(--sp-lg) var(--sp-md); }
  .w-chiprow .lbl { width: 100%; }
  .w-composer-head img { width: 64px; height: 64px; }
  .w-albums { grid-template-columns: 1fr; }
  .w-album-head { grid-template-columns: 1fr; }
  .cover.big { width: min(260px, 70vw); }
  .w-people .lbl { width: 100%; }
  .w-album-cover { width: 96px; }
  .w-album-works li { white-space: normal; }
}
`;
