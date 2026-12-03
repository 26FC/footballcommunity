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
| `src/web.js` | Website version: logins and shared data through Supabase (only active on the website, not inside Claude) |
| `supabase/setup.sql` | One-time database setup for Supabase |
| `build.py` | Rebuilds `index.html` from `src/` |
| `wordpress/` | WordPress plugin + theme version (on hold) and `build_wp.py` to refresh its assets from `src/` |

## Build

```
python3 build.py
```

## Running it

Inside Claude, shared data and AI features come from Claude. On the website (GitHub Pages), logins and shared data come from Supabase: run `supabase/setup.sql` once, put the project's anon key in `src/web.js`, and rebuild. AI features (logo ideas, transfer agent) are only available inside Claude.

## Live site

Published with GitHub Pages from the `main` branch: https://thebandit10.github.io/footballcommunity/
Every change made to the app in Claude is pushed here too.
