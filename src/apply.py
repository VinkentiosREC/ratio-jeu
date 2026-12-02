"""Assemble la version publiée : base.html (dernier build) + addon.css + addon.js + petites retouches."""
import pathlib, sys
D = pathlib.Path(__file__).parent
s = (D / 'base.html').read_text(encoding='utf-8')

def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:80])
    s = s.replace(old, new)

# bloc « Mur des excuses » sur l'écran de fin, avant « Moments forts »
rep('<section class="box"><h2>Moments forts</h2>',
    '${typeof wallEndHtml=="function"?wallEndHtml():""}\n  <section class="box"><h2>Moments forts</h2>')

rep('29 r\\xF4les tir\\xE9s au hasard', '${ROLE_ORDER.length} r\\xF4les tir\\xE9s au hasard')

# ---------- nettoyage (traces de dev, données tierces, anciens noms) ----------
import re
rep('\n<meta name="claude:viewport-fit-sides" content="cover">', '')
s = re.sub(r'"contributors":\[[^\]]*\]', '"contributors":[]', s)
rep('window.__RATIO_PEER&&Object.assign(PEER_OPTS,window.__RATIO_PEER);', '')
rep('||window.__noHold', '')
s, k = re.subn(r',\{urls:"turn:openrelay[^}]*\}', '', s); assert k == 3, k
s = s.replace('M\\xE9diapartout', 'La Source').replace('@mediapartout', '@lasource')
# ---------- sécurité : connexions limitées au strict nécessaire ----------
CSP = ("default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; "
       "img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; "
       "connect-src 'self' https://0.peerjs.com wss://0.peerjs.com https://nyx-scores.adressegratuite05.workers.dev; "
       "object-src 'none'; base-uri 'none'; form-action 'none'")
rep('<meta name="robots" content="noindex">', '<meta name="robots" content="noindex"><meta http-equiv="Content-Security-Policy" content="' + CSP + '"><meta name="referrer" content="no-referrer">')
for bad in ['__RATIO', '__noHold', 'claude:', 'openrelay', 'diapartout', '@gmail']:
    assert bad not in s, bad

css = (D / 'addon.css').read_text(encoding='utf-8')
js = (D / 'addon.js').read_text(encoding='utf-8')
s = s.rstrip() + '\n<style>\n' + css + '\n</style>\n<script>\n' + js.replace('</script', '<\\/script') + '\n</script>\n'
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else D / 'index.html')
out.write_text(s, encoding='utf-8')
print(out, len(s))
