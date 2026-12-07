# rc4 F6 — Age, retirement, coaches, chasing history

Branch `club-era/rc4-f6-ages` (worktree `rc4-f6`). Base: `club-era/rc4` = staging v2.3.0-rc.3.

## What Miguel will see

- A 2027 takeover (and any world built at the last era) no longer has players over 29. Every player plays
  his last season at 29 at the latest; from 26 the odds of the season being his last go up (8 %, 20 %, 45 %,
  then certain at 29, halved for stars inside the window). The user's squad still gets the announcement one
  season ahead; a player already past 29 in a save in progress announces at once and plays one farewell
  season (as R48 already did for a legacy player).
- Retiring real ex-pros still become coaches at the same share (`retireCoachConvertRate` 0.6); they now arrive
  at 27–30 (they stop playing at 29 at the latest). Every coach is out by 35.
- The chasing-history table of a career that starts in 2027 shows all 25 international titles (12 Majors and
  13 Worlds) in orgs mode; a Season X start still shows the eight early Worlds only. Players mode credits the
  winning trio where the dataset records it. The hint above the table reads "Real titles won before this
  career began, plus the results of this career" when the career starts after Season X.

## Root causes (with file and line)

1. **Players over 29.** `retirementTableOf` (`src/engine/career/era.ts:55`) returns `CAREER_ERA.longCareers`
   for a world built at the last era, and that table (`src/config/balance.ts:1304`, R180 and E3) ended at 32
   (5 % at 26 ... 100 % at 32). `retirementChanceFor` (`development.ts:599`) is the one rule for the world
   (`agePassAndIntake`, `worldSim.ts:2138`) and the user's squad (`squadRollover`, `signsForFinalSeason`,
   `careerFlow.ts:3628` outlook), so every path read the long table: AI starters, reserves, free agents, and the
   user's players. A founded world (era 0) and the eras 1–5 read `CAREER_AGE` (24–29) and had nobody over 29
   in the probe, so the only path was the table of the last era. No path skips the roll: the anchor protection
   (`worldSim.ts:2125`, a real player with a dataset card in the new season does not retire) only covers the
   dataset seasons, where ages are inside the window. The 2027 takeover is the main case (below: 48 active
   players over 29 by the 9th season, among them stars at 91–93 such as Joyo at 91 and yanxnz at 93).
2. **Coaches.** They did retire: age window 28–35, certain at 35, from the first rollover (R230), and the
   probe shows no coach over 35 in 10 seasons in either start. What did not fit was the ex-pro's entry age
   (26–31 at first sight, `exProAge`): a player who now stops at 29 at the latest cannot become a coach at 31.

## What changed

| File | Change |
|---|---|
| `src/config/balance.ts` | `CAREER_ERA.longCareers`: window 26–29 (`retireMaxAge` 32 → 29, `retirementByAge` 26: 8 %, 27: 20 %, 28: 45 %, 29: 100 %). `CAREER_WORLD_LIFE.coaches.exProAge` [26, 31] → [27, 30]. Comments marked `rc4 F6`. |
| `src/data/career/historicalHonors.ts` | `HISTORICAL_INTERNATIONALS`: the 17 titles (12 Majors and the 5 Worlds 2022–2026) with `seasonIndex`, org ref, name, trio when verified. The S7 Worlds org reads "Team Vitality" (one name per org, Miguel's attribution table). |
| `src/engine/career/honors.ts` | `honorsTableOf` adds the international titles whose season is earlier than the career's first season (`startSeasonOf`). |
| `src/components/career/CareerHonorsTable.tsx` | The hint line reads the new key when the career starts after Season X. |
| `src/content/copy.career.en.ts` / `copy.career.pt.ts` | Group `rc4Ages` (`honorsHintSince`). |
| `src/engine/career/era.e3.test.ts` | The long-window test now pins 26–29 (it pinned 32). |
| `src/engine/career/ages.rc4.test.ts`, `honors.rc4.test.ts` | New tests (below). |
| `src/store/careerAges.probe.test.ts` | New probe (`AGES=1`). |

Not touched: `development.ts` (F4's rating-continuity fix has a clear way in), `worldSim.ts`, `worldLife.ts`, `careerFlow.ts`.
The decline curves already start in the mid-twenties (R180: a real player's decline never starts before 24–27;
the generic curve from 22), so the retirement table was the only lever.

## Probe, before and after (NA, Normal, autopilot bot, seed 9100, 10 seasons)

Before = the commit's parent. Season end, before the rollover; "over 29" = active players (org starters, reserves,
free agents, the user's squad) older than 29; 88+/90+ = all regions together (NA / EU / SAM / MENA in the full table
in the probe output).

**2027 takeover (S6 start = RLCS 2027).**

| Season end | S7 | S8 | S9 | S10 | S11 | S12 | S13 | S14 | S15 |
|---|---|---|---|---|---|---|---|---|---|
| Oldest rostered, before | 28 | 29 | 30 | 29 | 30 | 31 | 31 | 32 | 31 |
| Oldest rostered, after | 28 | 29 | 28 | 29 | 29 | 29 | 29 | 29 | 29 |
| Over 29, before | 1 | 0 | 3 | 7 | 17 | 24 | 37 | 48 | 40 |
| Over 29, after | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Mean age, before | 20.1 | 20.6 | 21.3 | 21.7 | 21.9 | 22.2 | 22.4 | 22.7 | 23.0 |
| Mean age, after | 20.1 | 20.6 | 21.2 | 21.7 | 21.7 | 21.9 | 22.1 | 22.3 | 22.4 |
| 88+ (all regions), before | 66 | 75 | 90 | 101 | 109 | 118 | 113 | 115 | 113 |
| 88+, after | 66 | 75 | 90 | 101 | 106 | 111 | 107 | 108 | 107 |
| 90+, before | 52 | 56 | 67 | 78 | 79 | 82 | 80 | 81 | 77 |
| 90+, after | 52 | 56 | 67 | 77 | 78 | 79 | 78 | 77 | 74 |
| Top-4 orgs' rating (mean of 7 regions x 4), before | 90.6 | 91.7 | 92.4 | 92.8 | 93.6 | 93.3 | 93.7 | 93.7 | 94.0 |
| Top-4 orgs' rating, after | 90.6 | 91.7 | 92.4 | 92.8 | 93.4 | 93.3 | 93.3 | 93.1 | 93.5 |
| Coach max age (before / after) | 32 / 32 | 33 / 33 | 34 / 34 | 34 / 33 | 34 / 34 | 33 / 32 | 34 / 32 | 34 / 33 | 33 / 33 |
| Coaches replaced (before / after) | 0 / 0 | 5 / 4 | 5 / 7 | 6 / 8 | 12 / 14 | 12 / 12 | 15 / 15 | 19 / 13 | 17 / 17 |

**Founded club (era 0; S0 = Season X).** Before and after both have 0 players over 29 in every season (oldest 26–29); the
founded world is unchanged by the fix (the small differences in the other columns come from the ex-pro coach
age, which moves a few seeded coach exits and so the later draws). 88+ at S9: 55 → 58, 90+: 35 → 37, top-4 rating 92.1 → 92.1.

World renewal: 88+ players per region still grow from the start of 2027 (NA 16 → 24–26, EU 20 → 24–31, SAM 12 → 15–19)
and 90+ stay at 74–79 across the regions from S11 to S15; the loss against before is 3 to 7 players at 88+ and 1 to 4 at
90+ in the late seasons (they were 30–32-year-olds), and 0.0–0.6 points at the top-4 orgs' rating (mean of 28 orgs).

(Tables: `AGES=1 AGES_SEASONS=10 AGES_START=takeover,founded` on `src/store/careerAges.probe.test.ts`.)

## Chasing history

The 17 titles added (dataset season index, 1 = 2021-22 ... 5 = 2026). Orgs mode credits the org in all of them.
Players mode credits the trio where marked "yes":

| Season | Event | Org (attribution) | Players |
|---|---|---|---|
| 2021-22 | Fall Major, Stockholm | Team BDS | yes: M0nkey M00n, Extra, MaRc_By_8 (`majors-raw.json` roster = the dataset lineup `team-bds-2122-marcby8`) |
| 2021-22 | Winter Major, Los Angeles | G2 Esports | yes: JKnaps, Chicago, Atomic (`g2-esports-2122`) |
| 2021-22 | Spring Major, London | Moist Esports | yes: Joyo, rise., Vatira |
| 2021-22 | Worlds, Fort Worth | Team BDS | yes: M0nkey M00n, Extra, Seikoo (the Worlds field lineup `team-bds-2122`, Liquipedia-audited) |
| 2022-23 | Fall Major, Rotterdam | Gen.G | yes: ApparentlyJack, Noly, Chronic |
| 2022-23 | Winter Major, San Diego | Karmine Corp | yes: Vatira, Itachi, ExoTiiK |
| 2022-23 | Spring Major, Boston | Team Vitality | yes: zen, Alpha54, Radosin |
| 2022-23 | Worlds, Duesseldorf | Team Vitality | yes: zen, Alpha54, Radosin (the Worlds field lineup) |
| 2024 | Major 1, Copenhagen | Gentle Mates | yes: Seikoo, Itachi, juicy |
| 2024 | Major 2, London | G2 Esports (G2 Stride) | yes: BeastMode, Atomic, Daniel (sub ostyn not credited) |
| 2024 | Worlds, Fort Worth | Team BDS | yes: M0nkey M00n, ExoTiiK, dralii |
| 2025 | Major 1, Birmingham | Karmine Corp | yes: Vatira, Atow., dralii |
| 2025 | Major 2, Raleigh | Team Falcons | yes: trk511, Rw9, Kiileerrz |
| 2025 | Worlds, Lyon-Decines | NRG | yes: BeastMode, Atomic, Daniel |
| 2026 | Major 1, Boston | Gentle Mates | **org only** |
| 2026 | Major 2, Paris | Karmine Corp | **org only** |
| 2026 | Worlds, Fort Worth | Team Falcons | **org only** |

Org-only cases and why: the repo's `majors-raw.json` stops at Raleigh 2025 (no rosters for Boston and Paris
2026), and the Liquipedia audit marks the 2026 Worlds field provisional ("revisit 2026 after the event"), so no
source in the repo tells the winning trio of the three 2026 events. The dataset's 2026 lineups of those orgs
(Gentle Mates nass/archie/Oski, Karmine juicy/Atow./Vatira, Falcons dralii/Kiileerrz/Rw9) exist but are not
verified as the winners, so they are not credited. Where players are credited, the test requires the trio to be a
lineup the dataset records for that org and season (`honors.rc4.test.ts`). Org refs all exist in `orgs.json`
(all 15 champions: no missing org). Name unification: G2 Stride and G2 Esports are one row (`g2-esports`),
Gentle Mates Alpine reads "Gentle Mates", Gen.G Mobil1 Racing reads "Gen.G", Renault Vitality reads "Team Vitality".

Counts of a 2027 start, orgs mode (test): BDS 3, Vitality 3, Karmine 3, NRG 2, Falcons 2, G2 2, Gentle Mates 2,
and Gen.G, Moist, Cloud9, Dignitas, FlipSid3, Gale Force, iBUYPOWER, Northern Gaming at 1 (15 orgs, 12 Majors, 13 Worlds).
A Season X start: the eight early Worlds, no Majors, as before.

## Decisions (R427–R436)

Escritas em português, no estilo do `ROAD-TO-WORLDS-DECISIONS.md`. O integrador as copia para lá.

## R427 — 7 de dezembro de 2026: ninguém joga aos 30 anos, em nenhuma largada (rc.4, front F6)

- **Achado (Miguel):** "nenhum jogador de Rocket League hoje tem 30 anos, e no modo carreira eles não estão aposentando". Medido num mundo de 2027 (NA, Normal, seed 9100): jogadores ativos acima de 29 anos: 1 na 2ª temporada, 7 na 5ª, 24 na 7ª, 48 na 9ª (o mais velho com 32; Joyo aos 30 com 91 e yanxnz aos 30 com 93 de overall).
- **Causa:** `retirementTableOf` devolvia `CAREER_ERA.longCareers` (janela 26 a 32 anos, R180/E3) para todo mundo construído na última era. A mesma regra (`retirementChanceFor`) decide o mundo (titulares, reservas, agentes livres) e o elenco do usuário, então todos os caminhos liam a janela longa. Um mundo fundado (era 0) e as eras 1 a 5 leem `CAREER_AGE` (24 a 29) e já não tinham ninguém acima de 29. Nenhum caminho pula o sorteio: a proteção da âncora (R48) só vale nas temporadas do dataset.
- **Decidido:** a janela da última era termina onde a da `CAREER_AGE` termina, aos 29 (a temporada aos 29 é sempre a última). Ela continua abrindo mais tarde (26, não 24) e mais branda aos 27 e 28: 8 % aos 26, 20 % aos 27, 45 % aos 28, 100 % aos 29, vezes 0,5 para estrela (85 no elenco do usuário, 90 no mundo) dentro da janela. O declínio já começava na casa dos vinte e poucos (R180: não antes de 24 a 27 num jogador real; a curva genérica desde os 22), então a tabela era a única alavanca.
- **Efeito medido:** 0 jogadores acima de 29 em todas as temporadas (NA 2027 e fundado, 10 temporadas). A elite se renova: o 88+ do mundo fica em 106 a 111 da 6ª à 10ª temporada de 2027 (antes 109 a 118), o 90+ em 74 a 79 (antes 77 a 82); o rating médio dos 4 melhores de cada região cai de 0,0 a 0,6 ponto no fim (94,0 → 93,5). A idade média dos ativos sobe menos (22,4 na 10ª temporada, antes 23,0).
- **Save em andamento:** quem já passou dos 29 sai no primeiro rollover (no mundo) e, no elenco do usuário, anuncia na hora e joga uma temporada de despedida (R48, já era assim para o legado). O anúncio com uma temporada de antecedência fica como estava.

## R428 — 7 de dezembro de 2026: o declínio de todos começa na casa dos vinte e poucos (rc.4, F6)

- **Verificado, sem mudança de regra:** o declínio de um jogador real num mundo de 2027 não começa antes de uma idade sorteada entre 24 e 27 (R180); o genérico declina desde os 22 (`CAREER_AGE.declineByAge`); o do elenco do usuário segue a curva dele (R119). Com a aposentadoria entre 26 e 29, todo jogador passa, no mínimo, de dois a cinco anos em declínio antes de sair, e nenhum estrela de 30 anos continua jogando em alto nível.

## R429 — 7 de dezembro de 2026: o ex-pro que se aposenta pode virar treinador, e chega aos 27 a 30 (rc.4, F6)

- **Decidido:** `retireCoachConvertRate` fica em 0,6 (ex-pros reais, sorteio por carreira e jogador). A idade em que um ex-pro é visto como treinador passa de 26 a 31 para 27 a 30 (`CAREER_WORLD_LIFE.coaches.exProAge`): ele acaba de largar o jogo, que termina aos 29 no máximo. Jogador genérico continua saindo do jogo.

## R430 — 7 de dezembro de 2026: todo treinador se aposenta até os 35, e o tempo no cargo tem teto (rc.4, F6)

- **Verificado:** os treinadores já se aposentavam (R230): janela de 28 a 35 anos, certo aos 35, desde o primeiro rollover; nenhum passou de 35 anos em 10 temporadas de simulação, nas duas largadas (idade máxima 32 a 34). A troca de treinador por temporada na região NA, todas as orgs: 4 a 19 (aposentadoria, demissão e projetos somados), igual antes e depois.
- **Decidido (o tempo no cargo):** a janela de 28 a 35 fica (o número do Miguel no R230). Com a entrada de 24 a 32 anos (genérico) ou 27 a 30 (ex-pro), o tempo máximo no cargo é de onze temporadas para o genérico mais novo e de oito para um ex-pro. A idade é o relógio do treinador do usuário, do mercado (`marketCoachAge`) e do treinador da IA.

## R431 — 7 de dezembro de 2026: o histórico de títulos de quem larga depois deles (rc.4, F6)

- **Decidido (Miguel, lista de 07/12/2026):** a tabela de títulos (orgs e jogadores) soma os 12 Majors internacionais e os Worlds de 2021-22 a 2026 que aconteceram antes da primeira temporada da carreira, além dos Worlds das Seasons 1 a 8, que valem sempre. Uma largada em 2027 mostra os 25 títulos (12 Majors e 13 Worlds) em orgs; uma largada na Season X mostra os 8 Worlds de sempre; uma carreira que joga 2021-22 não vê os títulos dessa temporada, porque os joga. Nada que o save joga entra duas vezes (os resultados dele vêm de `save.honors`).
- **Atribuição:** a da tabela do Miguel: G2 Stride é G2 Esports, Gentle Mates Alpine é Gentle Mates, Gen.G Mobil1 Racing é Gen.G, Renault Vitality é Team Vitality (o Worlds da Season 7 muda de nome na tabela). Contagens de uma largada em 2027 (orgs): BDS, Vitality e Karmine 3; NRG, Falcons, G2 e Gentle Mates 2; Gen.G, Moist, Cloud9, Dignitas, FlipSid3, Gale Force, iBUYPOWER e Northern Gaming 1 (teste).

## R432 — 7 de dezembro de 2026: no modo jogadores só entra a trinca que o dataset registra e que ganhou (rc.4, F6)

- **Decidido:** um título credita jogadores só quando a trinca é um elenco que o dataset já tem para aquela org naquela temporada **e** a prova de que foi ela quem ganhou existe no repositório: a escalação do Major em `majors-raw.json` (10 dos 12 Majors) ou o elenco do Worlds do dataset, que a auditoria da Liquipedia conferiu (Worlds de 2022 a 2025). O teste exige a trinca entre os lineups registrados. Nunca inventamos jogador.
- **Só org (três casos):** Major de Boston 2026 (Gentle Mates), Major de Paris 2026 (Karmine Corp) e Worlds 2026 (Falcons): o repositório não traz a escalação campeã (o `majors-raw.json` termina em Raleigh 2025; a auditoria marca o Worlds 2026 como provisório). Quando o Miguel confirmar as trincas, cada uma é uma linha em `HISTORICAL_INTERNATIONALS`.
- **Casos com ressalvas:** Stockholm 2021 do BDS usa a variante `team-bds-2122-marcby8` (a escalação do Major tem MaRc_By_8; no Worlds o trio é o com Seikoo); Boston 2023 e Worlds 2023 da Vitality usam o trio principal (zen, Alpha54, Radosin), sem o reserva; o Major 2 de 2024 da G2 não credita o reserva (ostyn).

## R433 — 7 de dezembro de 2026: o texto sobre o histórico acompanha a largada (rc.4, F6)

- **Decidido:** acima da tabela, uma carreira que começa depois da Season X lê "Títulos reais conquistados antes desta carreira começar, somados aos resultados dela" (a frase de antes dizia "até a Season 9" e deixaria de ser verdade). A Season X mantém a frase de sempre. Grupo de copy `rc4Ages`, EN e PT.

## R434 — 7 de dezembro de 2026: o que não muda (rc.4, F6)

- Os mundos fundados e as eras 1 a 5 não mudam de regra (a janela deles era a de 24 a 29). O `BALANCE_VERSION` não foi mexido: o integrador sobe uma vez. O teste de versão de balanço, os hashes de uma largada em 2027 (`clubEra.pyramid.flow`) e a medição de elite por região se movem por causa da janela nova: ver o relatório.

## R435 e R436 — reservadas

- Reservadas para o mesmo front; sem uso nesta passada.

## DESIGN-DECISIONS (#351–#352, for the integrator)

- **#351 Last-era retirement window ends at 29.** `CAREER_ERA.longCareers` was 26–32; it is now 26–29 (8 / 20 / 45 / 100 %). Alternatives weighed: use `CAREER_AGE` for every world (rejected: it would retire 24–25-year-old stars of the 2027 elite, whose decline R180 starts at 24–27) and keep 32 with a cap on stars (rejected: Miguel's rule is no player at 30). A founded world and eras 1–5 are untouched. Ex-pro coaches arrive at 27–30 (was 26–31); the coach window 28–35 stays.
- **#352 International titles in the chasing history.** `HISTORICAL_INTERNATIONALS` (17 events) is shown when the event's dataset season is earlier than the career's first season; players are credited only for a trio the dataset records for that org and season and that is proven the winner in the repo (`majors-raw.json` roster or the audited Worlds field lineup). Three 2026 events are org only until Miguel confirms the trios.

## Tests and probes

- New: `src/engine/career/ages.rc4.test.ts` (5 tests: no table lets a 30-year-old play; worlds at start eras 0, 2 and 6 have nobody over 29 at the end of any of 8 seasons; the window; coach ages and the bounded span), `src/engine/career/honors.rc4.test.ts` (5 tests: 25 titles for a 2027 start and 8 for Season X, the org counts of Miguel's table, dataset refs, trios are recorded lineups, players mode, own results on top). Updated: `era.e3.test.ts` (long window now 26–29).
- Passed (run without the staging flags, last-batch result in "Pending"): `ages.rc4`, `era.e3`, `honors.rc4`, `worldLife`, `careerDev02`, `careerFeedback40` (57 of 58 on the first run, the one failure was my 5 s timeout, fixed to 120 s and rerun green).
- `tsc --noEmit` clean. eslint on the touched files: 0 errors, 4 warnings that were already there (unused `p` in `copy.career.en.ts` / `pt.ts`).
- Soft-lock probe, founded club, flags of spec section 0, `P1_SOFT=1 P1_SOFT_REGIONS=NA,EU,SAM P1_SOFT_SEASONS=4`, autopilot and tuned: 6 careers, 4 seasons each, 575 lobbies, **0 findings** (NA 97/98, EU 93/100, SAM 98/..., see log).
- The age probe: `AGES=1 AGES_SEASONS=10 AGES_START=takeover,founded npx vitest run src/store/careerAges.probe.test.ts --disable-console-intercept` (needs the staging flags).

## Hashes and balance tests that move

- `balanceVersion.test.ts` fails by design (`balance.ts` values changed: `longCareers`, `exProAge`); the integrator bumps `BALANCE_VERSION` once.
- A whole-save hash of a last-era (2027) takeover moves, because the retirement rolls of a last-era world now end at 29 (`clubEra.pyramid.flow`, if it hashes a saved world past the first rollover). Founded saves and the classic worlds do not move.

## Not done / not verified

- The takeover (`P1_SOFT_ERA=6`) soft-lock probe and the targeted hash tests: see "Pending" below, they were still queued behind other fronts when this was written.
- Titles: Boston 2026, Paris 2026 and the 2026 Worlds are org only (no source for the winning trio). Gen.G's 2022 trio is the Fall Major roster in `majors-raw.json` (ApparentlyJack, Chronic, noly).
- The mean age and top-team numbers are one seed (9100, NA) per start; the other regions were not simulated.
- No screenshots (no UI layout change, only a text line).

## Questions for Miguel

1. The three 2026 events: confirm the winning trios (Gentle Mates Boston, Karmine Paris, Falcons Worlds) to credit players, or leave org only.
2. Coaches: keep the end at 35 (8 seasons for an ex-pro) or shorten (34 = 7)?
3. Last-era window 26–29 keeps a 26–28 star playing a little longer than the standard world; OK, or use the standard 24–29 everywhere?

## Pending (filled in when the runs finish)

Two jobs were still queued behind F5's heavy-lock run (held since 14:54, over 30 minutes) when this was written, and may finish after the handoff:
- the hash and balance batch (`balanceVersion`, `regression.golden`, `careerBoard.flagOff`, `clubEra.pyramid.flow`, `persistContract`, `match.steps`, `endlessFlagOff`, `development`, `development.dev01`, `src/content`), log `scratchpad/f6-t2.log`;
- the takeover soft-lock probe (`P1_SOFT_ERA=6`, NA/EU/SAM, 4 seasons), log `scratchpad/f6-soft-takeover.log`.
Neither result is known. Expected: `balanceVersion` fails (by design); `clubEra.pyramid.flow` may move only if its golden hashes a 2027 world past the first rollover (explain, do not refresh blindly). The integrator should read those two logs or rerun the two commands.

