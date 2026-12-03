"""Turn the Kedah Club artifact sources into WordPress plugin assets."""
import re, os, sys
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kedah-club-manager', 'assets')

head = open(f'{SRC}/head-app.html', encoding='utf8').read()
css = re.search(r'<style>(.*?)</style>', head, re.S).group(1)
css = re.sub(r'/\*\s*VOICE:.*?\*/', '', css, count=1, flags=re.S)
css += """
/* WordPress additions */
.kc-acct{display:inline-flex;align-items:center;gap:6px;text-decoration:none}
a.rolebtn{color:inherit;text-decoration:none}
.kc-wcpay{display:flex;gap:8px;flex-wrap:wrap}
"""
open(f'{OUT}/css/kc-app.css', 'w', encoding='utf8').write(css.strip() + '\n')

data = open(f'{SRC}/data.js', encoding='utf8').read() + '\n' + open(f'{SRC}/nt.js', encoding='utf8').read()
open(f'{OUT}/js/kc-data.js', 'w', encoding='utf8').write('/* Kedah Club: real clubs, players and national teams. */\n' + data + '\n')

app = open(f'{SRC}/app.js', encoding='utf8').read()
cm = open(f'{SRC}/cm.js', encoding='utf8').read() + '\n' + open(f'{SRC}/hm.js', encoding='utf8').read() + '\n' + open(f'{SRC}/lg.js', encoding='utf8').read()
marker = '/* ---------- boot'
assert marker in app
app = app.replace(marker, cm + '\n' + marker, 1)

def rep(a, b, n=1):
    global app
    c = app.count(a)
    if c != n:
        sys.exit(f'patch failed ({c}x): {a[:80]}')
    app = app.replace(a, b)

# Wording: "Claude" -> WordPress site wording
rep("note='The agent is only available inside Claude, so the app picked by market value instead.'",
    "note='The AI agent is not set up on this site, so the app picked by market value instead.'")
rep("The full leaderboard appears when the app is open inside Claude.", "Log in to see the full leaderboard.")
rep("Fans and their clubs appear here when the app is open inside Claude with the shared records connected.", "Fans and their clubs appear here once people log in.")
rep("Fans show up here after they open it while signed in to Claude.", "Fans show up here after they log in and open the app.")
rep("'The transfer agent is not available here. Open the app inside Claude.'", "'The transfer agent is not set up on this site.'")
rep("'Allow this app to use Claude to get suggestions.'", "'The AI agent is not set up on this site.'")
rep("'The transfer agent is not available here. Open the app inside Claude to make offers.'", "'The transfer agent is not set up on this site.'")
rep("'You need to allow this app to use Claude to run the transfer agent.'", "'The AI agent is not set up on this site. Ask the club admin.'")
rep("goLocal('this page is open outside Claude')", "goLocal('the club server could not be reached')")
rep("goLocal('sign in to Claude to see the shared club records')", "goLocal('the club server could not be reached')")
app = app.replace("Sign in to Claude to add to Community.", "Log in to add to Community.")
app = app.replace("Sign in to Claude to register a club and add results.", "Log in to register a club and add results.")

# Header: account link instead of the plain "Fan view" label
rep(""":`<span class="rolebtn">Fan view</span>`;""",
    """:(window.KC_WP?(KC_WP.loggedIn?`<a class="rolebtn kc-acct" href="${esc(KC_WP.accountUrl)}" title="My account">${esc(KC_WP.userName||'My account')}</a>`:`<a class="rolebtn kc-acct" href="${esc(KC_WP.loginUrl)}">Log in</a>${KC_WP.registerUrl?` <a class="rolebtn kc-acct" href="${esc(KC_WP.registerUrl)}">Join</a>`:''}`):`<span class="rolebtn">Fan view</span>`);""")

# Membership page: online payment (WooCommerce) next to manual receipts
rep("""${card('What members get',""",
    """${window.KC_WP&&!top?card('Pay online',KC_WP.loggedIn?(KC_WP.wcUrl?`<p class="pad" style="margin:0">Pay by card or online banking. Your membership starts as soon as the payment goes through.</p><div class="pad kc-wcpay"><a class="btn pri" href="${esc(KC_WP.wcUrl)}">Pay online · ${payPrice()}</a></div>`:'<p class="pad mute" style="margin:0">Send your payment receipt below and the club admin will approve it.</p>'):`<p class="pad" style="margin:0">Log in or create an account first, then come back here to pay.</p><div class="pad kc-wcpay"><a class="btn pri" href="${esc(KC_WP.loginUrl)}">Log in</a>${KC_WP.registerUrl?`<a class="btn" href="${esc(KC_WP.registerUrl)}">Create account</a>`:''}</div>`):''}${card('What members get',""")

open(f'{OUT}/js/kc-app.js', 'w', encoding='utf8').write('/* Kedah Club app. */\n' + app + '\n')
for f in ['css/kc-app.css', 'js/kc-data.js', 'js/kc-app.js', 'js/kc-bridge.js']:
    print(f, os.path.getsize(f'{OUT}/{f}'))

# Club index for server-side pages (theme home page): id -> name, short, colours
import json, subprocess
js = open(f'{SRC}/data.js', encoding='utf8').read()
node = js + "\nprocess.stdout.write(JSON.stringify(REAL.map((c,i)=>[c.n,c.s,c.c1,c.c2,c.free?0:(i*3)%4,c.free?1:0])))"
open(os.path.join(OUT, '_idx.js'), 'w', encoding='utf8').write(node)
idx = subprocess.run(['node', os.path.join(OUT, '_idx.js')], capture_output=True, text=True, check=True).stdout
os.remove(os.path.join(OUT, '_idx.js'))
open(f'{OUT}/clubs-index.json', 'w', encoding='utf8').write(idx)
print('clubs-index.json', len(idx), len(json.loads(idx)))
