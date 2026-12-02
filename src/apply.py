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

css = (D / 'addon.css').read_text(encoding='utf-8')
js = (D / 'addon.js').read_text(encoding='utf-8')
s = s.rstrip() + '\n<style>\n' + css + '\n</style>\n<script>\n' + js.replace('</script', '<\\/script') + '\n</script>\n'
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else D / 'index.html')
out.write_text(s, encoding='utf-8')
print(out, len(s))
