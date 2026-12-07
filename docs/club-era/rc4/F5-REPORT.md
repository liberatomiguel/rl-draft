# F5 report — followers, morale, sponsor pay, season objectives (rc.4)

Branch `club-era/rc4-f5-numbers`, worktree `rc4-f5`, base `644e86bd`. Decisions R411–R424
(R425–R426 left free), DESIGN-DECISIONS #348–#350. Every number below comes from the F5 probe
(`src/store/rc4Numbers.probe.test.ts`, opt-in `F5_PROBE=1`, staging flags) played by the arc bot
through the real flow, paired on the same seeds: "before" is a detached checkout of `644e86bd`,
"after" is this branch.

## What Miguel will see

- **Fans.** A real org has its own following on day one, by its size and its squad: Gentle Mates
  1.30M, FURIA 1.17M, Shopify Rebellion 324k, Legion of Boom 17.1k, Dynasty 15.9k, Frites 14.9k
  (before: 0 on the Fans screen until the first event, then 506–848 for any of them). Results move the number inside a
  band around what the club is worth, and nothing compounds: ten seasons of a dynasty end at
  1.47–1.50M (before: 419–429 billion). A founded club starts at about 400, stays in the
  hundreds while it is small, and a winning career takes it to the biggest org's size by season
  8 (before: 0.6–455 billion by season 10). Old saves are repaired once on load.
- **Morale.** A favourite that keeps winning is content or better on 40–41 % of player-weeks in
  its first season in NA and EU (the room starts settled and turns once the first titles land,
  mid-season in the club calendar; FURIA in SAM stays just under content all season, see "Not
  done") and on 90–100 % from the second (before: 0–32 %, "settled"). Talks the manager answers
  now last; a talk left to lapse does not. With the talks
  answered, the same favourites are content or better on 35–72 % of their first season (before:
  5–28 %) and 91–100 % of their second (before: 16–57 %); a mid org's second season goes from
  46 to 69 % (Legion of Boom) and 57 to 80 % (Dynasty), Frites barely moves (50 to 52 %).
  Unhappy or worse stays at 0–7 % of player-weeks for every takeover, before and after.
- **Sponsors.** A founded club is paid for a top squad: at Tier 4 with a 94–96 squad its sponsor
  pays 72–131k a week (before: 14–26k for a 90–94 squad), 58–97 % of its wage bill (before:
  31–57 % by seasons 8–10), and it keeps a 95 squad to season 10 (before: it fell to 81–90).
  Takeovers do not change: their board grant pays the bill.
- **Objectives.** The board's goal follows the squad and changes every season. The NA founded
  club was asked for 3 regionals, then 2, a top 8 in 5 regionals, 3 Majors, a top 4 at a Major,
  and in the club era "Win the league" and "Top 4 at the Club Finale" (before: 3 regionals at
  65–70 % for all six classic seasons, from a 72 squad to a 93 one). No club-season objective
  names a Sunday regional.

## Root causes (file:line on 644e86bd)

**Followers.**
- `engine/career/fanFeed.ts:61` `followersMove` adds a percentage of the current number per
  series (+3 % a win, +2 % an upset), per title (+10 %), per post and receipt, with no reference
  and no ceiling. `store/fanFeedFlow.ts:86–102` calls it for every series of every event, so the
  number compounds: measured ×10 a season for a winning side (EU, Gentle Mates 2027: 848 →
  8,584 → 86,023). A founded dynasty that plays ten or twenty seasons reaches billions, then
  trillions ("My team has 6.5 trillion fans").
- Takeovers ("não está funcionando"): `store/fanFeedFlow.ts:36–41` creates the feed lazily at
  the first finished event, so until then `followersOf` (`:44`) is null and the Fans screen
  shows **0** (`components/career/feed/FanFeedView.tsx:86`); then it starts every org at
  `400 + 6 × reputation` (Gentle Mates 700, a garage club 430): no org had its own size.
- Readers: likes reach grew linearly to ×12 at 4,800 followers (`fanFeed.ts:341`), and the media
  day lift saturated at 4,000 (`mediaDays.ts:108`): on any real scale both were flat.

**Morale.**
- `config/balance.lockerRoom.ts:146` `favouriteUpShare: 0` and `:161` `favouriteTitleShare: 0`
  (read at `engine/career/lockerRoom.ts:645` and `:658`): a side that enters as its field's
  top-rated team gains nothing from winning or from titles and loses in full, so its results
  memory can only fall.
- `lockerRoom.ts:683` the weekly pull moves 30 % of the way to a target that only knew results,
  form and load (`targetOf`, `:715`). Nothing lasting came from success or from the manager: a
  title or a "yes" to a player was a one-off move the pull took back in two or three weeks.
  Measured: the strongest orgs of NA and EU sat "settled" on 100 % of player-weeks for two
  seasons while winning nearly everything (SAM's FURIA: 100 % in the first, 68 % in the second).

**Sponsor pay against wages.**
- `engine/career/sponsorDeals.ts:815` `tierValuePerWeek`: what a brand pays is the tier's base ×
  the difficulty × the money index, so it depends on the tier and the season only.
  `:835–842` `levelValueShareOf` lets the squad's level cut that value below the tier's field
  (rc.34) but never lift it: any margin ≥ 0 pays 1.
- The wage ask climbs per overall point: `config/balance.ts:3134` (×1.17 a point), `:3148–3149`
  (×1.03 more a point above 80) and the reputation premium `:3155–3166` (+4 % a point above the
  comfort level, 86 at reputation 100). A 95's ask is ≈ 4.6× an 88's, ≈ 2.9× a 90's
  (measured, EU 2027: 14.6k against 42.3k a week), while the Tier 4 sponsor paid the same
  8.1k a week to either squad. The two curves only diverge above the tier's field, which is
  where a dynasty lives.

**Season objectives.**
- `engine/career/board.ts:104–113` `measuredGoalChance` shrinks the calibrated model toward the
  measured record of each goal per stature and difficulty (`config/balance.ts:5768–5784`,
  21–88 seasons per cell against `goalRatesK` 8). The record outweighs the squad about 7 to 1,
  so the same goals sit at the same chances for any squad: a founded club on Normal was told
  "Play 2 Sunday regionals" at 68–81 % whatever it fielded, and the three objectives came back
  every season ("the challenging one is still make two regionals").
- `board.ts:227`: the never-empty fallback objective had no club flag, so in a club season it
  read "Play 1 Sunday regional".

## What changed (files)

**Followers (R411–R414)**
- `src/engine/career/followers.ts` (new, pure): the target (`followersTargetOf`), the founded
  club's legacy size, the weekly relaxation in log space, the band and the bounded bump
  (`followersBumped`: the old percentages, fading to zero past the target), the likes reach.
- `src/config/balance.fanFeed.ts`: `CAREER_FEED.bounded` (every number of the model; `on: false`
  restores rc.3).
- `src/store/fanFeedFlow.ts`: the target's inputs off the save (`followersInputOf`: org size from
  `orgById(...).buffLevel`, the squad's rank in its region via `userTeamFor`, reputation,
  titles, region), the feed born at the target, `followersOf` never null with the flag on and
  read relaxed to today, every move through the bounded bump, the load repair
  (`rebaseFollowersOnLoad`), the post preview reading today's numbers.
- `src/engine/career/fanFeedTypes.ts`: optional `model`, `at`, `owner` on `FanFeedSave`.
- `src/engine/career/fanFeed.ts`: likes reach on the new scale; `fanFeedFor(save, { followers })`.
- `src/components/career/feed/FanFeedView.tsx` (one line): the posts read the same followers as
  the figure.
- `src/engine/career/mediaDays.ts`, `src/config/balance.mediaDays.ts`: the offer chance reads
  followers on a log scale.

**Morale (R415–R418)**
- `src/engine/career/lockerRoom.ts`: the success memory (`st.success`, titles and deep runs, the
  favourite's at a share), the care memory (`p.care`, from the manager's own answers, promises
  and posts; lapses and the weekly pull never feed it), both in `targetOf`; the favourite's
  positive match bonus scaled (`favourite` ctx); `regionFavouriteOf`.
- `src/config/balance.lockerRoom.ts`: `favouriteUpShare` 0 → 0.5, `favouriteTitleShare` 0 → 0.5,
  new `success` and `care` blocks, `match.favouritePosScale` 0.
- `src/store/careerFlow.ts` (marked `rc4 F5`): `lockerMatchBonusFor` reads whether the user side
  is its region's favourite.

**Sponsor pay (R419–R420)**
- `src/engine/career/sponsorDeals.ts`: `levelPremiumOf(tier, level)` (the wage curve's ratio
  between the squad's rating and the tier's reference, capped; 1 without the club era);
  `TeamLevel.rating`; `sponsorDecisionFor({ levelPremium })` multiplies the level share by it.
- `src/config/balance.ts` (marked `rc4 F5`): `CAREER_SPONSOR.levelPremium` (`on`, `ref` Tier 3
  85 / Tier 4 88, `repAt` 100, `cap` 5).
- `src/store/careerFlow.ts` (marked): `offerSponsorDecision` passes `levelPremium:
  !establishedOf(save)`. `src/store/orgFlow.ts` (marked): the inherited deal of a takeover passes
  `levelPremium: false`.

**Objectives (R421–R422)**
- `src/engine/career/board.ts`: `measuredGoalChance` returns the calibrated model when
  `CAREER_BOARD.goalRatesOn` is false; the club fallback objective carries the club flag.
- `src/config/balance.ts` (marked `rc4 F5`): `CAREER_BOARD.goalRatesOn: false`.

**Tests and tools (new)**: `src/engine/career/followers.test.ts`,
`src/store/fanFeedFollowers.rc4.test.ts`, `src/engine/career/lockerRoom.rc4.test.ts`,
`src/engine/career/sponsorPremium.rc4.test.ts`, `src/store/seasonObjectives.rc4.test.ts`,
`src/store/rc4Numbers.probe.test.ts` (opt-in probe); `src/store/fanFeedFlow.test.ts` updated to
the bounded model (three expectations that asserted rc.3's raw count) and
`src/engine/career/fanFeed.test.ts` to the square-root likes reach (one expectation).

No new player-facing strings, so no copy keys.

## Decisions (R411–R424)

Escritas no estilo de `docs/ROAD-TO-WORLDS-DECISIONS.md` (o integrador copia para lá).

### R411–R424 — Números que fazem sentido: seguidores, humor, patrocínio e objetivos (07/12/2026, rc.4 F5)

Pedido do Miguel: "o sistema de fãs está bem quebrado. no modo funde sua org [...] trilhões de fãs [...] já no modo com org real, o sistema não está funcionando. precisamos ter um número base de fãs já para cada org real [...] com base no tamanho da org e qualidade do time" e "dependendo do time que você pega, é muito difícil de melhorar o humor dos jogadores". Comunidade: "My team has 6.5 trillion fans", "nearly impossible to keep the players happier than just settled", "sponsor pay doesn't scale quite as fast as the pay expectations of players", "the start of year org objectives never changed, so the challenging one is still make two regionals". Brief: `docs/club-era/RC4-SPEC.md` §F5.

**Seguidores**

- **R411, um nível que anda até um alvo:** os seguidores deixam de ser uma conta que multiplica por porcentagem. Cada clube tem um alvo = base 400 × tamanho × posição na região × reputação × fase recente × região, entre um piso de 100 e um teto de 1,5 milhão (perto da maior org real). O número anda até o alvo no espaço log: sobe 15 % do caminho por semana, desce 8 %. Vitória, zebra, título, post e "recibo" continuam mexendo com os mesmos +3 %, +10 % etc., mas só dentro de uma faixa em volta do alvo (até ×1,3 acima e ÷1,5 abaixo); passando do alvo, o passo encolhe até zero.
- **R412, a base de cada org real e o clube fundado:** o tamanho vem do nível de identidade da org (`~` ×15, `+` ×40, `++` ×100, `+++` ×400), a qualidade do elenco entra pela posição do time na região (até ×4 para o melhor), a reputação até ×3 em 100, a região pesa (EU e NA 1; SAM 0,9; MENA 0,7; APAC 0,55; OCE 0,45; SSA 0,35) e os títulos da temporada e da anterior dão um empurrão (até ×1,6). A org assumida já tem esse número no dia 1 (antes: 0 até o primeiro evento, depois 400 + 6 × reputação, igual a um clube de garagem). O clube fundado começa pequeno (tamanho ×1: algumas centenas) e o "legado" (regional 1 ponto, Major 3, Worlds 8) leva o tamanho até ×400 numa carreira longa e vencedora: o tamanho da maior org real, nunca acima do teto.
- **R413, reparo ao carregar e troca de cadeira:** um save com o número antigo (sem a marca `model: 2`) entra uma vez na faixa do alvo de hoje: 6,5 trilhões viram o topo da faixa; os 700 de um takeover viram o piso da faixa da org. Um número que já está dentro da faixa fica. Se o técnico passa a outra org, os seguidores são os da nova org (o alvo dela). Campos opcionais novos no `fanFeed`: `model`, `at`, `owner`. Sem bump de versão.
- **R414, quem lê os seguidores:** o alcance das curtidas cresce pela raiz, (seguidores ÷ 400)^0,5 até ×60 (antes linear até ×12, que saturava com 4.800); a chance de media day lê os seguidores em escala log (100 = sem bônus, 150 mil = bônus inteiro; antes saturava com 4.000); a tela de fãs e o post leem o número de hoje.

**Humor**

- **R415, vitória acima do esperado conta para o favorito:** pela metade (`favouriteUpShare` 0 → 0,5). Derrota abaixo do esperado continua contando inteira.
- **R416, memória de sucesso:** cada título soma unidades a uma memória do vestiário (regional 1, Major 1,5, Worlds 2; campanha profunda de quem não era favorito 0,5), que cai 8 % por semana e sobe o alvo de todo o elenco em 8 pontos por unidade, até +20. O título do favorito conta 60 % e levanta metade do pulo imediato (antes zero). Um campeão que continua ganhando fica satisfeito ou radiante; sem títulos a memória some em alguns meses.
- **R417, as decisões do técnico duram:** dizer sim a um pedido, prometer, cumprir a promessa, um post que o elenco gostou e aceitar a venda somam a uma memória de cuidado de cada jogador; resposta seca, recusa, pedido negado e promessa quebrada (dele ou de um colega) tiram. Cai 10 % por semana e mexe o alvo dele em até ±12. Só contam as respostas que o técnico dá: uma conversa que expira mantém só o efeito de uma vez, e a puxada semanal nunca alimenta a memória. Antes a puxada desfazia uma conversa em cerca de três semanas.
- **R418, sem bola de neve:** o favorito da região (nenhuma org da IA da região com rating acima do elenco) não ganha o bônus positivo de partida pelo bom humor (`favouritePosScale` 0); o lado negativo continua. Junto com o `dynastyPosScale` 0 que já existia.

**Patrocínio**

- **R419, o patrocínio acompanha o elenco:** nos Tiers 3 e 4, acima de um rating de referência (Tier 3: 85, quem segura um Major; Tier 4: 88, quem briga pelo título mundial), o valor que a marca paga cresce pela mesma curva do pedido salarial de um jogador daquele overall (×1,17 por ponto, a curva de estrela acima de 80, o prêmio de reputação em 100), até ×5. Tier 4: 90 → ×1,56; 92 → ×2,42; 94 → ×3,74; 95 → ×4,65; 96 ou mais → ×5. Tier 3: 88 → ×1,89; 90 → ×2,95; 92 → ×4,58; 93 ou mais → ×5. Para o mesmo elenco o Tier 4 paga sempre mais que o Tier 3. Abaixo da referência nada muda (o corte por nível de rc.34 continua). Antes o valor só dependia do tier e da temporada: um elenco 95 recebia o mesmo que um 88, e o pedido de um 95 é cerca de 4,6× o de um 88.
- **R420, onde vale:** só na era dos clubes (`FEATURES.clubEra`; o build sem a flag, o Road to Worlds de hoje, não muda) e só no clube do dono (fundado). A org real assumida vive da verba da diretoria, que já paga a folha: o patrocínio herdado e as renovações dela ficam sem o bônus. Sem esse corte, o saldo de uma org de elite, que já cresce sozinho, cresceria mais rápido (o contrato e1, bola de neve, já está fora da faixa). O teto ×5 tem o mesmo motivo.

**Objetivos**

- **R421, os objetivos da diretoria seguem o elenco:** o histórico medido por porte e dificuldade (`goalRates`) deixa de pesar (`goalRatesOn: false`); a diretoria diz a chance calibrada do modelo, que lê o elenco e a região de agora. O histórico tinha 21–88 temporadas por célula contra k = 8 e pesava cerca de 7 para 1 sobre o elenco: "jogar 2 regionais de domingo" saía todo ano, para qualquer time.
- **R422, temporada de clubes sem regional:** o objetivo reserva (quando nenhum objetivo tem chance) leva a etiqueta de clube (uma vaga na liga), nunca "jogar 1 regional de domingo". Os objetivos da temporada de clubes já liam a liga, Londres, a Copa, o Circuito e o Finale (R297).
- **R423, as metas da temporada:** o plano de metas (`seasonGoalPlanFor`) já lia o nível do elenco e o formato da temporada; nada muda nele. Testes provam que nenhuma meta de temporada de clubes fala em regional e que as metas mudam quando o nível do time muda.
- **R424, a sonda:** `src/store/rc4Numbers.probe.test.ts` (opt-in `F5_PROBE=1`) joga carreiras pelo fluxo real e mede por temporada seguidores, humor por jogador-semana, patrocínio, folha, pedidos salariais por faixa de overall, metas e o objetivo da diretoria.

## DESIGN-DECISIONS

For `docs/DESIGN-DECISIONS.md` (the integrator folds them in):

- **#348 Followers are a level that seeks what the club is worth, not a count that compounds.**
  The fan feed's followers (R198: shown, and read by the likes and the media days) move toward a
  target built from the org's size (its identity level), its squad's rank in its region, its
  reputation, its recent titles and its region, between 100 and 1.5 million. Results and posts
  still move the number by the same percentages, inside a band around the target. A founded
  club's size grows with its titles toward the biggest real org's. Replaces rc.9's unbounded
  percentage moves (R411–R414).
- **#349 Morale's target remembers success and the manager.** The weekly pull (R211) now pulls
  toward a target that also carries a decaying success memory (titles, deep runs; the
  favourite's at 60 %) and each player's care memory (the manager's own answers, promises and
  posts). The favourite of its region gets no positive match effect from its mood (R217's
  dynasty rule, widened). Replaces R212's zero shares for favourites (R415–R418).
- **#350 Sponsor pay and the board's objectives read the squad.** Above its tier's reference
  rating (Tier 3 85, Tier 4 88), a founded club's sponsor offers grow along the wage ask curve,
  up to ×5, in the club era only; a board-funded org keeps the tier's value (R419–R420). The
  measured goal record per stature (`goalRates`) no longer shrinks the board's calibrated
  chance (R421): the record could not see the squad, so the same objectives came back every
  season.

## Tests and probes

**Tests** (plain env; the tests set their own flags):
- New: `followers.test.ts` (the target's order by size and squad, standing, reputation, titles
  and region; founded growth to a big org's size and never past the ceiling; relaxation up
  faster than down; streaks stay in the band; ten seasons of a dynasty stay near the target),
  `fanFeedFollowers.rc4.test.ts` (a real org's base before any event, ordered by size, far above
  a founded club; the load repair, idempotent; relaxation over weeks; a new org's feed starts
  from its own number), `lockerRoom.rc4.test.ts` (a title-winning favourite sits content; its
  titles count at 0.6; results at a share; the success memory fades; a "yes" lasts above the
  pull; blunt answers and broken promises cost the same way, capped and fading; a lapsed talk
  keeps only its one-off move; the pull never feeds the care memory; a struggling side is lifted
  by good management; no positive match bonus for the region's favourite),
  `sponsorPremium.rc4.test.ts` (1 at or below the reference, on Tiers 1–2, without a rating and
  without the club era; follows the ask ratio; capped; ordering of the profiles kept; off for a
  caller that asks), `seasonObjectives.rc4.test.ts` (a classic season's objectives differ
  between a bottom and a top squad in NA/EU/SAM on Normal and Hard; an established board moves
  too; no club-season objective, stretch or legacy names a Sunday regional; club objectives move
  with the squad).
- Updated to the new models: `fanFeedFlow.test.ts` (three expectations on rc.3's raw count),
  `fanFeed.test.ts` (likes: ×3 at ten times the followers, was ×5 under the linear reach).
- Results: the 30 files of the four systems (followers, fan feed, media days, locker room, board,
  mandate, season goals, sponsors, economy, persist contract): 433 tests, all pass after the two
  updates above. `tsc --noEmit` clean. ESLint clean on the 23 touched files.

**Probe** (`F5_PROBE=1`, staging flags, Normal, seed 9100, the arc bot; takeovers in 2027 of the
region's top org and the middle of the pick list; founded clubs from Season X with the `strong`
signing policy; talks left to lapse unless the "answered" arm says so). Before = `644e86bd`,
after = this branch; `a → b` reads before → after.

Followers:

| career | season 1 start | end S1 | end S2 | end S5 | end S8 | end S10 |
|---|---|---|---|---|---|---|
| Shopify Rebellion (NA #1) | 848 → 324k | 7.3k → 536k | 88.7k → 910k | 32.8M → 825k | 10.7B → 1.47M | 419B → 1.50M |
| Legion of Boom (NA #13) | 514 → 17.1k | 1.2k → 24.7k | 3.3k → 29.6k | 12.1k → 28.5k | 243k → 37.8k | 747k → 29.4k |
| Gentle Mates (EU #1) | 848 → 1.30M | 8.6k → 1.50M | 86.0k → 1.50M | 45.2M → 1.47M | 23.2B → 1.47M | 429B → 1.47M |
| Frites (EU #16) | 506 → 14.9k | 1.4k → 19.9k | 2.6k → 18.9k | 8.8k → 22.5k | 219k → 41.8k | 449k → 39.6k |
| founded NA | 421 → 415 | 409 → 566 | 446 → 592 | 132k → 697k | 170M → 1.50M | 3.4B → 1.47M |
| founded EU | 421 → 415 | 413 → 463 | 428 → 505 | 70.3k → 151k | 180M → 1.50M | 622M → 1.47M |
| founded SAM | 421 → 372 | 431 → 420 | 636 → 623 | 458k → 128k | 6.9B → 1.47M | 455B → 1.50M |

Morale, share of player-weeks content or better (unhappy or worse stayed 0–7 % in every row,
before and after):

| org | talks lapse: S1 | S2 | talks answered: S1 | S2 |
|---|---|---|---|---|
| Shopify Rebellion (NA top, favourite 25/27 events) | 0 → 41 % | 0 → 100 % | 28 → 72 % | 29 → 100 % |
| Gentle Mates (EU top, favourite 27/27) | 0 → 40 % | 0 → 90 % | 8 → 68 % | 16 → 100 % |
| FURIA (SAM top, favourite 24/26) | 0 → 0 % | 32 → 91 % | 5 → 35 % | 57 → 91 % |
| Legion of Boom (NA mid) | 73 → 77 % | 39 → 67 % | 75 → 80 % | 46 → 69 % |
| Frites (EU mid) | 19 → 20 % | 61 → 61 % | 19 → 22 % | 50 → 52 % |
| Dynasty (SAM mid) | 45 → 45 % | 73 → 78 % | 59 → 61 % | 57 → 80 % |
| Gentle Mates, Hard | 0 → 71 % | 0 → 31 % | | |
| Frites, Hard | 83 → 85 % | 40 → 81 % | | |

Sponsor pay against wages, founded clubs (Tier 4 from 2025; the season's asks are the same
before and after: a 90 asks 10.4k a week in 2026 and 18.1k in 2030, a 95 30.9k and 54.0k, ×1.15
a season with the money index):

| region | season | starters | sponsor /wk | wage bill /wk | sponsor ÷ bill | balance |
|---|---|---|---|---|---|---|
| NA | 2026 | 93.2 → 95.7 | 14.5k → 74.8k | 12.1k → 79.7k | 1.20 → 0.94 | 432k → 861k |
| NA | 2028 | 90.3 → 96.2 | 18.0k → 99.0k | 57.4k → 170k | 0.31 → 0.58 | 885k → 2.63M |
| NA | 2030 | 90.0 → 95.8 | 23.9k → 129k | 53.0k → 220k | 0.45 → 0.59 | 506k → 2.38M |
| EU | 2026 | 92.7 → 94.4 | 14.4k → 72.1k | 15.8k → 47.0k | 0.91 → 1.53 | 532k → 2.29M |
| EU | 2028 | 92.6 → 94.8 | 19.4k → 99.0k | 60.3k → 134k | 0.32 → 0.74 | 727k → 1.50M |
| EU | 2030 | 86.5 → 95.1 | 21.2k → 131k | 37.0k → 159k | 0.57 → 0.83 | 567k → 1.64M |
| SAM | 2026 | 92.3 → 95.3 | 14.5k → 72.5k | 18.4k → 65.6k | 0.79 → 1.11 | 852k → 780k |
| SAM | 2028 | 92.6 → 94.7 | 19.0k → 99.0k | 34.8k → 111k | 0.55 → 0.89 | 823k → 1.06M |
| SAM | 2030 | 91.0 → 94.7 | 25.9k → 131k | 51.6k → 137k | 0.50 → 0.95 | 1.69M → 4.38M |

Against `ECONOMY-CONTRACT.md` (three careers, indicative only; the contract's own probe plays
Road to Worlds with the club era off, where nothing changed): the wage bill ÷ sponsor of seasons
5–9 went from 0.83–3.19 (above b3's 1.0–2.0 by seasons 7–8) to 0.65–1.72; the balance in
seasons of wage bill (e1, ≤ 2.0) peaks in seasons 3–4, when a founded club's bill is still a few
thousand a week, at 2.9–6.1 before and 3.1–3.9 after, and sits at 0.3–1.5 in seasons 5–7 in
both. c1 reads the Tier 4 contender, which the premium does not touch.

Takeovers keep the tier's sponsor value (R420): the money rows are identical before and after
for the elite orgs (Shopify, Gentle Mates) and within a few percent for the mid ones, where the
locker room changed some results. Their balances grow on the board's grant: 2.3M → 52.5M
(Shopify) and 4.5M → 81.7M (Gentle Mates) over ten seasons, the same before and after.

Objectives, founded NA (target goal and the stated chance):

| season | starters | before | after |
|---|---|---|---|
| Season X | 71.9 | 3 regionals, 68 % | 3 regionals, 70 % |
| 2021-22 | 77.3 | 3 regionals, 66 % | 2 regionals, 77 % |
| 2022-23 | 83.1 | 3 regionals, 65 % | 2 regionals, 72 % |
| 2024 | 88.2 → 91.1 | 3 regionals, 70 % | top 8 in 5 regionals, 84 % |
| 2025 | 92.1 → 93.8 | 3 regionals, 70 % | qualify for 3 Majors, 67 % |
| 2026 | 93.2 → 95.7 | 3 regionals, 70 % | top 4 at a Major, 66 % |
| 2027 (club) | 94.2 → 95.7 | top 4 at London, 62 % | win the league, 56 % |
| 2028 (club) | 90.3 → 96.2 | league top 4, 87 % | top 4 at the Club Finale, 87 % |

Every stated objective of the three founded careers was met, before and after.

## Hash and golden tests that move

- `src/config/balanceVersion.test.ts` fails as it should: balance.ts changed (hash `57cf6f31` →
  `55e73818` on this branch alone; the test asks for `BALANCE_VERSION = 65`). Not bumped here:
  the integrator bumps once over every front.
- Pass unchanged: `src/engine/regression.golden.test.ts`, `src/store/endlessFlagOff.test.ts`,
  `src/store/clubEra.pyramid.flow.test.ts` (the staging `RC2_GOLDEN`), `src/engine/match.steps.test.ts`.
  The flag-off build does not move: the followers, the locker room and the board are behind
  their staging flags, and the sponsor premium is behind `FEATURES.clubEra`.

## Not done or not verified

- No screenshots and no browser pass: the only UI change is one line in `FanFeedView.tsx` (the
  posts read the same followers as the figure). The numbers were read off the probe and the
  tests.
- A Club Cup win is not a title for the locker room's success memory: the Cup's rounds report
  `top8` / `swiss_exit` placements and the final does not report `champion` (pre-existing in
  the locker facts), and deep runs count at Majors and Worlds only. Left for the owner of the
  Cup facts.
- Elite takeovers bank 52–82M over ten seasons on the board's grant (`orgProfile.ts:177`, the
  same before and after): that snowball (contract e1) is the board's rule, not F5's. Flagged,
  not changed.
- With the goal record off, the board states the model's own chance, and it reads low for a weak
  squad: the EU founded club in Season X was asked to reach one regional at 19 % and reached
  two (the record had said 69 % for two). One sample, but the model's calibration at the bottom
  of the ladder deserves a look (question 6). Some club seasons also offer a near-certain
  objective (league top 4 at 92–99 % for a 95 squad): the club candidates' choice, unchanged.
- The founded careers ran with talks left to lapse only; the answered arm ran on the takeovers.
- FURIA (SAM's top org) won 13 titles in its first season by the season summary, yet its room
  stayed at 50–59 (just under content) all season and only turned at the season's end (69 on
  the next season's first Monday). The locker room counts a title only as a `champion`
  placement on a regional, Major or Worlds event (`balance.lockerRoom.ts:54`); some of the club
  calendar's wins in SAM likely reach it as something else, as the Cup's do. Not traced: it
  needs the SAM club events' placements and tiers per event.
- `BALANCE_VERSION` not bumped (the integrator's call); see the hash section.
- The probe plays the arc bot (a `strong` signing policy for founded clubs, talks left to lapse
  unless the `accept` arm says otherwise): a human manager answers more talks, so the morale
  rows are a floor for the lever.

## Questions for Miguel

1. The followers ceiling is 1.5 million, about the biggest real org's size in the game's scale.
   Real orgs have several million on social media: keep the game's scale, or show real-world
   magnitudes?
2. Should the takeover pick screen show each org's followers (a size cue next to the squad)?
3. The sponsor level premium is off for board-funded orgs (their budget is the board's grant).
   Turn it on for them too?
4. A talk that lapses has no lasting cost (only its one-off move). Should ignoring a player leave
   a small lasting mark?
5. The measured goal record table (`CAREER_BOARD.goalRates`) is dead data with
   `goalRatesOn: false`. Delete it in a later release?
6. Keep the goal record fully off (R421), or keep it at a much lower weight so it still corrects
   the model where the model is off (one number, `goalRatesK` from 8 to about 100)?
7. A winning favourite's first season is content on 40 % of player-weeks when the manager lets
   the talks lapse (68–72 % when he answers them): the room turns once the first titles land,
   mid-season in the club calendar. Should leading the league count toward the success memory
   before the first title?
