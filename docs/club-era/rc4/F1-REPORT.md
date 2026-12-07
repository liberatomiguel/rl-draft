# rc.4 front F1: event flows, the HQ event day and brackets

Branch `club-era/rc4-f1-flows` (base `644e86bd`). Spec: `docs/club-era/RC4-SPEC.md` §F1.

## What Miguel will see

- **Kick-Off (London) fixed.** A side knocked out on Saturday is out. Saturday evening reads
  "Club Kick-Off London: Sunday without you" and "Out on Saturday (0-2). The last eight play on.",
  with three ways on: watch Sunday, go straight to the results, or skip it. The HQ no longer sends
  that side into Sunday with a briefing and a seed, so it is never "eliminated again".
- **No more "Start Sunday" before a Cup tie or a league round.** A one-day club event (a league or
  Challenger round, a Cup tie on Wednesday, the Cup final on Saturday, a Series stop, an Open's
  finals) has no evening stop and no coach's Sunday briefing, so "Study the Swiss field" no longer
  shows up there. It is prepared with the week's focus and the team talk, as rc.3 designed.
- **A single series reads as a match.** On a league round or a Cup tie, the HQ card shows the two
  crests face to face, with table place and record in the league and the rating in the Cup. It also
  shows the stage in plain words ("League round 7", "Cup · Quarterfinal"), the date from the
  calendar, what is at stake, and the button "Go to the match".
- **A day of several series reads as a path.** For London, the Finale, an Open, a Series stop or a
  cup, the card shows the record so far, the stage ("Swiss · Round 3", "UB Round 2", "Lower
  bracket") and the next opponent once the pairing exists.
- **Results say what happened.** A league or Challenger round no longer says "Through to the next
  round" when won or "Out of the event" when lost: it is a result on the table. A Cup tie says
  "Through to the Quarterfinal", "Out of the Cup" or "Regional Cup champions". On London's Sunday
  the card names the side (upper or lower bracket) and the bracket record, never a Swiss one.
- **The coach's Sunday briefing names only the rounds that day has.** London's Sunday has no
  quarterfinal, so its card no longer offers "Quarterfinals +0.4". The values are unchanged.
- **The Kick-Off / League Open Swiss group points to the Open's finals.** Its format line reads
  "the 8 that reach 3 wins go to the NA Kick-Off Open finals, Sat, Nov 14" instead of "qualify for
  Sunday's Regional". The verdict reads "Through to the finals" / "Through to the NA Kick-Off Open
  finals, Sat, Nov 14" (or "The NA Kick-Off Open finals go on without you, Sat, Nov 14"), not "Qualified for
  Sunday". The result mail reads "NA Kick-Off Open · Swiss 2: through to the finals", without
  "Season Points are played for on Sunday". The lobby no longer lists an "Already through to
  Sunday" eight.
- **The DUDS, 50/50 and Rocket Street marks are back** on the HQ event card, on the calendar (the
  day, the next stop, the invite), in the season's results and on the news stories of those cups.
  The lobby and the event result already had them.
- **The Regional Cup shows its whole bracket.** Every round from the first to the final sits side
  by side. The user's ties have the orange hairline, winners get a dot, upsets get a tag, and the
  champion's slot closes the bracket. A round not drawn yet shows empty ties. The round-by-round
  detail stays below in tabs.

## Flow map

Read from the before/after probe (`clubEra.flowMap.rc4.probe.test.ts`, `RC4_FLOWMAP=1`): the same
three seasons played day by day on the base commit and on this branch. **euPartner** is a 2027
takeover of Karmine Corp (EU partner, seed 9100), **naOpen** a takeover of the last NA org (Gentlemen,
no seat, so it plays the Opens and the Series, seed 9200), **classic2026** is Karmine Corp's 2026
season. The four seasons of `clubEra.flows.rc4.test.ts` (EU win and loss paths, NA Open win and loss
paths) fill what the probe did not reach (London lost on Saturday, the Series Finals). "Direct side"
below means a side the classic seeding counts as direct (`userIsDirect`): Karmine Corp was one, the
weak NA org was not, so it never saw the stop.

| Event (2027 unless said) | When | Before (`644e86bd`) | After (this branch) |
|---|---|---|---|
| Regional Series stop | Sun, W2–W27 | Path card, no record | Path card: "Swiss · Round 1", then record and next opponent once paired. No evening stop (none before either) |
| Kick-Off Open · Swiss group | Sat W4 | Format line "qualify for Sunday's Regional"; verdict "Qualified for Sunday"; lobby lists "Already through to Sunday"; mail "qualified for Sunday ... Season Points are played for on Sunday" | Format line "the 8 that reach 3 wins go to the NA Kick-Off Open finals, Sat, Nov 14"; verdict "Through to the NA Kick-Off Open finals, Sat, Nov 14" or "... go on without you"; no direct list; mail "NA Kick-Off Open · Swiss 2: through to the finals"; card stake "A London seat" |
| Kick-Off Open finals (GSL + hybrid bracket, one day) | Sat W5 | Direct side: a "Start Sunday" stop the evening before | No stop. Path card: record, bracket stage, next opponent |
| League Open (Swiss group, finals) | Sat W13, W14 | As the Kick-Off Open | As the Kick-Off Open; stake "A league seat" |
| Club Kick-Off London (24-team double elimination) | Sat W9 + Sun | Out on Saturday (flows test, EU loss path): still "playing", seed badge, coach's briefing, "Start Sunday", then out again on Sunday. Through (probe): badge "Seed #8 · Swiss" with no record, effects naming quarterfinals | Out: "Club Kick-Off London: Sunday without you", "Out on Saturday (0-2). The last eight play on.", watch / results / skip. Through: "Seed #8 · Lower bracket · 3-1", effects for semifinals, later rounds and grand final only |
| Regional Cup tie | Wed W6, W10, W13, W18 | Direct side, Tuesday evening: "Start Sunday" for Wednesday, badge "Through Saturday's qualifier", briefing with "Study the Swiss field" (probe: the QF and SF ties; R32 and R16 had none). Result "Through to the next round" / "Out of the event", card "Won" / "Lost" | No stop. Matchup card "Cup · Quarterfinal", both ratings, "At stake: A place in the Semifinal", "Go to the match". Result "Through to the Semifinal" / "Out of the Cup" |
| Regional Cup final | Sat W28 | Friday evening stop "for Sat" | No stop. Matchup "Cup · Final", "At stake: The Regional Cup"; result "Regional Cup champions" |
| Club League round | Sat W15–W25 | Direct side, Friday evening: "Start Sunday" for Saturday with the Swiss briefing (probe: 10 of 11 rounds). Result "Through to the next round" / "Out of the event" | No stop. Matchup card "League round 4", "#1 · 3-0" against the opponent's place and record, stakes from the week ("League points", "A Finale slot", "First place", "The league title"), "Go to the match". Result: the table, no through / out line |
| Challenger League round | Sat W15–W25 | As the league (a direct side only) | Matchup card "Challenger round 3"; stakes "League points" / "A playoff slot" |
| Challenger playoffs, Series Finals | W26, W29 | One-day brackets: the evening stop for a direct side | No stop; path card. Series Finals played in the flows test (NA win path); the Challenger playoffs were reached by no run |
| Club Finale (Swiss + hybrid bracket, two days) | Sat W32 + Sun | Out in the Swiss: "Championship Sunday without you", one button "Watch Sunday" | "Club Finale: Sunday without you", "Out in the Swiss (2-3). The last eight play on.", three buttons. Through: side, record, effects for the rounds ahead, button named from the calendar |
| DUDS, 50/50, Rocket Street cups | Sat | No partner mark on the HQ card, calendar, season results or news | Marks back (probe: `card=path/fiftyfifty`, `card=path/duds`) |
| Other community cups, endless cups | Sat | Path card | Unchanged (endless seasons not run) |
| Classic 2026 (season 5) | | 9 Saturday-qualifier → Sunday-regional stops, 4 championship Sundays | The same 13 stops on the same days with the same results; buttons named from the calendar; championship badge "Seed #1 · Upper bracket · 3-0" (event formats) |

Results did not move in the probe: the 79 events of the three seasons (224 user series) have the
same opponents and the same winners before and after.

## Root causes (file:line at the base commit `644e86bd`)

1. **Out of London on Saturday, still "playing" on Sunday** (Miguel's Kick-Off report).
   `src/store/careerSunday.ts:77` decided `playing` with `playoffs.seeds.includes("user")`. London's
   24-team double elimination, like the 16-team one, puts every side in the bracket from round one,
   so a side knocked out on Saturday is still a seed. The HQ treated it as playing Sunday: it
   offered the coach's briefing, a seed badge and "Start Sunday". Sunday then went on without the
   side, and the result said it was out a second time. The event screen's own rule
   (`isSundaySpectator`, built on `sundayEntrantsOf`) was right. The HQ used a different one.
2. **"Start Sunday" the day before a Wednesday Cup tie, a Saturday league round or an Open's
   finals, with "Study the Swiss field"** (Miguel's Regional Cup report and the coach's Swiss
   options). `src/store/careerSunday.ts:85` and `:88` read any pending event of tier `regional` as
   the classic weekend, with the qualifier on Saturday and the regional on Sunday. The club era
   reuses tier `regional` for all of its one-day events. So the eve of each one became an evening
   stop with "Through Saturday's qualifier", the coach's three briefings (one of them a Swiss
   study for an event with no Swiss) and a "Start Sunday" button, even when the next day was a
   Wednesday. `careerDecisions` then made it the day's decision. The stop also needed a coach and a
   side the classic seeding counts as direct (`userIsDirect`, `careerSunday.ts:88`), so it hit the
   strong orgs: in the probe, Karmine Corp stopped on the eve of 13 of its 16 one-day club events
   (10 of the 11 league rounds, the Cup quarterfinal, semifinal and final), and the weak NA org never
   did. Each of those stops also gave the day a briefing edge (Continuity +0.1 by default, Recover
   +0.4 in a bracket round), which is why the rc.2 golden moves (see Tests).
3. **A league round won said "Through to the next round", one lost "Out of the event".**
   `src/components/career/event/eventPlayback.ts:238–246`: a club day is a one-round `round` bracket.
   A win that is not a final was "advancing", and `lossEliminates("round", …)` is true for every
   round. Separately, `src/components/career/screens/EventScreen.tsx:1405` gave every one-series day
   the result title "Won" or "Lost", so a Cup tie never said where it led.
4. **The Open's Swiss group spoke of "Sunday".** A Kick-Off or League Open group is tier
   `qualifier`, so it got the classic Saturday qualifier's words, whose target is the Sunday
   regional. The group has no such regional: it feeds the Open's own finals a week later.
   `regionalForQualifier` returns null for a club event, so the name fell back to "Regional".
   This hit the format line (`src/components/career/event/WeekendPlan.tsx:75–81`), the verdict
   (`SwissVerdict.tsx:44, :53`: "Qualified for Sunday", "Through to Sunday's Regional"), the
   result card and its seed list (`EventScreen.tsx:1462, :1591`), the lobby's "Already through to
   Sunday" list (`EventScreen.tsx:515`, the classic direct eight) and the result mail
   (`src/components/career/news/newsText.ts:29`: "qualified for Sunday ... Season Points are
   played for on Sunday").
5. **The evening card spoke Swiss and Sunday everywhere.** `src/components/career/hub/SundayCard.tsx`:
   `:130` took the record from the Swiss table, which London does not have, so the record read
   empty. `:147` said "Out in the Swiss" for a bracket exit. `:177` listed quarterfinal effects for
   a Sunday that has none. `:189` printed "Seed #n · Swiss …". `:273` hard-coded "Start Sunday".
6. **Partner marks missing.** rc.10 (`f065c533`) rebuilt the HQ event card header and dropped
   `EventBrand`. The calendar, the season's results and the news stories of those cups never
   used it.
7. **The Cup bracket showed one round at a time** (`src/components/career/standings/PyramidStandings.tsx`,
   rc.3's round tabs). This was a missing view, not a bug.

## Changes

- `src/store/careerSunday.ts`: `sundayAheadOf` returns null for a pending club event (R361). New
  `playsDayTwo(t)`: a layout bracket asks its day-two entrants (`sundayEntrantsOf`), and a classic
  bracket asks its seeds (R362).
- `src/engine/career/sunday.ts`: the briefing's round → effect rule is now `championshipBucketOf`,
  shared with the card. `championshipBucketsAhead(format, playedRounds)` lists the effects the day
  ahead can reach (R364). `briefingEdgeFor` gives the same numbers as before.
- `src/components/career/hub/eventDayView.ts` (new, pure): `eventDayViewOf` returns the HQ card's day,
  either single (matchup) or path, plus the mark, stage, weekday, stakes, opponent, record, out
  state and button. Helpers: `isSingleSeriesDay`, `userEventRecordOf`, `userNextPairOf`, `userOutOf`,
  `userBracketStageOf` (R365, R367). The stake is the week's (`clubPrepWeekOf`), in the prep card's
  words, except a Cup tie's: the badge already names its round, so the stake says where a win
  leads ("A place in the Semifinal", "The Regional Cup").
- `src/components/career/hub/NowCards.tsx` (`NowEvent`): partner mark, stage badge plus tier chip,
  the matchup layout for a single series, record / out / next opponent on the path, stakes, and
  the button from the day view.
- `src/components/career/hub/SundayCard.tsx`: the out card names the event and the calendar day,
  shows the bracket, Swiss or groups record, and offers watch / results / skip. The playing card
  shows the side and record for a layout bracket, the bracket's subline, effects limited to the
  rounds ahead, and the button named for the calendar day.
- `src/components/career/event/eventPlayback.ts` + `EventScreen.tsx`: `userSeriesStatus` takes
  `clubDay`: league → no status, Cup → through / out, Cup final → champions. The result card of a
  Cup tie uses `PR.through(round)` / `PR.cupOut` / `PR.cupWon` (R363).
- The Open's Swiss group (R366): `openFinalsOf(C, def)` in `eventDayView.ts` gives the finals'
  name and calendar date. It is used by `WeekendPlan.tsx` (`formatLineOf`), `SwissVerdict.tsx`
  (new optional `openFinals` prop), `EventScreen.tsx` (verdict, result line, seed-list title;
  the "Already through to Sunday" panel only for a non-club qualifier) and `newsText.ts` (keys
  `rc4OpenThrough` / `rc4OpenOut`, looked up in `rc4Flows.news` after the news group).
- `src/components/career/event/EventBrand.tsx` (`xs` size), `CalendarScreen.tsx`, `SeasonScreen.tsx`,
  `news/NewsFeed.tsx` (a cup story's lead mark, only when the art exists): partner marks (R368).
- `src/components/career/standings/PyramidStandings.tsx`: `CupBoard` and `BoardSide`, the whole
  bracket above the round tabs (R369). Rounds are 160 px columns at every width and the champion's
  slot is 144 px, so the five rounds of a 32-club Cup and the champion fit the 1280 column without
  a scrollbar, and the champion's name is not cut.
- `src/components/career/CareerTopBar.tsx`: the top bar's evening button ("Start Sunday") names the
  day of `sundayAheadOf(save).sundayDay` from the calendar, the same words as the HQ card (#335).
  With no day ahead it keeps `C.sunday.start`.
- `src/content/copy.career.en.ts` / `.pt.ts`: new group `rc4Flows`, plus the weekday tables
  `RC4_DAYS_EN`, `RC4_DIA_PT`, `RC4_AO_DIA_PT` and `RC4_NO_DIA_PT`. No French: `rc4Flows` joins the
  French tier T3 (`src/content/fr/tiers.ts`), so it reads in English until a French batch.
- Tests: `src/store/clubEra.flows.rc4.test.ts` (new) and `src/store/clubEra.flowMap.rc4.probe.test.ts`
  (opt-in probe, `RC4_FLOWMAP=1`).
- No balance number changed, no save field was added and `BALANCE_VERSION` is untouched.

## Decisions (Road to Worlds, for `ROAD-TO-WORLDS-DECISIONS.md`)

## R361–R370 — Os eventos do clube, dia a dia (07/12/2026, rc.4, frente F1)

Relato do Miguel ao jogar o rc.3: "você clica para jogar o sábado do kickoff, aparece que você
perdeu e foi eliminado, e mesmo assim você joga o domingo e é eliminado de novo [...] na preleção
do coach aparecem opções de você focar no swiss, mas nem tem swiss nesse formato mais" e, sobre a
Copa Regional, "é só um jogo no dia. o CTA diz jogar o domingo, mas nem em um domingo é. O bracket
deveria mostrar o bracket inteiro". Brief: `docs/club-era/RC4-SPEC.md` §F1; relatório:
`docs/club-era/rc4/F1-REPORT.md`.

- **R361, a parada da véspera é só do evento de dois dias:** o "Começar domingo" na noite anterior,
  com o selo "Passou no qualificatório de sábado" e a preleção do coach, existe para o fim de
  semana clássico (qualificatório no sábado, regional no domingo) e para os eventos de dois dias
  (London e a Club Finale), na noite antes do segundo dia. Evento de clube de um dia não tem parada
  na véspera: rodada da liga e da Challenger, jogo da Copa na quarta, final da Copa no sábado,
  etapa da Series, finais dos Opens. A preparação desses eventos é o foco da semana e a preleção da
  partida (R351). Todo botão e todo texto com dia da semana leem o dia no calendário.
- **R362, joga o segundo dia quem está vivo na chave:** quem segue no domingo sai da lista de quem
  entra no segundo dia (em London, os vencedores das quartas da chave superior e da rodada 3 da
  chave inferior), não da lista de seeds. A chave dupla de 24 e a de 16 põem todos os times na
  chave desde a primeira rodada. Quem caiu no sábado vê "Domingo sem você", com três caminhos:
  assistir, ir direto aos resultados ou pular e seguir no QG. Esse time não recebe preleção nem
  seed.
- **R363, o resultado diz o que aconteceu, com as palavras do evento:** rodada da liga ou da
  Challenger é resultado de tabela, sem "classificado" e sem "fora do evento". Jogo da Copa leva à
  próxima fase ("Classificado para as quartas"), elimina ("Fora da Copa") ou dá o título ("Campeões
  da Copa Regional"). Cair para a chave inferior nunca se chama eliminação. Em London o card fala
  do lado da chave e da campanha na chave, nunca de Swiss.
- **R364, a preleção do domingo só cita as rodadas que o dia tem:** o domingo de London começa na
  rodada 4 da chave inferior e nas semis da superior, então o card não oferece quartas de final. Os
  valores (`CAREER_SUNDAY.championshipBriefing`) não mudam.
- **R365, série única é confronto:** no card do QG, uma rodada da liga ou um jogo da Copa mostra os
  dois escudos frente a frente (o usuário à esquerda), com posição e campanha na tabela (liga) ou o
  rating (Copa). Também mostra a fase em palavras simples ("Liga · rodada 7", "Copa · Quartas de
  final"), a data do calendário, o que está em jogo e o botão "Ir para a partida".
- **R366, o Swiss do Open aponta para as finais do próprio Open:** a linha do grupo diz quantos
  passam, com quantas vitórias, para quais finais e em que data. O veredito diz "Classificado
  para as finais" e o e-mail do resultado diz "classificado para as finais". Nada disso fala em
  "domingo" ou em "Regional de domingo", que são do qualificatório clássico. O lobby do grupo não
  lista os "já classificados para domingo".
- **R367, dia de várias séries é o caminho do usuário:** London, a Finale, um Open, uma etapa da
  Series e uma copa mostram a campanha até ali, onde o time está ("Swiss · rodada 3", "UB Round 2",
  "Chave inferior") e o próximo adversário quando o confronto existir. Quem já caiu vê "Fora".
- **R368, as marcas dos parceiros voltam:** DUDS, 50/50 e Rocket Street aparecem no card do QG, no
  calendário (o dia, a próxima etapa, o convite), nos resultados da temporada e nas notícias
  dessas copas. O rc.10 tirou a marca do card junto com o cabeçalho antigo.
- **R369, a Copa Regional mostra a chave inteira:** da primeira fase à final, lado a lado, com a
  vaga do campeão no fim. Os jogos do usuário têm a linha laranja, os vencedores um ponto e as
  zebras uma etiqueta. O detalhe de cada fase continua nas abas, embaixo.
- **R370, a Copa segue com sorteio aberto:** cada fase é sorteada na segunda depois da anterior
  (como a FA Cup). Por isso a chave da Copa não mostra "vencedor de A x B" e uma fase ainda não
  sorteada aparece com os jogos vazios. As chaves fixas (London, Finale, finais dos Opens, classic)
  já mostram o caminho inteiro.

## Design decisions (for `DESIGN-DECISIONS.md`)

- **#331 The HQ event card has two shapes: a matchup for one series, a path for several.** A
  league or Challenger round or a Cup tie is one series, so the card puts the two crests face to
  face. The user is on the left, each side's name is in display type, and the line under it reads
  the tie: table place and record, or the rating. A thin rule separates the date and the stakes
  below. A day of several series keeps rc.3's single row (crest, date, record) and adds the next
  opponent once paired. The stage is a badge next to the tier chip, in plain words. A lead figure,
  not a text line ("clean is not bare").
- **#332 Partner marks at three sizes.** `EventBrand` gains `xs` (20 px) for the season results'
  icon slot. The calendar uses `sm` where the tier icon was. The HQ card uses `sm` beside the
  title. Events without a partner keep the tier icon.
- **#333 The Regional Cup bracket is drawn whole, compact and sideways.** Each round is a 160 px
  column of ties, two 28 px rows per tie (mark, name, winner's dot), with the champion's 144 px slot
  at the end, so a 32-club Cup fits the desktop column. The user's ties have the orange hairline, undrawn ties a dashed border, upsets a
  small orange tag. It scrolls sideways on a phone (`overflow-x-auto`) rather than shrinking the
  type. The round tabs with full rows stay below for detail.
- **#334 The spectator's evening card has three buttons.** "Watch Sunday" (secondary), "Straight
  to the results" and "Skip it" (ghost), then a faint hint line. Each one ends the evening stop.
  Skip keeps the user in HQ with auto-advance, which is the same path as before.
- **#335 Weekday words come from the calendar.** Buttons and lines that name a day ("Start
  Sunday", "Continue to Sunday", "Out on Saturday") read the weekday of the actual day
  (`dateOfDay(...).dow`) through a weekday table in each language. They are never typed into the
  copy.

## Tests and probes

All runs went through the heavy lock on 07/12: the chain and the golden measurement from 14:22 to
14:35, the reruns after the last fixes at 14:36, and the last run at 16:02 (queued at 14:55).

- **`src/store/clubEra.flows.rc4.test.ts` (new): 8 of 8 pass** (about 47 s). Four 2027 seasons played
  the way the HQ plays them, with a ±40 rating tilt so each path happens: Karmine Corp winning and
  losing (seed 9100), the last NA org winning and losing through the Opens (seed 9200). It checks:
  no series after the user is out of an event; an evening stop only before a two-day event's
  Sunday, never before a league round or a Cup tie; London lost on Saturday is a seed but does not
  play day two, and the evening card is the spectator's; London's Sunday never offers a
  quarterfinal; every one-series day reads "League round n" / "Challenger round n" / "Cup · round"
  with "Go to the match"; a league round has no through / out status, a Cup tie has through, out or
  champions, an upper-bracket loss is never "out"; no format line or stage of a club event names
  Sunday's regional or a Swiss it lacks; the NA Open group's line, `openFinalsOf` and its result
  mail. With `RC4_F1_DUMP=<dir>` it writes the saves used for the screenshots.
- **`src/store/clubEra.pyramid.flow.test.ts`: 5 of 5 pass after one golden update.** The rc.2 golden
  moved from `2b9ace70` to `651bc055`. Cause: R361. Base gave the league rounds of that save
  (SAM, FURIA, from W16) an evening stop, and the arc bot answered it with its Continuity briefing,
  so each round was played with +0.1 rating. That edge is gone. Before/after of the fingerprint
  (the same test writing its JSON on the base and on this branch): 2 of the season's 90 results
  differ. In league round 6 the user still wins, but two other rows of that round differ. The user
  stays 7-0 in the league, with games 21-5 → 21-7 and goals 81-36 → 87-41. Two players' overall
  moves by +0.01 (Zach 94.29 → 94.30, Reysbull 92.55 → 92.56). The Club Finale then goes the other
  way for the user, top 6 → top 4, with a different champion. Prize money is +6,300, reputation
  87 → 97, and the end balance is 56,000 lower. The rc.2 template itself (no Cup, no Series, the
  8-team league to W21) is asserted as before and still holds. The constant carries a comment.
- **Before/after flow map** (`clubEra.flowMap.rc4.probe.test.ts`, three seasons, base vs branch):
  evening stops 15 → 2 for the EU partner (the 13 on one-day club events are gone, London and the
  Finale stay), 0 → 0 for the NA non-partner, 13 → 13 for classic 2026. All 79 event traces (224
  user series) are identical, so in these seasons the lost +0.1 flipped no series.
- **Targeted suites, 15 files:** `careerSunday`, `careerDecisions`, `clubPrepFlow`,
  `persistContract`, `newsView`, `rocketStreet`, `clubPyramidView`, `careerUi.weekend`,
  `weekendView`, `CareerMatchCenter`, `hqPolish`, `launchPolish`, `orgCopy`, `i18n.fr`,
  `balanceVersion`: 142 passed. `persistContract` hit vitest's 10 s hook timeout while 15 files
  loaded at once; alone it passes 46 of 46.
- **After the Cup stake wording and the late-season dumps (14:36):** the flows test, `i18n.fr` and
  `hqPolish` together, 33 of 33.
- **After the top bar's day label and the Cup board widths:** `tsc`, eslint on every touched
  file, and `careerSunday`, `careerUi.weekend`, `clubPyramidView`, `hqPolish`, `newsView`,
  `i18n.fr`: tsc clean, eslint no errors (the same four warnings as below), 6 files and 60 of 60
  tests passed.
- **`tsc --noEmit`: clean. eslint on the touched files: no errors.** Four warnings remain, all at
  the base commit and outside F1's lines: `clubLeagueSeat` / `clubChallengerSeat` declare an unused
  `p` (`copy.career.en.ts:2280/2282`, `copy.career.pt.ts:2256/2258`).
- Not run: the full suite and the soft-lock probe (the integrator's), the build.

## Screens

`docs/club-era/rc4/shots/F1-*.jpg`, from the worktree's dev server with the saves that
`clubEra.flows.rc4.test.ts` writes (`RC4_F1_DUMP`), English UI. The 1280 shots are the browser
pane's 800 × 567 frame of a 1280 × 900 viewport; the 375 shots are 2× (750 × 1624).

| Shot | Save | What it shows |
|---|---|---|
| `F1-1280-hq-league`, `F1-375-hq-league` | EU win, league round 4 | Matchup card: Karmine Corp "#1 · 3-0" vs All Gamers Global "#8 · 1-2", "Sat, Feb 13", "At stake: League points", "Go to the match" |
| `F1-1280-hq-cup` | EU win, Cup quarterfinal (Wed, Jan 6) | Matchup card "Cup · Quarterfinal", Karmine Corp "Rating 94" vs Pirate Token "Rating 85", "At stake: A place in the Semifinal", "Go to the match" |
| `F1-1280-london-out`, `F1-375-london-out` | EU loss, London Saturday lost | "Club Kick-Off London: Sunday without you", "Out on Saturday (0-2)", the last eight, Watch Sunday / Straight to the results / Skip it |
| `F1-1280-london-sunday` | EU win, London Saturday won | The playing card: side, bracket record, effects for the rounds ahead only, the button named from the calendar |
| `F1-1280-hq-duds` | NA Open win, an unofficial cup | The DUDS mark on the HQ card |
| `F1-1280-calendar` | NA Open win | Partner marks on the calendar day, the next stop and the invite |
| `F1-1280-kopen` | NA Open win, Kick-Off Open Swiss 2 | "16-team Swiss · the 8 that reach 3 wins go to the NA Kick-Off Open finals, Sat, Nov 14", stake "A London seat" |
| `F1-1280-cup-top`, `F1-1280-cup-bracket`, `F1-375-cup-bracket` | EU win, at the Finale | Standings → Cup: the round path (R32 to Final, all won), then the whole bracket, user's ties in orange, winners' dots, the champion's slot |
| `F1-1280-season-results` | EU win, at the Finale | Season review podiums with the 50/50 and DUDS marks |

Seen while shooting, outside F1's files (not changed):

- At 375 the top bar truncates the season and the date ("RLCS …", "Sat, …") when the button
  carries a long event name ("EU Club League · Round 4"). The button label for an event day is
  unchanged by F1.
- The Kick-Off Open's Swiss group card shows "$0 Prize pool" as its lead figure: the group pays
  nothing, the finals do. It is rc.3's path row; hiding a zero prize would be a one-line change in
  `NowCards.tsx` if Miguel wants it.
- The top bar's phase line read "London · Week 13" on a Wednesday Cup tie in week 13: the "London"
  phase lasts until the League Opens start that Saturday.
- `src/data/orgs.json` has an NA org whose id and name are both "1" (and a MENA "1v1"). It shows
  as "1" in fields and brackets. A data question, not a flow one.

## Not done / not verified

- **A club founded in 2027** (not a takeover) was not played. The probe can continue a stored save
  (`RC4_FLOWMAP_START=<file>`), but no founded save was run. The events it plays have the same
  kinds, and they go through the same code paths.
- **Fixed weekday words that stay typed into the copy.** Two-day events still say "Championship
  Sunday" / "Continue to Sunday" (`C.event`). That is right today, because
  `CAREER_CALENDAR.playoffsDayOfWeek` is 7. The club prep scope lines name Wednesday (Cup),
  Saturday (league) and Sunday (Series); they match `CAREER_CLUB` today. If either config
  changes, these words will be wrong.
- **London's match center** (`CareerMatchCenter`, F2's screen) no longer says "Out of the event"
  after an upper-bracket loss. It also says nothing at that point: a "Down to the lower bracket"
  line would belong to F2's work on that screen.
- **The Regional Cup keeps its open draw** (R370). A future round is empty until its Monday draw,
  so the Cup can never show "winner of A vs B". London, the Finale, the Opens' finals, the Series
  Finals and the classic events already draw their whole brackets (`CareerBracket` /
  `LAYOUT_ROWS`). F1 did not change them, and it checked them only in code.
- **News marks** need the partner art in the asset manifest: a story whose cup has no art keeps
  its crests.

## Questions for Miguel

1. **Regional Cup draw:** keep the open draw (each round drawn the Monday after the last, like the
   FA Cup), or draw the whole bracket at the start so the HQ can say "winner of A vs B" from the
   first round?
2. **One-day club events have no evening briefing now.** Their preparation is the week's focus
   and the team talk. Before, the coach's evening briefing (by default "Continuity", +0.1 rating)
   applied to every one of them. Is that loss fine, or do you want a matchday choice back?
3. **Out of London on Saturday:** watch, results or skip, with nothing chosen for you. Should the
   HQ remember the choice for the next two-day event?
