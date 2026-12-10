#!/usr/bin/env bash
# Maquette commentable : l'application web en un seul fichier HTML, avec des
# données d'exemple (maquette/mock.js) à la place d'Open Opus, Deezer et
# MusicBrainz. Résultat : maquette/_out/index.html, à publier comme artefact.
set -euo pipefail
cd "$(dirname "$0")/.."
scripts/build-web.sh >/dev/null
mkdir -p maquette/_out
python3 - <<'PY'
import re
html = open("_site/index.html", encoding="utf-8").read()
def inline(name):
    src = open(f"_site/{name}" if name != "mock.js" else "maquette/mock.js", encoding="utf-8").read()
    if name == "shim.js":  # IndexedDB peut être interdit dans le cadre de l'artefact
        src = src.replace('indexedDB.open("deezer-classique", 1)', '(() => { try { return indexedDB.open("deezer-classique", 1); } catch { return {}; } })()')
    if name == "app.js":   # pas de service worker dans la maquette
        src = src.replace('if ("serviceWorker" in navigator)', 'if (false)')
    return "<script>\n" + src.replace("</script", "<\\/script") + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: inline(m.group(1)) + (("\n  " + inline("mock.js")) if m.group(1) == "shim.js" else ""), html)
html = re.sub(r'\s*<link rel="(manifest|icon|apple-touch-icon)"[^>]*>', "", html)
html = html.replace("<title>Classique — recherche pour Deezer</title>",
  '<title>Maquette Classique</title>\n  <meta name="claude:search" content="Maquette interactive de l\'application Classique, un moteur de recherche de musique classique pour Deezer, affichée dans un cadre de téléphone. On y parcourt œuvres, compositeurs, époques et labels avec des données d\'exemple, et on commente chaque élément de l\'interface.">')
frame = """
    /* Maquette : cadre de téléphone sur grand écran. */
    @media (min-width: 560px) {
      html { background: #2a2a31; }
      body { background: radial-gradient(circle at 50% 20%, #3a3a44, #1c1c21); }
      .panel.web { inset: 24px auto 24px 50%; width: 393px; max-height: 852px; margin: auto 0; transform: translateX(-50%);
        border-radius: 36px; overflow: hidden; box-shadow: 0 0 0 10px #0b0b0d, 0 30px 80px rgba(0,0,0,.6); }
    }
    .mq-note { position: fixed; left: 12px; bottom: 10px; font: 12px/1.3 system-ui, sans-serif; color: #9a9aa6; max-width: 240px; }
    @media (max-width: 559px) { .mq-note { display: none; } }
  </style>"""
html = html.replace("  </style>", frame, 1)
html = html.replace("<body>", '<body>\n  <div class="mq-note">Maquette avec données d\'exemple : les albums et pochettes sont fictifs.</div>', 1)
open("maquette/_out/index.html", "w", encoding="utf-8").write(html)
PY
echo "Maquette : maquette/_out/index.html ($(wc -c < maquette/_out/index.html) octets)"
