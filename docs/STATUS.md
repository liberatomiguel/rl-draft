# Project Status: current state only

Updated **2026-12-30**. History: `CHANGELOG.md`. Career: `ROAD-TO-WORLDS-STATUS.md`.
Open items that are not current work: `BACKLOG.md`. Every doc: `README.md` (this folder).

## Production

**v2.4.22** (2026-12-30), BALANCE_VERSION **85**, on https://rocketdraft.app. What each version brought: `CHANGELOG.md`.
2.4.17 to 2.4.19 went out inside it. "Continue" is the career played last on any device, and a full device is told what was left out (#459).
Christmas gift live: a login from 24 to 26/12 (UTC) keeps the title North Pole MVP and the banner Snow Day (#409).

- **Draft, Daily, Quiz, Challenges, Missions, Season 1** (since 12/11), accounts and boards.
- **Road to Worlds**: 2027 Club Championship, established orgs, the 3D match viewer
  (bundle 0.21.0, built from `rocket-draft-match-viewer`; never run `patch-match-viewer.mjs` on 0.7.6 or later).
- **Friends League** (v2.3.0 to v2.3.10): rooms on the `rocket-draft-rooms` Worker,
  deployed apart from the site with `npm run rooms:deploy`. `FRIENDS-LEAGUE.md`.
- **v8 special cards**: Hall of Fame, Contender, Legacy Org +5.
- Languages: EN, PT, FR (FR falls back to English).

Watch: the rooms Worker in Cloudflare (Metrics), the "Friends League & Duel" board
in PostHog (dashboard 1226778).

## In progress

**Player Career** (`/player`), a new mode: live since 2.4.0 (on in every build but the
playtest). Latest pass:
**v2.4.22, live** (PC125 to PC151: chats and guide, goals that close chapters, week's
rhythm, brackets, Majors and Worlds, feed, studio). To try by hand: the training games on a phone, the pace of chapters 2 and 3. `PLAYER-CAREER.md`.

**Career: game plan and training week** (R470 to R472, BALANCE_VERSION 83): live
since 2.4.0. Not seen on screen yet:
the LAN bootcamp button and the plan locked during a series; titles in simulated South
American careers rose (0.27 to 0.45 a season over all regions, small sample).

## Staging

**v2.5.0-rc.1** (2026-12-30), branch `feat/legacy-replay`: worlds, stories, eras and the career book in both careers (`SAGAS.md`, `FEATURES.careerSagas`), waiting for Miguel's look. How hard a world with rules is for a good player is not measured. The match viewer's sources are committed on its own `main` since 0.18.0.
Not merged: `claude/amazing-brown-huvj5v`, a calibration of the old Pro mode (off, replaced by the Player Career).
The Workers Builds are refused since 29/12: the month's build minutes ran out (confirmed in the API) and renew on 31/12 at 23:59 UTC. After that a push to `main` publishes by itself. Until then: `npm run deploy` on Miguel's computer. A cloud chat: `DEPLOY-CLOUDFLARE.md` §5, "Publishing from a cloud chat".

Not seen by Miguel yet: the house models (PC100), the phone screens on a real phone (R482, R483, PC92, PC93).

## Release flags

Always on: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`).
Kill switches: `NEXT_PUBLIC_PLAYER_CAREER=0`, `NEXT_PUBLIC_FRIENDS_LEAGUE=0`, `NEXT_PUBLIC_FRENCH=0`.
Off: `careerHardStabilityRule`, `proCareer` (replaced by `playerCareer`).

On in production except playtest (`RELEASE_BUILD`), off in dev and tests unless
enabled: `matchdayStyles`, `worldLife`, `matchdayDecisions`, `matchdayBoxScore`,
`realOrgStart`, `board`, `endlessVariety`, `fanFeed`, `lockerRoom`, `mediaDays`,
`eventFormats`, `clubEra`, `matchViewer`.
Staging and dev only: `careerSagas`. `previewTools` follows staging and dev.

## Open

Miguel, on the accounts and consoles:
- Turn CAPTCHA on (v2.3.12 is live, so it is safe now) in Supabase (Authentication,
  Attack Protection, Turnstile) with the secret of the widget "Rocket Draft sign-in"
  (Cloudflare, Turnstile). #403.
- Search Console: compare the 28-day report around 28/12 with 2–29/11 (guide CTR
  2.34 %, landing position 4.06, teams 9.6, players 11.2), #376. Read 29/12: landing position 3.3,
  guide CTR 2.16% at 6.3, 12,003 clicks. Clicks fell 44% and impressions 33% from 14-18/12 to 24-27/12:
  look again in mid January. After 2.4.0, ask for the indexing of the five pages of #452.
- Career video for the landing, r/RocketLeague post, creator pitch:
  `marketing/seo-kit-carreira-2026-12-14.md` (untracked).

Product:
- After v2.3.13: read `quality_page_feel` by `clsPart` and `inpPart` after a few days (#404).
- The legendary special card on an iPhone (v2.3.10) still needs a look on the phone.
- Phone checks not recorded: held-mood marks, mood sheet, goal deadlines, dialog
  focus, the training and market screens' widths.
- A dev-only React "update before mount" error on Saves, never reproduced.
- `/duel` share art: `node scripts/build-og-duel.mjs`.
- Career questions kept from rc.9: the locker room's positive effect, Hard dynasty
  lean, manager-post effects, inherited deals.

## Standing contracts

Main moves on Miguel's request; staging has its own history. Never force-push, and
never deploy locally with `.env.local`. Saves stay on rocketdraft.app; persist keys
and versions are frozen, repairs additive. Supabase Data API: 100 rows at most, and
new tables are not exposed by themselves, so every SQL file grants what the client
needs (#378). Hosting is a pure static export on an assets-only Worker.
