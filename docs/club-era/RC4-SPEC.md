# Club era rc.4 — game flows, one decision system, transfers that take days, numbers that make sense (v2.3.0-rc.4)

Base: `club-era/rc4` = staging **v2.3.0-rc.3** (`40d59842`) + this file. Target: staging **v2.3.0-rc.4**.
Every front reads this whole file, then `AGENTS.md`, `DESIGN.md` (screen work), `docs/STATUS.md`,
`docs/ROAD-TO-WORLDS-STATUS.md`. Club-era background: `docs/club-era/SPEC-ENGINE.md` §1–3,
`docs/club-era/SPEC-PYRAMID.md` §2–3 (grep, do not read the reports whole).

## Miguel's words (07/12/2026) — the bar

> o fluxo de jogos do modo escolha uma org e nos formatos novos de 2026/27 e do kickoff está bem quebrado em alguns aspectos. você clica para jogar o sábado do kickoff, aparece que você perdeu e foi eliminado, e mesmo assim você joga o domingo e é eliminado de novo, não está fazendo sentido. também, na preleção do coach aparecem opções de você focar no swiss, mas nem tem swiss nesse formato mais. precisamos repensar todo o fluxo desses novos formatos de jogos.
>
> as novas copas regionais também precisamos pensar melhor no fluxo dos jogos. ao jogar a copa regional, que é um jogo único por vez, o jogo te oferece a jogar como se fosse um campeonato normal, sendo que é só um jogo no dia. o CTA diz jogar o domingo, mas nem em um domingo é. O bracket deveria mostrar o bracket inteiro, para você ver onde você está e qual vai ser seu próximo adversário.
>
> vamos revisar todos os fluxos de todos os jogos, copas e campeonatos, ver se o fluxo funciona bem, se a decisão que aparece no HQ é a correta, se o visualizador que aparece no HQ é o certo (se é um jogo único deve aparecer somente os logos do matchup, um contra o outro). Vamos revisar tudo e garantir que todos os fluxos de todos os jogos funcionam bem.
>
> vamos revisar o card principal do HQ e o que aparece em cada um dos dias de campeonato. deixar cada dia de cada campeonato mais personalizado, voltar a mostrar o logo do duds/5050/rocket street nos eventos deles, mostrar melhor os dias de jogos.
>
> quando você joga no modo Manage, para gerenciar a partida inteira, o fluxo está completamente quebrado também. as vezes o fluxo quebra, mostra o jogo seguinte, depois de avançar volta para o jogo anterior, quando skipa o jogo quebra todo o fluxo também, está tudo muito esquisito, vamos polir esses fluxos todos, garantir que tudo avança normalmente e para o passo correto, sem fricção, e reduzindo cliques.
>
> precisamos melhorar as decisões de locker room e pedidos dos jogadores. hoje temos decisões que entram via evento aleatório no card principal, decisões que entram via locker room, e decisões que entram via email, está uma confusão, e muitas delas fazem as mesmas coisas. todas as decisões devem ser unificadas, devem aparecer como decisão no card principal do HQ, mostrar as vantagens e desvantagens, e vir como notificação no email. melhorar o fluxo de decisões.
>
> hoje ao começar uma carreira nova em 2026 com org real, você fica disponível para comprar jogadores com contrato, mesmo os que acabaram de fechar uma line nova para 2027. o histórico da janela de transferências ao iniciar em 2026 deve levar em consideração os novos times que foram formados para 2026, e eles devem estar com o bloqueio de "just signed", para não trocarem de time imediatamente.
>
> hoje no email vários emails estão vindo com o mesmo ícone e cor, um atrás do outro, quase não tem variedade.
>
> melhorar a visualização das operations no HQ, o cta deve ser laranja para deixar claro que um upgrade está disponível.
>
> no market, o card dos jogadores under contract deve dar mais destaque para o valor que deve ser pago de taxa ao time, que hoje está bem escondido e é o valor mais importante.
>
> dependendo do time que você pega, é muito difícil de melhorar o humor dos jogadores, não tenho certeza se está funcionando direito, vamos revisar o seu funcionamento e se ele está fazendo sentido.
>
> o sistema de fãs está bem quebrado. no modo funde sua org, alguns jogadores reportaram já que estão ganhando trilhões de fãs em seasons mais avançadas, o que não faz sentido nenhum. já no modo com org real, o sistema não está funcionando. precisamos ter um número base de fãs já para cada org real que o jogador pode selecionar, com base no tamanho da org e qualidade do time.
>
> em alguns lugares ainda estamos tendo um problema na fonte que já era para ter sido corrigido, onde algumas letras ficam um pouco abaixo da linha de alinhamento do resto da fonte. isso está ocorrendo nos títulos da preleção do coach e nas notificações de email e notícia, por exemplo.
>
> gostei da ideia de quando você tenta uma proposta de troca para comprar um jogador, a org leva uns dias para responder. vamos fazer isso valer para todas as compras de jogador. você pode sugerir um valor de transferência para a org, que pode ir deixando a transferencia mais difícil, e a org pode levar por exemplo de 1 a 3 dias para responder, incluindo se você oferecer 100% do valor, só com aceite mais rápido (no estilo negociação de jogador do modo carreira do EA FC). para o último dia da janela de transferências, quando virar o dia você descobre se a org aceitou o pedido ou não.
>
> estou enviando atualizado a lista de títulos de majors e worlds por org para atualizarmos a chasing history de quando começa uma carreira em 2026.
>
> Community: "the start of year org objectives never changed, so the challenging one is still make two regionals" · "when you start the season as the best team, it's nearly impossible to keep the players happier than just settled" · "sponsor pay doesn't scale quite as fast as the pay expectations of players" · "My team has 6.5 trillion fans" · "When I let m80 take atomic, he was rated at 84, but when I check, he is at 93?"
>
> alguns jogadores também estão com um overall muito alto e uma idade muito avançada. nenhum jogador de rocket league hoje tem 30 anos, e no modo carreira eles não estão aposentando. devem ir decaindo até entre uns 24 a 29 anos, quando decidem se aposentar ou virar coach. o coach depois de um certo tempo deve decidir se aposentar também.

"Começar em 2026" = the takeover that starts on 12/10/2026, the RLCS 2027 club season (R276).

## 0. Rules for every front

**Where you work.** Your own worktree `C:\Users\Miguel\CLAUDE\rocket-draft\.claude\worktrees\rc4-fN`
on your own branch. Commit there (several commits are fine, message `rc4 FN: ...`). Never push,
never touch `main`, `staging`, other worktrees, or Miguel's main checkout (it has his own
uncommitted files).

**Project rules** (AGENTS.md, not repeated in full): game logic only in `src/engine`, pure and
seeded; every tunable in `src/config/balance*.ts`; every player-facing string in
`copy.career.en.ts` AND `copy.career.pt.ts` keyed identically (French is optional: English is its
fallback, never write French in EN/PT files); persist keys/versions frozen (`persistContract.test.ts`
must stay green), new save fields optional and additive with a repair on load when old saves need
one; no server code; `AppLink`; asset URLs from `src/lib/assets.ts`. PT copy reads as Brazilian
Portuguese written by a person, not a translation (watch bare prepositions before an org or event slot).

**Commands** (the worktree has no `node_modules`; Node finds the main checkout's):
- `node ../../../node_modules/vitest/vitest.mjs run <file>` (one file or a few; never the whole suite)
- `node ../../../node_modules/typescript/bin/tsc --noEmit -p tsconfig.json`
- `node ../../../node_modules/eslint/bin/eslint.js <touched files>`
- The career flags in a test run: prefix `NEXT_PUBLIC_CLUB_ERA=1 NEXT_PUBLIC_REAL_ORG_START=1 NEXT_PUBLIC_BOARD=1 NEXT_PUBLIC_MATCHDAY_STYLES=1 NEXT_PUBLIC_MATCHDAY_DECISIONS=1 NEXT_PUBLIC_MATCHDAY_BOXSCORE=1 NEXT_PUBLIC_WORLD_LIFE=1 NEXT_PUBLIC_ENDLESS_VARIETY=1 NEXT_PUBLIC_FAN_FEED=1 NEXT_PUBLIC_LOCKER_ROOM=1 NEXT_PUBLIC_MEDIA_DAYS=1 NEXT_PUBLIC_EVENT_FORMATS=1` (that is staging). Tests that set flags themselves need nothing.
- Vitest swallows `console.log` of probes: `vitest run <file> --disable-console-intercept` (path FIRST; the flag eats the next argument).

**One heavy job on the machine at a time** (Miguel's PC freezes). Every vitest run, tsc, eslint
over many files, probe, `next dev` or build goes through the lock:
`bash C:/Users/Miguel/AppData/Local/Temp/claude/s/037764595237/scratchpad/heavy.sh <FN> <command...>`
(waits, runs, releases). For a dev server or a long probe: `heavy.sh --take <FN>`, then
`heavy.sh --release <FN>` as soon as you are done. Never remove a lock you did not take. Run
anything over ~2 minutes in the background. A 5 s vitest timeout under load is a false failure:
rerun with `--testTimeout=30000`.

**Looking at screens** (fronts that change screens). Your worktree cannot run `next dev` until it has
its own `node_modules`: `heavy.sh FN npm ci` once (~1 min, ~730 MB; the disk is tight, so only if
you need the browser). Then, holding the lock: `npx next dev --port <your port>` from your worktree with a
`.env.development.local` that copies the flags above (git-ignored; see
`.claude/worktrees/pyramid/.env.development.local`). Use the built-in browser in a tab you create
yourself (`tabs_create`, then pass its `tabId`) at `http://localhost:<your port>`, close your tab and stop
the server (kill the PID listening on the port, its whole tree) before releasing the lock. The
origin starts without a save: start a 2027 takeover (a partner org, e.g. Karmine Corp or NRG) and a
founded club. Screenshots at 1280 and 375 wide into `docs/club-era/rc4/shots/FN-*.png`.

**UI direction.** `DESIGN.md` first. Miguel's standing verdict: clean is not bare. Keep the lead
figure, cards for people and teams, grids for things you choose among, bars, marks and colour for
state; titles stay in caps; information density stays, drawn well. Open the game's best screens
(Hub, Squad, the series room) and match them.

**Balance.** Do not bump `BALANCE_VERSION`; `balanceVersion.test.ts` fails when `balance.ts`
values or exports change: expected, say so in the report (the integrator bumps once). Golden and
whole-save hash tests (`regression.golden`, `endlessFlagOff`, `careerBoard.flagOff`,
`clubEra.pyramid.flow`, `match.steps`) may move: never refresh a hash blindly, explain in the report
which change moves it and why that is intended. Any change that moves results gets a before/after
measurement in the report.

**Shared files** (`store/careerFlow.ts` 8.6k lines, `engine/career/types.ts`, `config/balance.ts`,
the copy files, `components/career/screens/HubScreen.tsx`, `EventScreen.tsx`,
`store/careerDecisions.ts`): new code in new files wherever possible; in a shared file keep edits
small and mark them with a `// rc4 FN:` comment. New copy keys go in a group of your own
(e.g. `rc4Flows`, `rc4Offers`) appended near the end of the career copy object, so merges only
meet appended lines.

**Decisions and report.** Write `docs/club-era/rc4/FN-REPORT.md` (English): what Miguel will see,
root causes found (with file:line), what changed (files), decisions in your R range written in
Portuguese in the style of `docs/ROAD-TO-WORLDS-DECISIONS.md` (do not edit that file or CHANGELOG:
the integrator folds reports in), tests and probes run with results, screenshots, what is not done
or not verified, and questions for Miguel. Done = your acceptance list green, `tsc` clean, eslint
clean on touched files, the report written, all committed on your branch.

| Front | Branch / worktree | Model | R range | DESIGN-DECISIONS |
|---|---|---|---|---|
| F1 event flows, HQ event day, brackets | `club-era/rc4-f1-flows` · `rc4-f1` · port 3251 | Opus | R361–R374 | #331–#335 |
| F2 managed series flow | `club-era/rc4-f2-manage` · `rc4-f2` · port 3252 | Opus | R375–R382 | #336–#338 |
| F3 one decision system, inbox variety | `club-era/rc4-f3-decisions` · `rc4-f3` · port 3253 | Opus | R383–R396 | #339–#343 |
| F4 transfers and market | `club-era/rc4-f4-market` · `rc4-f4` · port 3254 | Opus | R397–R410 | #344–#347 |
| F5 followers, morale, sponsor pay, objectives | `club-era/rc4-f5-numbers` · `rc4-f5` | Opus | R411–R426 | #348–#350 |
| F6 age, retirement, coaches, chasing history | `club-era/rc4-f6-ages` · `rc4-f6` | Sonnet | R427–R436 | #351–#352 |
| F7 type baseline, Operations CTA, integration | `club-era/rc4` · `rc4-int` | integrator | R437+ | #353+ |

## F1 — Event flows, the HQ event day and brackets

**Own:** `engine/career/{clubEra,clubPyramid,clubPrep,calendar,sunday,careerResults,eventLayouts*}.ts`,
`store/{clubPrepFlow (team talk, focus, dossier, stakes),careerSunday}.ts`, the event/club sections
of `store/careerFlow.ts`, the `event` and `sunday` adapters in `store/careerDecisions.ts` (F3 owns
the rest of that file), `components/career/hub/{NowCards,DayCard,SundayCard,ClubWeekCards,ClubOpenerCard,HubGlance}.tsx`,
`components/career/event/{ClubBrief,CareerBracket,ChampionshipSunday,WeekendPlan}.tsx`, the
non-series parts of `EventScreen.tsx`, `components/career/standings/*`, `CalendarScreen.tsx`,
`components/career/clubEraUi.ts`, event marks/logos.

1. **Flow map first.** List every event a 2027 takeover and a founded club meet (club era: Kick-Off
   Opens with the open gate, Swiss, GSL and hybrid; London's 24-team double elimination; Club League
   and Challenger League rounds and playoffs; League Opens; Regional Cup ties and its Saturday final;
   Regional Series stops and Finals; Club Finale; unofficial and community cups including DUDS,
   50/50 and Rocket Street; endless cups) and the classic 2026 events a classic save still plays.
   For each, day by day: what the user plays, how advancement and elimination work, and today what
   the HQ card says, its CTA, the decision it holds, the visual it draws, and what the event screen
   shows. Put the table in the report, before and after.
2. **Correctness.** Reproduce Miguel's Kick-Off report (lost and "eliminated" on Saturday, then
   plays Sunday and is eliminated again) and fix the root cause: an eliminated side never plays again
   in that event; dropping to a lower bracket or finishing a day still alive is never called
   elimination; the result card says exactly what happened (through to day 2, to the lower bracket,
   out, champion). The coach's team talk and every preparation option read the stage actually ahead
   of the user (no Swiss focus where there is no Swiss; a single tie, a league round, a double
   elimination day each get options that make sense for it). The HQ decision on each day is the right
   one and nothing from a finished event lingers.
3. **One series a day is one series.** A Regional Cup tie (Wednesday; final Saturday), a league round
   and any other single-series day are presented as a single match: no championship framing, no
   "Play Sunday". Every day name in a CTA, label or news line comes from the calendar's real day of
   week, never a hardcoded Sunday.
4. **The HQ main card per day** ("deixar cada dia de cada campeonato mais personalizado"): event
   identity (its mark or logo, name, tier), the stage in plain words (Swiss · Round 3, Upper R2, Cup
   quarter-final, League round 7), the day and date, what is at stake (a seat, survival, a prize),
   and the opponent. A single-series day shows only the matchup: the two logos face to face (user vs
   opponent, with what helps read the tie: seed or rating, record). A multi-series day shows the
   user's path (record, the next possible opponents, the bracket position).
5. **Logos.** Bring back the DUDS, 50/50 and Rocket Street marks on their events (`git log -S` to
   find where they used to show and why club seasons lost them) in the HQ card, calendar, event
   screen, results and news.
6. **Whole brackets.** The Regional Cup screen draws the whole bracket (first round to final), the
   user's path highlighted, the next opponent named (or "winner of A vs B"), results so far. Check
   the same for London (upper and lower), the Club Finale (Swiss then hybrid), the Kick-Off Open,
   the Series Finals and the classic layouts: every bracket view shows the whole bracket and where
   the user stands.
7. **Tests** (`src/store/clubEra.flows.rc4.test.ts` or similar): per event kind, a win path and a
   loss path asserting no user series after elimination, no elimination wording on a move to the
   lower bracket, the CTA's day matches the calendar, talk/prep options never name a stage the event
   lacks, the HQ decision kind per day. `clubEra.pyramid.flow.test.ts` stays green or its move is
   explained.

## F2 — The managed series flow

**Own:** `components/career/event/{SeriesRoom,CareerMatchCenter,clockPlayback}.*`,
`components/match/*`, the series/live parts of `EventScreen.tsx`, the matchday functions of
`store/careerFlow.ts` (`setMatchdayModeFlow` … `delegateUserSeriesFlow`, `playUserSeries*`), the
matchday actions in `store/careerStore.ts`, `engine/career/{matchday,matchdaySeries,matchTimeline}.ts`,
and the place of the coach's read between games in `store/clubPrepFlow.ts` (F1 owns its content).

1. Map the state machine: levels (result, watch, manage), the series room's moments (plan, live
   games, end; DESIGN-DECISIONS #233), the coach's read between games, timeout, subs, "Skip to the
   result", `MatchdayStopAt`, several series in one day (Swiss rounds, bracket days) and one series
   a day (league, Cup), the batched Advance and autoplay, a reload mid-series. Put the diagram in the
   report.
2. Reproduce and root-cause both reports: the next game shows, then after advancing the previous one
   comes back; skipping breaks the whole flow. Suspects to check, not conclusions: two sources of
   truth (component state vs the save), effects that re-sync from a stale save, keys, the series
   index after a delegate.
3. Fix so it always moves forward to the right step: a series ends → the next series' plan the same
   day, or the day's result and back to HQ when the day is done; Skip from any moment → that series'
   end (or the next step when there is nothing to show), never an earlier game; a reload resumes
   exactly where it was; the same in every event kind, classic and club, single ties included.
4. Fewer clicks: at most two per managed series (play, continue) and one to skip, also on days with
   several series; no confirmation in the middle; the continue button stays in the same place. Count
   clicks before and after for a Swiss day, a bracket day and a Cup tie.
5. Tests: store-level sequences (plan → games → end → next, skip at each moment, reload at each
   moment) and component tests where they exist.

## F3 — One decision system and the inbox

**Own:** `store/careerDecisions.ts` (all but the `event`/`sunday` adapters), `components/career/hub/DecisionBlock.tsx`
and a new decision card in `hub/`, `engine/career/inserts.ts`, `data/career/inserts.ts`, the talk and
ask parts of `engine/career/lockerRoom.ts` and `store/lockerRoomFlow.ts`, `components/career/locker/*`,
`components/career/news/*`, `NewsScreen.tsx`, the inbox/news writers' categories.

Found: decisions come from the queue in `store/careerDecisions.ts` (kinds event, sunday,
seasonReview, notice, contractReview, squadShort, insert, invite, training, bid, sponsor, follow,
board, post), the weekly inserts (`data/career/inserts.ts`: showmatches, PC dies, fan meetup, media
day, sponsor content and jersey, rest request, LAN bootcamp, coach clinic), the locker room's talks
(`TalkTopic` bench, bid, request, load, more, side, start), and emails that carry a choice (find
them all: media, posts, sponsor, board, club prep entries).

1. **One model.** Every choice the manager owes is one decision card: who or what it is about, one
   line of context, two to four options, each with its advantages and disadvantages in plain words
   (morale, money, training load, followers, board, form), what happens if it lapses and when. One
   adapter per source.
2. **Shown in one place:** the HQ main card's decision area shows the top decision with its options
   side by side and their pros (good colour) and cons (bad colour), answered in place, "+N more" to
   page through. Squad and the locker room show a player's state and send his request to the same
   card; no other screen asks.
3. **Notified in the inbox:** each new decision also arrives as an email with its category's icon
   and colour and a way to open it in HQ; answering marks the email answered.
4. **Dedupe.** List every pair that does the same thing (e.g. the "rest request" insert vs the
   locker "load" talk; the "media day" insert vs media days) and merge them so each situation exists
   once with one trigger and one set of effects. Keep effect totals as they were unless you record a
   decision.
5. **Inbox variety.** Each email category gets its own icon and colour from one map (board,
   sponsor, player, transfer, match or event, decision, finance, media and fans, scouting, staff,
   league, ...); a test that no two categories share icon and colour; report the category mix of a
   real season's inbox and how often two consecutive emails look the same, before and after.
6. Keep the clock-hold semantics (what holds, what can wait or park, deadlines, lapse defaults) unless
   a recorded decision changes them; F1 may adjust the `event`/`sunday` adapters.

## F4 — Transfers: offers that take days, the window at the start, the market card, the rating jump

**Own:** `engine/career/{market,transferList,contract,seatSwap,renewal,emergencySale}.ts`, the
market/transfer sections of `store/careerFlow.ts`, `components/career/screens/MarketScreen.tsx`,
`TradeSheet.tsx`, `SalaryNegotiator.tsx` and market components; in `engine/career/development.ts`
only what the rating-jump fix needs (F6 owns ageing there; mark your lines).

1. **Every purchase is an offer that takes days.** Today a swap proposal waits for `answerDay`
   (`engine/career/transferList.ts`, `CAREER_TRANSFER.trade.answerDays`). Make every purchase of a
   player under contract work that way: the manager proposes the fee (default the asking value; a
   lower offer is harder to accept), the selling org answers in one to three days (seeded; a higher
   offer answers sooner and more likely yes; 100 % or more still takes a day), with accept, refuse or
   a counter (EA FC career style). Then the player's terms with the existing negotiator. Decide and
   record: the order of fee and terms, whether money is reserved while waiting, how many offers can
   wait at once, what a counter does near the window's end. No instant buy anywhere.
2. **The window's last day:** an offer made on it is answered when the day turns ("quando virar o
   dia você descobre"); an accepted deal completes although the window has closed.
3. **The window at the start.** A 2027 takeover (and a founded career that reaches 2027) starts with
   the real 2026 → 2027 moves in the window's history, and every player who joined a new team for
   2027 carries "Just signed" (`justSignedTag` exists for in-game moves): not buyable and not moved by
   AI windows until the next window that the rule allows (decide which: the winter window is the
   suggestion). Derive moves from the 2026 and 2027 lineups/career-history references, never by hand.
4. **Market card.** For a player under contract the fee to pay his club is the lead number (largest,
   first), the wage second. Keep the grid.
5. **The rating jump.** Community: "When I let m80 take atomic, he was rated at 84, but when I check,
   he is at 93?". Find why an overall changes when a player leaves the user's club (a hypothesis to
   test, not a fact: the user's squad grows by training while the world follows
   `development.anchorOverall` from the annual references, so he snaps to his reference; or the
   scout band). A player's overall is continuous across a move, and the bid or sale screen shows the
   overall the buyer will see.

## F5 — Followers, morale, sponsor pay, season objectives

**Own:** `engine/career/fanFeed.ts`, `store/fanFeedFlow.ts`, `config/balance.fanFeed.ts`, the
followers use in `engine/career/mediaDays.ts`, morale's target and pull in
`engine/career/lockerRoom.ts` and `config/balance.lockerRoom.ts` (F3 owns talks), `engine/career/{economy,sponsorDeals,budget}.ts`,
`engine/career/{seasonGoals,mandate,board,orgProfile}.ts`, their balance blocks.

1. **Followers.** Root cause of the trillions: `followersMove` compounds a percentage per series,
   title and post (`CAREER_FEED.followers`: win +3 %, title +10 %, ...) with no ceiling or reference,
   so a dynasty multiplies its followers several times a season. Real orgs start like a founded club
   (`400 + 6 × reputation`). Build a bounded model: each club has a followers level that moves toward
   a target with diminishing returns (log space or logistic, never unbounded compounding); the target
   reads the org's size (stature, prestige), reputation, recent titles, squad quality and region. A
   real org starts from its own base (size and team quality); a founded club starts small and can
   grow to a big org's size over a long successful career, never past a ceiling near the biggest real
   org's. Find and fix what "não está funcionando" means for takeovers. Audit every reader of
   followers (feed reach and likes, `mediaDays.offerChanceOf`, anything else) for the new scale. Old
   saves with absurd values get an additive repair on load.
2. **Morale.** Found: `CAREER_LOCKER.results.favouriteUpShare = 0` and `favouriteTitleShare = 0`, so
   a squad that enters an event as its field's top-rated side gains nothing from winning or from
   titles, loses in full, and the weekly pull drags it to neutral ("settled"). Review the whole model
   for weak and strong teams: success lifts every squad (titles, wins above expectation at a reduced
   share for favourites), the manager has clear levers, and the match effect still does not feed a
   dynasty (keep its positive side for favourites at zero or tiny). Probe the strongest org of NA,
   EU and SAM and a mid org over two seasons, before and after: share of player-weeks content or
   better and unhappy or worse. Target: a winning favourite spends most of the season content or
   delighted; a struggling side can be lifted by good management.
3. **Sponsor pay against wages.** Measure over a long career (founded from Season X, and a 2027
   takeover over 8 seasons): weekly sponsor pay, the squad's wage bill and players' wage asks by
   overall band, season by season. Find the divergence and align their growth so a top club can
   afford a top squad, within `docs/ECONOMY-CONTRACT.md`. Before/after numbers in the report.
4. **Season objectives.** Find why the start-of-season goals never change and still ask for
   "two regionals" in club seasons. Goals (season goals and the board mandate's classification goal)
   read the season's format (club era: league placement, London, Cup round, Series points or Finals,
   the Finale; no regionals) and the squad's level now, and change every season. Tests: no club
   season goal names a regional; goals move when the team's level moves.

## F6 — Age, retirement, coaches, chasing history

**Own:** the ageing, decline and retirement parts of `engine/career/development.ts`,
`engine/career/{worldLife,worldSim}.ts` (retirement and coach parts), `CAREER_AGE`,
`CAREER_DEV.longCareers` and the coach blocks in `config/balance.ts`, `data/career/historicalHonors.ts`,
`engine/career/honors.ts`, `components/career/CareerHonorsTable.tsx`.

1. **Ages.** Found: `CAREER_AGE` retires everyone by 29 (R48), but a career that starts at the last
   era uses `CAREER_DEV.longCareers` (26–32, decline from 24–27, R180); coaches retire between 28 and
   35 from some season (R230). Find where active players over 29 come from (era, start, user squad vs
   world, real vs generic, any path that skips retirement) and fix: every player declines from his
   mid-twenties and has retired by the end of his age-29 season, in every start and era; a retiring
   real ex-pro may become a coach (`retireCoachConvertRate`); every coach retires after a span you
   decide and record. Keep the user squad's one-season-ahead announcement (R48).
2. **Probe** a 2027 takeover world and a founded world over 8–10 seasons, before and after: oldest and
   mean age of active players per season, 88+ and 90+ players per region per season (the world must
   renew), coach ages and retirements. Report any change in top-team strength. Run the soft-lock probe
   narrowed to the club flags (`P1_SOFT=1`, see `src/store/careerSoftlock.probe.test.ts`).
3. **Chasing history.** Miguel's list: `docs/club-era/rc4/titulos-rlcs-por-org-ate-2026.md` (12
   international Majors and 13 Worlds through 2026; Season X regional Majors listed apart). The table
   (orgs and players) includes every real international Major and Worlds won before the career's
   first season: S1–S8 Worlds always (as today), 2021-22 → 2026 when the career starts after them (a
   2027 start shows all 25), nothing a save plays itself. Map names to org refs by the file's
   attribution table. Players mode: only lineups the dataset already records for that org in that
   season, and only when they are the winning trio; otherwise org only (never invent), listed in the
   report.

## F7 and integration (integrator)

Type baseline (letters sitting below the line in the team talk's titles, email and news
notifications, everywhere), the Operations CTA in orange when an upgrade is available. Merge F1–F6
into `club-era/rc4`, resolve, bump `BALANCE_VERSION` once, fold reports into DECISIONS and CHANGELOG,
full suite, soft-lock probes with the club flags, build, browser pass at 1280/375, publish
**v2.3.0-rc.4** to staging with what to play and what to decide.
