# Project Status — current state only

Updated **2026-12-04**. History: `CHANGELOG.md`. Career map:
`ROAD-TO-WORLDS-STATUS.md`. Earlier integration handoffs: `docs/handoff-rc9/`.

## Production

- **Main v2.2.15:** the event result card no longer shows a negative prize and points on the count-up's first frame (display only).
- **v2.2.7–2.2.14** (details in CHANGELOG): content pages link their other languages (#324); thin RLCS database pages are `noindex` (#323); the 2.1 notice skips newcomers; search pass (#321–#322); annual career references and the RTW retune (BALANCE_VERSION 60, `docs/balance/2026-12-01-rtw-retune.md`); one canonical org buff (`org-buffs.json`).
- The 2.1 career/UI release, French interface/landing and privacy-policy update are in production. The Pro career remains off.

## Staging

- **v2.3.0-rc.3, the regional pyramid** (`FEATURES.clubEra`): the Regional Cup (32 clubs EU/NA, 16 elsewhere) and the Regional Series (ten Sunday stops, Finals W29) give every club official games all year; the 8-team leagues spread to W25; league money arrives series by series (fees, `feeShare` 0.5). Official events get a week of preparation (focus set on Monday, dossier, team talk, the coach's read between games; the AI prepares too). An rc.2 club season finishes as rc.2. Decisions R317–R360, BALANCE_VERSION 64; reports `docs/club-era/`. To play: a 2027 takeover with a partner and one with a weak non-partner, through a Cup run and a few Series stops. Open for Miguel: the rc.3 gate decisions (the R350 cash low at the top, Series invitations, the Cup's English name in PT).
- **v2.3.0-rc.2:** Breakout and Specialist rarities (2.2 % / 1.8 %, #325–#330), 135 special cards, 43 new lineups, RTW anchors R314–R316. Open: the rates (#327), the provisional Solar/Bibbaba/Reyyn Breakouts, countries for new players.
- **v2.3.0-rc.1:** the RLCS 2027 Club Championship replaces the classic format from 2027 (R268–R311). Open: R298 (a 0 % goal for the weakest EU org).

## Release flags

Always on: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`),
`showEliminatorTeam`. Off: `careerHardStabilityRule`, `proCareer`.

On in production exports except playtest (`RELEASE_BUILD`), off in dev/tests
unless explicitly enabled: `matchdayStyles`, `worldLife`,
`matchdayDecisions`, `matchdayBoxScore`, `realOrgStart`, `board`,
`endlessVariety`, `fanFeed`, `lockerRoom`, `mediaDays`, `eventFormats`.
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
