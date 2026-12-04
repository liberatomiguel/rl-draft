# Club era — the regional pyramid and official-event preparation (v2.3.0-rc.3)

Base: `staging` at v2.3.0-rc.2 (branch `club-era/pyramid`). Earlier club-era work:
`SPEC-ENGINE.md`, `ENGINE-REPORT.md`, `SPEC-UI.md`, decisions R268–R316 in
`docs/ROAD-TO-WORLDS-DECISIONS.md`. This file is the brief for rc.3. Decisions it
takes are numbered R317+ (engine pyramid R317–R334, preparation R335–R349, screens
R350–R359). Grep `origin/staging` and every worktree before taking a number.

## Miguel's words that set the bar (04/12/2026)

On rc.2: "comecei com um time já classificado para o kickoff e as primeiras várias
semanas não acontecia nada além de campeonatos comunitários. o dinheiro vai caindo e não
tem nada interessante para fazer. também, se um time começou em 2027 e tem um elenco mais
fraco, não classificará para os campeonatos oficiais e vai perder o ano inteiro".

Approving this plan: "a ideia com esse modo agora é deixar ele um pouco mais profundo,
como temos menos eventos oficiais, os eventos oficiais precisam ser realmente relevantes,
com preparação. as decisões por partida vão ser melhoradas aqui também para trazer mais
profundidade, para a recompensa psicológica do evento oficial ser melhor."

## 0. Diagnosis (measured on rc.2)

- A partner plays 13 of 32 weeks (EU/NA) or 9 (other regions): London W9, the league
  W15–25 (W15–21 for 8-team leagues), the Finale W32. Everything else is community cups,
  which stop offering above team rating 85 (`CAREER_UNOFFICIAL.t3RatingCeiling`).
- The league table prize is paid when the table completes (`careerFlow.ts`, "A finished
  table pays") and the Club Points leaderboard at season end, while wages go out weekly.
  R313 calibrated the season TOTAL, not the cash flow.
- Outside the league seats, only the League Opens Swiss leftovers reach the Challenger;
  anyone below has nothing until next October. A non-partner season was never measured.

## 1. Hard constraints

- **Flag:** everything stays behind `FEATURES.clubEra`. Classic seasons stay bit-identical
  (`src/store/clubEra.classic.test.ts`), flag-off hash tests untouched.
- **The five real events are untouched:** Kick-Off Opens, London, League Opens, Club
  League, Club Finale keep their formats, weeks, seats and money rules (R268–R313). New
  competitions are the game's own and the UI says so, as the Challenger League does (R270).
- **Saves (R274 rule, decision D7):** a save already inside a club season keeps the rc.2
  template until its next season turn. New optional save field `clubPyramidFrom?: number`
  (first season with the pyramid): set at career creation when the career starts in a club
  season, and at any season turn into a club season when absent. Persist keys/versions and
  `persistContract.test.ts` unchanged; repairs additive. A test loads an rc.2 save in
  2027 W16 and proves the rest of its season plays exactly as rc.2.
- **Engine rules of the repo:** game logic in `src/engine` (pure, seeded RNG), every number
  in `src/config/balance.ts`, every string in `copy.career.en.ts` AND `copy.career.pt.ts`
  (French falls back to English), event ids additive grammar only.
- **AI orgs play the new events** (fields, results, tables) but record no prizes (R286).

## 2. The pyramid (front A — engine)

### 2.1 League spread
8-team regions (SAM, MENA, OCE, APAC, SSA) play their 7 Club League and Challenger rounds
in weeks **15, 17, 18, 20, 22, 23, 25**, so every region's league ends in W25. 12-team
regions keep W15–25. Weeks in `CAREER_CLUB.calendar`, not inline.

### 2.2 Regional Cup (`cup`) — the game's own knockout, every region
- **Field:** 32 clubs in EU and NA, 16 elsewhere. Order of entry: partners → last season's
  league non-partners → last season's Challenger → strongest remaining region orgs by club
  strength → the last `circuitSeats` (EU/NA 8, others 4) go to the Regional Series points
  leaders after stop 2 (not already in). Short fields fill with local sides. In 2027 there
  is no "last season", so: partners, strongest orgs, circuit seats.
- **Draw:** Monday W5 (a news item). Round 1 pairs the top half against the bottom half
  (seeded by the entry order, so partners meet smaller clubs: the upset is the point);
  later rounds are an open draw (seeded RNG), FA-Cup style.
- **Rounds on Wednesday** (`cupDow: 3`): 32-team cup W6 (R32), W10 (R16), W13 (QF), W18
  (SF); 16-team cup W6 (R16), W13 (QF), W18 (SF). **The final is a Saturday showpiece in
  W28** for every region. Bo5; final Bo7.
- A Wednesday tie costs that day's training (it is the trade-off: load, rotation). The
  bench may play (normal sub rules).
- **Money and rep:** a prize per round won (paid at once) and a champion's prize; the
  champion counts as a regional title (honours, rep as a regional win, season review).
- Ids: `{s}:club:cup:{r}:r{n}` (n = round index from 1), final included.

### 2.3 Regional Series (`series`) — the game's own open circuit
- **Stops** are one-day **Sunday** events with a 16-team field and the classic regional
  bracket (reuse the closest existing layout; no qualifier day). Stop weeks:
  **W2, W3, W7, W8, W10, W16, W19, W22, W24, W27** (10 stops), and the **Series Finals in
  W29** (Saturday + Sunday, the points top 8, hybrid8 or the closest existing 8-team
  bracket).
- **Who can enter:** every non-partner region org that has no official event that weekend.
  League and Challenger clubs are NOT eligible from W15 to W25 (their season is the
  table). Partners are **invited** to the stops of W2, W3, W7, W8 and W27 (they enter as
  seeds, earn prize and form, but no points and no seat). The user's team always gets a
  seat when eligible (an open online cup accepts everyone); the rest of the 16 are the
  eligible orgs by points, then strength; locals fill.
- **The user's entry is a choice:** an eligible non-partner is entered by default and may
  withdraw until the Friday before; a partner receives an invitation it accepts or declines
  (default: declined). Rest versus match practice before London is a real decision.
- **Points** per stop placement (`seriesPoints` in balance), a region table.
- **What the points buy:** after stop 2 (W3) the leaders take the Cup's circuit seats;
  at the W12 cut the top 4 are seeded straight into the League Opens Swiss (they skip the
  open gate, R280); the Series Finals champion gets a direct Challenger seat next season
  (R282 order: after the previous Challenger champion).
- **Money and rep:** small prizes per stop, larger for the Finals; rep under a per-split cap
  like `t3RepCapPerSplit` so the circuit cannot inflate reputation.
- Ids: `{s}:club:series:{r}:{n}` (stop n), `{s}:club:seriesfin:{r}`.
- Community cups (R289) keep their rule; a stop counts as the user's event for the week.

### 2.4 Money in the rhythm of the season
- **Match fees (league and Challenger):** `feeShare` 0.35 of each table's prize pool is paid
  per series during the season, a win paying twice a loss (an appearance unit + a win
  unit); the end-of-table prize pays the remaining 0.65. Over a whole table, fees +
  end prizes = today's table prizes exactly (test it).
- **Partner share:** the leaderboard floor (`leaderboardRest`) is advanced in eight equal
  installments every four weeks from W1 (W1, 5, 9, …, 29); the season-end leaderboard
  payment subtracts what was advanced (never negative).
- Prize scales follow `clubMoney` (realToGame × prize index × difficulty). New prize tables
  for the Cup and the Series are the game's own.
- **Calibration (the simulation decides, R313 method)** with
  `src/store/clubEra.income.probe.test.ts`, extended with: (a) the partner profiles of
  R313 — season total within 0.95–1.10× classic 2026; (b) a non-partner Challenger club
  (Opens → Challenger → Cup) and (c) a weak non-partner (Series + Cup only) — measured for
  the first time; target: with its own takeover payroll, (c) does not hit zero cash before
  W25 on Normal without selling; (d) the cash curve: a partner's lowest balance between W1
  and W25 is no lower than its classic-2026 equivalent. Report the table.

### 2.5 Systems that read the season
- Season goals (R298) and mandates (R293): candidates by tier — Cup round reached / Cup
  title, Series stop win / Series top N / Series Finals, Challenger top 4 / playoffs,
  League Opens seat. A weak non-partner must always get reachable goals.
- Sponsor objectives (R297): Cup round, Series result.
- News (`clubCupDraw`, `clubCupUpset` when a non-league side knocks out a partner or a
  league side, `clubCupWon`, `clubSeriesStopWon`, `clubSeriesFinals`), fan-feed names of the
  new events (the feed re-names club events from copy, R311), season summary lines.
- `clubEventPlayable`, `clubFieldRefsFor`, `clubUserEventFor`, R290's substitute rule and
  the soft-lock guards must cover the new kinds. The user can never be booked into two
  events on one day.

## 3. Preparation and deeper match decisions (front B — engine)

Applies to the user's **official series in club seasons**: Club League and Challenger
rounds, Challenger playoffs, Cup ties, London, the Finale, the Opens' main stage. Not Series
stops, the open gate or community cups. New block `CAREER_CLUB_PREP` in balance; new file
`src/engine/career/clubPrep.ts`. Every effect lives inside the MATCHDAY-SPEC §7 caps
(`planCap`, `combinedCap`: this is the "briefing" slot the spec reserved). Rule from the
matchday work: relevant decisions, no miracles.

### 3.1 The week's preparation focus
One choice per week that has a user official series, set Monday–Friday (before the match
day); unset = the coach picks on Monday (quality-weighted, like "leave it to the coach").
- **Study the opponent (`study`):** the full dossier (3.2). In the series, while the
  opponent plays its natural style, a side whose played style beats it gains `studyBonus`
  (0.2) per game. Week's development × 0.9. At multi-opponent events (London, the Finale,
  the Opens main stage) the bonus is × 0.5 and covers the whole field.
- **Sharpen a style (`sharpen`, with a style):** that week's off-style cost for that style
  × 0.4 (`offStyleCostPerFit`), so a counter-style is a real option. Development × 0.95.
- **Rest (`rest`):** the week's training load drops to the lightest setting (existing load
  model, less wear) and the series starts with the momentum meter at +0.5. Development ×
  0.8.
- **Bootcamp (`bootcamp`, LAN events only: London, the Finale):** booked by the Monday of
  the event week; costs `bootcampCost` (scaled like other costs); starters without the
  `lan` trait get half `lanBonus` per game at that LAN; the full dossier on the field;
  a small chemistry gain (one quarter of a split-unit together).
- **The AI prepares too:** an AI side facing the user gets the coach's focus with
  probability = its coach quality (`aiQualityOf`). When the AI studied the user, the
  dossier says so ("they studied you"). Symmetric rules, no free user buff.

### 3.2 Dossier (information has value)
In club seasons the pre-series report has two levels. **Basic** (no study): rating, form
(last 5), table position, star player; the natural style shown as "probable" between two
candidates (one right, seeded per opponent and season); traits only of players the user
has faced in the last two seasons. **Full** (study or bootcamp): the natural style, every
trait, the coach's likely kickoff and likely mark. Classic seasons keep today's report.

### 3.3 Big-game weight (1–3)
Per official series: **1** ordinary league/Challenger round, Cup R32/R16, Opens; **2** a
league/Challenger round whose result can move the user across a zone line (Finale slots,
first place, Challenger playoff slots), Cup QF/SF, Challenger playoffs, London/Finale
Swiss; **3** London/Finale playoffs, the Cup final, a title-deciding round. Trait effects
scale: positive big-game traits (`lan`, `decisive`, `iceCold`, `leader`) and negative ones
(`hotHeaded`, `slowStarter`) × (1 + `weightTraitStep` 0.25 × (w − 1)), still within
`traitCap`. The weight is shown (3.5) so the player knows what kind of match it is.

### 3.4 Team talk (pre-series, official series only; unset = the coach's pick)
- **Calm (`calm`):** negative traits read weight 1, the first loss's meter drop is halved;
  no upside.
- **Demand (`demand`):** +`demandBonus` 0.15 per game when the side is the favourite (gap ≥
  `kickoffEdgeGap`) and the squad's held mood is neutral or better; the same amount
  against it when the side is the underdog or the mood is low.
- **Fire up (`fire`):** the series starts with the meter +1; hot-headed drops doubled.
Read the mood from the locker-room API (`squadMoodOf`).

### 3.5 Stakes ("what is at stake")
A pure function for the user's next official series: money (the win fee or the prize for
advancing), table bounds after a win / a loss (best and worst position given the remaining
fixtures, other results unknown), Club Points (partners), and the stake label (Finale
slot, first place, Challenger playoff slot, Cup round, London seeding). Shown on the HQ
next-match card, the pre-series screen and the result (the table movement).

### 3.6 The coach's read between games
A pure function from the series state that offers up to two suggestions after each game,
each tied to an existing action: switch style (the opponent changed style and now beats
ours), call the timeout (their meter ≥ `timeoutTrigger`), bring the sub in (a starter's
game rating far below a bench player's fit). Advisory only; the player clicks.

## 4. Screens (front C — after A and B merge)

Starts at `DESIGN.md`, opens the best existing club screens first (`docs/club-era/shots`)
and matches them. Calendar chips and day card for the Cup and the Series; a Cup bracket
view; a Series points table with the cut lines (Cup seats, League Opens seeds, Finals); the
preparation card on HQ for the event week (focus, dossier level, stakes, weight); the
pre-series screen gains the dossier levels, the talk and the stakes; the result shows the
table movement and the money; Finances names the match fees and the partner share. 1280 /
375 / 320 screenshots, EN and PT.

## 5. Verification and gate

Targeted tests per front; then on the integrated branch: the full suite, `tsc`, eslint,
`clubEra.classic.test.ts` (and `CLUB_BITEXACT=1` once), the soft-lock probe for founded and
takeover careers with the club flags (commands in `ENGINE-REPORT.md` §2), the income probe,
`i18n.fr.test.ts`. BALANCE_VERSION bumps once at integration. Publish as v2.3.0-rc.3 and
stop at the gate.
