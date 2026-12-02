# Club era — stage B spec (screens and the systems left from stage A)

Read first: `AGENTS.md`, `DESIGN.md` (mandatory for any screen), `docs/club-era/PROPOSTA.md`
§1–§5, `docs/club-era/ENGINE-REPORT.md` (what stage A built and §4 "Left for stage B"),
decisions R268–R276 (`docs/ROAD-TO-WORLDS-DECISIONS.md`). All behind `FEATURES.clubEra`;
flag off must stay bit-identical to main.

## Miguel's words that set the bar

- On the format: "precisa ser uma grande notícia bombástica, pois é a maior mudança de
  formato da RLCS."
- On idle teams (R270): "não deixar ninguém sem nada pra fazer por um ano, a graça é
  participar dos campeonatos oficiais."
- On earlier UI passes (27/11): screens stripped to "só texto puro, sem nenhum visual,
  nenhuma hierarquia, não é isso que é para acontecer." He wants the same information
  density, organised and drawn well: lead figures, cards for teams and people, grids for
  things you choose among, bars, marks, colour for state. Keep the existing structure of a
  screen and make the club version beautiful; do not rebuild screens.
- His references: EA FC / Football Manager and the RLCS broadcast. Dark only.

## B1 — correctness the engine left (do first)

From ENGINE-REPORT §4 "Left for stage B":
1. Window/split helpers outside the store read the classic calendar (market, transferList,
   emergencySale, lockerRoom, established, endless, endlessFlow, careerUi and screens): make
   them take the season's model. Add a test that, in a club season, every helper agrees with
   `processDayArrival` on which weeks are windows.
2. `dateOfDay` callers pass the save's model (R288): an old save finishing 2027 classic must
   show classic dates.
3. Sponsor objectives (`sponsorDeals.ts`): club-era goals that can be met in every part of a
   club season (e.g. Opens result, London placement, league position by a week, Finale).
4. Board ultimatum missions, the season-goal menu and its chances (`seasonGoals.ts`
   module-level `SCHEDULE`): club-era menus on the club calendar's real counts.
5. Achievements: `regionalDynasty` gets a club reading (e.g. win the league unbeaten or win
   London + league + Finale; pick one, record it); audit the career achievements for the
   club era so none fires wrongly or becomes unreachable.
6. `careerTraining.periodHasBigEvent` sees London and the Finale; `inserts.ts`, fan feed,
   media days, beats and the Rocket Street desk triggers work in club weeks (audit, fix
   what breaks or reads oddly).
7. Club event names come from copy (EN + PT) by `def.club`, never English strings in PT.
8. Analytics: club events get their own funnel names (no regional/qualifier mislabels).

## B2 — screens

| Moment | What the player sees |
|---|---|
| **Day 1 (takeover) / W1 day 1 (founded 2027)** | The Worlds 2026 recap as a proper result card in News/HQ: champion with crest, final score, semifinals (real data for a takeover; the save's own Worlds for a founded club) |
| **Day 3: "Última hora"** | A full-screen broadcast interstitial, the one ENERGY 3 moment of the season: lower-third paper slab, the headline, the five stages as a horizontal timeline (Opens → London → League Opens → Club League → Finale) with dates, the $2.5M figure, and the closing line that says where the user's org enters (partner and seed / Kick-Off Open / League Open in January). Dismiss once; it stays in News as the headline. Portal on `<body>`, respects reduced motion |
| **W3: invites** | Inbox/HQ card: partner → "invited to London, seed N, direct league seat"; not a partner → the next official event and its date |
| **Standings (club season)** | Tabs: Club League (each region; cut line for the Finale seats, the extra seat drawn when the region won London), Challenger League (promotion line), Club Points (partners leaderboard with payout per place), Finale race. The user's row highlighted by the existing state rule (coloured hairline) |
| **HQ** | The race widget reads the league table in a club season (position, gap to the Finale line, rounds left), not the empty Season Points |
| **Calendar** | Club weeks named from copy, real dates from the save's model; London and the Finale stand out like Majors/Worlds do today |
| **Event screens** | London's 24-team double elimination and the league matchday read well (stage A added slots; check them visually at 1280/375/320) |
| **Season review** | League rank, London, Challenger, Finale, Club Points; the story-end ceremony for a founded club after 2027 (fix copy that still says 2026: `finalWhistleBody`) |
| **Takeover pick** | Each org shows its 2027 status: club partner (London seed) or not (which Open it must play) |

Match the game's best screens first (open them in the browser and copy their material).
Every new string in `copy.career.en.ts` and `copy.career.pt.ts`; PT reads native, never
translated (an org or event name after a bare preposition reads wrong). French falls back.

## B3 — verification

- Unit/flow tests for B1. Full suite green (`--testTimeout=30000 --hookTimeout=60000` if
  only timeouts fail); soft-lock probe with the flag on (run alone).
- Browser: dev server from this worktree (recipe: `npm ci` in the worktree — about 1 min —
  then `npm run dev -- --port 3230` in the background with `NEXT_PUBLIC_CLUB_ERA=1` and the
  other career flags from `.env.development` / the v2.2 list in STATUS). Play a takeover from
  12/10/2026 through London into the league, and a founded save crossing 2026 → 2027 (use
  the existing preview/dev tools to jump). Screenshots at 1280, 375 and 320 of every screen
  above, saved under `docs/club-era/shots/`. Stop the dev server when done and confirm
  nothing listens on the port.
- Do not `npm run build`, do not deploy, do not push.

## Report

`docs/club-era/UI-REPORT.md`: what was done per item, the screenshots list, test/probe
results with commands, decisions taken (propose R296+), and what is still rough.
