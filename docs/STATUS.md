# Project Status — current state only

Updated **2026-12-02**. History: `CHANGELOG.md`. Career map:
`ROAD-TO-WORLDS-STATUS.md`. Earlier integration handoffs: `docs/handoff-rc9/`.

## Production

- **Main v2.2.15:** the event result card no longer shows a negative prize and points ("-$639", "+ -14" for a 3rd place) when the count-up animation's first frame predates its start; display only, the money and points paid were right.
- **v2.2.14:** content pages end with a quiet line linking their other language versions (#324).
- **v2.2.13:** RLCS database pages with a single historical roster or season are `noindex` and out of the sitemap (555 URLs, was 805); team and player pages gain figures, linked teammates and longest-serving players (DESIGN-DECISIONS #323).
- **v2.2.12:** a newcomer no longer gets the 2.1 update notice after the welcome tour or the first run (only returning players do).
- **v2.2.10–2.2.11:** search pass from the 2–29/11 Search Console export (DESIGN-DECISIONS #321–#322). 2.2.11: the home's description and explainer name the career mode and link its landing; season and teams-index titles say "Teams & Rosters"; the teams index links the newest season. 2.2.10: career-landing link on every RLCS database page, guide title for "how to play", `/profile` noindex, `data-nosnippet` on the home's player blocks, sitemap lastmod 01/12.
- **v2.2.9:** explicit annual career player/roster references; protected historical trio assembly and correct swap backfills; annual coach quality; targeted FURIA/Falcons/Gen.G ratings. Worlds regional compensation fades during 2024–25 and ends in 2026. BALANCE_VERSION **60**. Report and reproducible evidence: `docs/balance/2026-12-01-rtw-retune.md`.
- **v2.2.8:** one canonical organization buff across lineups/eras, with sponsor/regional aliases linked. Source: `data-sources/org-buffs.json`.
- **v2.2.7:** cosmetic titles use Industry Demi and wider letter spacing; leaderboard chips have more room.
- The 2.1 career/UI release, French interface/landing and privacy-policy update are in production. The Pro career remains off. Details belong in CHANGELOG, not a staging approval gate here.

## Staging

- **v2.3.0-rc.2, Specialist/Breakout rarities and rosters v2** (on top of rc.1, every build): two special rarities, Breakout (strong yellow, above Rare, Silver) and Specialist (near-white platinum, above Epic, Gold), rates 2.2 % / 1.8 %; 135 new special cards (57 with photos). 43 new lineups (553): 27 region-only 2027 Opens rosters, 16 historical LAN cuts worldwide; 11 logos; RTW anchors R314–R316 (SSG 2025 Worlds trio, takeover pool 103 orgs). DESIGN-DECISIONS #325–#330, BALANCE_VERSION 63. To play: the album (Breakout/Specialist sections), a few drafts at Gold+, a 2027 takeover with a new Opens org. Open for Miguel: the rates (#327) and the provisional Solar/Bibbaba/Reyyn Breakouts; new players have no country yet.
- **v2.3.0-rc.1, Road to Worlds club era** (`FEATURES.clubEra`, staging only): the RLCS 2027 Club Championship replaces the classic format from 2027; the takeover starts 12/10/2026 with the Worlds 2026 recap and the announcement; the founded story ends after 2027. Decisions R268–R311; reports in `docs/club-era/`. To play: a takeover (pick a partner and a non-partner), and a founded save crossing 2026 → 2027. Open for Miguel: R298 (a 0 % goal for the weakest EU org); the rough list in `UI-REPORT.md` §6.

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
- After 2.2.11 deploys (Miguel, in Search Console): resubmit the sitemap; request indexing of `/`, `/fr/mode-carriere-rocket-league`, `/road-to-worlds-guide`, `/rlcs/teams`, `/rlcs/2027` and a few `/rlcs/teams/*`. Import the property into Bing Webmaster Tools. Around 29/12, export the same 28-day report and compare with 2–29/11: guide CTR (2.34 %), landing position (4.06), `/rlcs/*` positions (teams 9.6, players 11.2), "rlcs teams" (8.8).
- Open for Miguel: a 60–90 s Road to Worlds video on YouTube (then embed it on the landing with `VideoObject`), and sending the landing to the creators covering Rocket League career mode.
- Product follow-ups retained from rc.9: locker-room positive effect/Hard dynasty lean; manager-post frequency/effects; inherited org deals/signing-cap presentation; share-frame cosmetic; challenge-reset copy. See the original handoffs and `PENDING-COSMETICS.md` for the detailed proposals.

## Standing contracts

Main moves on Miguel's request; staging has separate history. Never force-push
or run a local production deploy with `.env.local` (it contains Supabase keys).
Player saves stay on rocketdraft.app; staging is a separate origin. Persist
keys/versions are frozen, repairs additive. Hosting is pure static export on
an assets-only Worker. Art/manifests follow the documented build pipeline.
