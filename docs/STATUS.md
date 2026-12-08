# Project Status — current state only

Updated **2026-12-08**. History: `CHANGELOG.md`. Career map:
`ROAD-TO-WORLDS-STATUS.md`. Earlier integration handoffs: `docs/handoff-rc9/`.

## Production

- **Main v2.2.15:** the event result card no longer shows a negative prize and points on the count-up's first frame (display only).
- **v2.2.7–2.2.14** (details in CHANGELOG): content pages link their other languages (#324); thin RLCS database pages are `noindex` (#323); the 2.1 notice skips newcomers; search pass (#321–#322); annual career references and the RTW retune (BALANCE_VERSION 60, `docs/balance/2026-12-01-rtw-retune.md`); one canonical org buff (`org-buffs.json`).
- The 2.1 career/UI release, French interface/landing and privacy-policy update are in production. The Pro career remains off.

## Staging

- **v2.3.0-rc.11, the last list before main:** the skip plays its days with their news and waits on a bombshell; Play is the main button again; the series plan is a drawn board (style wheel, edge per game, swing curves); the career setup is choices left, summary right, with match view clips; one Skip ends every tutorial; the Regional Series is entered by default; the club era's review fixes (a job change keeps the club's seat, no org seated twice) (R442–R446, #359–#361, BALANCE_VERSION 68).
- **v2.3.0-rc.12–rc.15, the viewer's replay and highlights** (R447–R450, #362–#365): an 8-10 s replay for every goal (the buzzer beater and the overtime winner included) with its own camera (the unfinished upper arena kept out of frame) and slow motion on the scorer's last touch; a kickoff camera that no longer steps through the 3-2-1; a game that freezes when the ball touches the ground at 0:00; highlights at 1x with longer clips, the kickoff after each goal and a dip to dark between clips. Bundle 0.7.5 is a patch of the built 0.7.1 (`scripts/patch-match-viewer.mjs`): **port it to `rocket-draft-match-viewer` before its next build**, or that build drops it.
- **v2.3.0-rc.6–rc.10, the match viewer** (R441, #356–#358): Results / Highlights / Full match, chosen at setup and in Training; the viewer bundle is built in the `rocket-draft-match-viewer` repo and served from `public/match-viewer/`.
- **v2.3.0-rc.1–rc.5, the club era** (R268–R440): the RLCS 2027 Club Championship from 2027, the regional pyramid (Cup, Series, Opens, Leagues), a week of preparation, decisions before the game, Breakout and Specialist rarities. Open: R426's note, R298, the rarity rates (#327).

**Release v2.3.0 (waiting on Miguel's gate):** `clubEra` and `matchViewer` are still `STAGING_BUILD` only; shipping 2.3 to main means moving both to `RELEASE_BUILD` (and `stagingFlags.test.ts` with them), then merging staging into main.

## Release flags

Always on: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`),
`showEliminatorTeam`. Off: `careerHardStabilityRule`, `proCareer`.

On in production exports except playtest (`RELEASE_BUILD`), off in dev/tests
unless explicitly enabled: `matchdayStyles`, `worldLife`,
`matchdayDecisions`, `matchdayBoxScore`, `realOrgStart`, `board`,
`endlessVariety`, `fanFeed`, `lockerRoom`, `mediaDays`, `eventFormats`.
Staging build only until the v2.3.0 gate: `clubEra`, `matchViewer`.
`previewTools` follows staging/dev; the type lab is dev only.
French is on except playtest (`NEXT_PUBLIC_FRENCH=0` disables it).

## Data and balance

- Ratings/rosters: `data-sources/teams.md`; org identity profiles: `org-buffs.json`; annual career references: `career-history.json`.
- `build:data` generates the runtime JSONs; `validate:data` verifies them. Missing ambiguous career choices fail the build. Draft cuts remain distinct.
- The new audit measures real Majors/Worlds fields in Normal/Hard and continuation of previous-version saves. Its method, limits and calibration changes are in the release report.

## Open follow-ups from the UI/integration handoffs

- Phone/browser checks still unrecorded for held-mood marks, mood sheet, goal deadlines, dialog focus fallback and TRAIN-MARKET phone widths.
- A development-only React update-before-mount error on Saves was reported but not reproduced during integration.
- `/duel` share art needs `node scripts/build-og-duel.mjs`; its wording/alt were updated previously.
- `docs/sql/v2.2-referrals.sql` remains Miguel's account-side step.
- Request indexing of `/rocket-league-manager` in GSC after deploy; evaluate first events per landing visit.
- After 2.2.11 deploys (Miguel, in Search Console): resubmit the sitemap, request indexing of the main landings, import into Bing; around 29/12 compare the 28-day report with 2–29/11 (guide CTR 2.34 %, landing position 4.06, `/rlcs/teams` 9.6, players 11.2).
- Open for Miguel: a 60–90 s Road to Worlds video on YouTube (then embed it on the landing with `VideoObject`), and sending the landing to the creators covering Rocket League career mode.
- Product follow-ups retained from rc.9: locker-room positive effect/Hard dynasty lean; manager-post frequency/effects; inherited org deals/signing-cap presentation; share-frame cosmetic; challenge-reset copy. See the original handoffs and `PENDING-COSMETICS.md` for the detailed proposals.

## Standing contracts

Main moves on Miguel's request; staging has separate history. Never force-push
or run a local production deploy with `.env.local` (it contains Supabase keys).
Player saves stay on rocketdraft.app; staging is a separate origin. Persist
keys/versions are frozen, repairs additive. Hosting is pure static export on
an assets-only Worker. Art/manifests follow the documented build pipeline.
