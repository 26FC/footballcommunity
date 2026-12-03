# Kedah Football Community (KFC)

A Football Manager-style club web app built on real Malaysian football. Part of the Multiple Sports Empire.

- Real clubs and players (about 1,330 clubs and 11,000 players, plus national teams), real fixtures and results entered by the club admin
- Sports-site home page: story carousel, next-match countdown, results, featured players
- Fans: own squad, transfer offers, line-up, club vote, leaderboard; paid membership with receipt approval
- Community: amateur clubs, players, managers and assistants, friendlies, competitions (league, knockout, Swiss, groups + knockout), goal scorers, ratings and values
- Main squad: 25 pros + up to 10 amateur call-ups from the Community

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole app in one file (built) |
| `src/` | Source: page shell and styles (`head-app.html`), player data (`data.js`, `nt.js`), app code (`app.js`, `cm.js` Community, `hm.js` home page, `lg.js` AI logo ideas) |
| `build.py` | Rebuilds `index.html` from `src/` |
| `wordpress/` | WordPress plugin + theme version (on hold) and `build_wp.py` to refresh its assets from `src/` |

## Build

```
python3 build.py
```

## Running it

The live app runs inside Claude, where shared data (club records, members, Community, votes) and the AI features are provided by Claude. Opened anywhere else (for example GitHub Pages), `index.html` still works but saves everything on the visitor's own device only.

## Live site

Published with GitHub Pages from the `main` branch: https://thebandit10.github.io/footballcommunity/
Every change made to the app in Claude is pushed here too.
