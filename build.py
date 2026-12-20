"""Build index.html (the whole app in one file) from src/."""
import os
D = os.path.dirname(os.path.abspath(__file__))
S = lambda f: open(os.path.join(D, 'src', f), encoding='utf8').read()
app = S('app.js')
extra = S('cm.js') + '\n' + S('hm.js') + '\n' + S('lg.js') + '\n' + S('nv.js') + '\n' + S('rb.js') + '\n' + S('pl.js') + '\n' + S('cs.js') + '\n' + S('ads.js') + '\n' + S('i18n.js')
marker = '/* ---------- boot'
assert marker in app, 'boot marker missing in app.js'
app = app.replace(marker, extra + '\n' + marker, 1)
html = S('head-app.html') + S('web.js') + '\n' + S('data.js') + '\n' + S('nt.js') + '\n' + app + '\n</script>\n</body>\n</html>\n'
open(os.path.join(D, 'index.html'), 'w', encoding='utf8').write(html)
print('index.html', len(html), 'bytes')
