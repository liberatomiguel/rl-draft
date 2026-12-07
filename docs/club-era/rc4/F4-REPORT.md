# rc4 F4: transfers that take days, the window at the start, the market card, the rating jump (report)

Branch `club-era/rc4-f4-market`, worktree `.claude/worktrees/rc4-f4`. Brief: `RC4-SPEC.md` §F4.
Nothing was pushed, built or deployed. `BALANCE_VERSION` was not bumped. Line references are to
`644e86bd` (HEAD before F4) when they say "HEAD", otherwise to the branch.

## What Miguel will see

- **No instant buy.** A player under contract shows "Make an offer" instead of "Sign". The sheet
  opens on the fee: his club's asking fee, the offer in large type with its share ("95% of the
  asking fee"), a slider from 60 % to 120 % of the ask (1 % notches, default the ask), what to
  expect ("They will accept", "Likely yes", "Could go either way", "Expect a counter at best",
  "Too low: they will refuse"), when the answer comes ("Answer in 1 to 3 days"), the offers left
  for him this window, "Nothing is held while you wait", and the balance after. "Send offer".
- **Nothing moves while it waits.** Market › Deals opens with "Your offers" (n of 3): each offer,
  its status and the date the club answers by, with Withdraw.
- **The answer comes days later, as an inbox line from his agent** (Transfer): accepted, a
  counter ("Karmine Corp want $1.2M for Vatira"), refused (with the tries left), lapsed, or off
  (he left the club). The line links to Market › Deals.
- **An answered deal holds the clock like a bid** (R110): HQ's decision block shows it. A
  counter: "Accept $1.2M" or "Walk away". An agreed fee: "Agree his terms" (Market › Deals, then
  the sheet with the negotiator on the agreed fee) or "Walk away". Walking away costs nothing.
- **The window's last day:** an offer made on it is answered when the day turns, and an agreed
  deal still completes after the window has closed.
- **Free agents sign as before** (no fee, terms only), and a trade (R135) is still its own offer.
- **Market card:** under contract, "Fee $1.2M" is the lead number, the wage second, then the
  club's mark and name, with a tag when an offer is out ("Offer sent", "Countered", "Fee agreed").
  The grid is unchanged. On a locked card the lock badge now sits at the card's foot, at the end
  of the club's row, so the fee and the club's mark stay readable.
- **A 2027 takeover opens with the real off-season.** Day one's feed leads with "Off-season: 72
  players changed teams for the new season" and three headlines (moves of the manager's own club
  first, then his region's, then the rest). The window's wire lists the real 2026 → 2027 moves,
  best first, on top of the AI's day-one fills. Every one of those players is "Just signed" until
  the winter window: no offer from the manager, no AI move.
- **A founded club that reaches 2027** gets the same lock on the moves the AI makes on 2027's day
  one (its anchor pass realizes the real lineups).
- **The rating jump is gone.** Atomic, 84 in the manager's squad, joins M80 at 84 (it read 93).
  The sale confirm says "His overall at M80: 84".
- **The window report at the close covers the whole window.** A club window runs three weeks; the
  report used to read two and missed the first (the opening moves included).

## Root causes

1. **The rating jump (Atomic 84 → 93 at M80).** The world reads a player as
   `clamp(anchorOverall(his latest card up to the season) + overallDelta[id], 60, 99)`.
   Signing a real player sets `overallDelta[id] = 0` (HEAD `src/store/careerFlow.ts:6152`), and
   while he plays for the manager only `squad[].overall` moves (training, ageing, a bad season).
   When he leaves, `keepInWorld` returned without writing anything for any player who resolves by
   id (HEAD `src/store/careerFlow.ts:3038`, the same rule in HEAD `src/engine/career/seatSwap.ts:36`):
   only a founder's `fic:` id got a record. So the world read his card again plus the stale 0.
   Atomic's 2027 card is 93 (`data-sources/teams.md:4554`, Shopify Rebellion 2027; his NRG 2026 card
   at `teams.md:3502` is 93 too), the squad had him at 84: the coordinator's anchor hypothesis is
   confirmed. The scout band plays no part (the market reads the same view).
   **Fix:** `keepInWorld` writes the delta that makes the world read his squad overall
   (`overallDeltaForMove`, `src/engine/career/market.ts:1211`; fractional progress kept, a clamped
   reading corrected once) at `src/store/careerFlow.ts:3112` and `src/engine/career/seatSwap.ts:36`.
   An expiring contract at the rollover reads the new season's card (`keepInWorld(save, p, nextSeason)`).
   The sale confirm and the bid sheet read the same number (`overallAfterMoveOf`, `market.ts:1228`).
2. **"kofyr encontra casa na 1" (FURIA 2027 takeover, PT, day 1).** Not code: the dataset has a
   2027 NA team named "1" (`data-sources/teams.md:4675`, `team: 1 · 2027`, `org: 1`; generated as
   `{"id":"1","name":"1"}` in `src/data/orgs.json`). kofyr has no 2027 card (his last is Shopify
   Rebellion 2026, `teams.md:3511`), so he starts 2027 as a free agent and day one's AI pass signed
   him to that team; `transferFa` prints `nameOfRef(save, "1")`, which is "1". The name is a question
   below. The line led the feed because nothing else was there: see 3.
3. **No real moves at the start of 2027.** A takeover's world is built at the 2027 lineups
   (`buildWorldAtCreation(seed, era)`), so the 2026 → 2027 moves were already made, with no wire
   line and no "Just signed"; the only day-one lines were the AI pass's own fills (free agents into
   short teams, as above). And the window report counted a fixed two weeks back from the close
   (HEAD `src/store/careerFlow.ts:2563`), so a club window (three weeks: W1–3, W10–12) lost its
   first week. **Fix:** `realOffseasonMovesInto` (`market.ts:1257`) derives the moves from the
   annual career cards (a player whose 2027 card is at another org than his 2026 card; no card in
   2026 = no known move), `seedOpeningMoves` locks them before day one's AI pass
   (`careerFlow.ts:639`), `announceOpeningMoves` puts them on the wire and in the feed after it
   (`careerFlow.ts:653`), and `emitWindowReport` walks back to the window's own first week
   (`careerFlow.ts:2638`).
4. **The instant buy.** `signPlayerFlow` paid the asking fee and signed in one call for any player
   under contract. **Fix:** `signingPlanFor` refuses a player under contract without a fee his org
   agreed to (`feeOfferFirst`, `careerFlow.ts:6065`) and pays the agreed fee; the offer itself is
   `sendFeeOfferFlow` / `rollFeeOffers` (`careerFlow.ts:6910`, `:6966`) on the arithmetic in
   `src/engine/career/transferList.ts:378–455`.

## What changed

- **Engine** `transferList.ts`: the fee offer's pure arithmetic (`feeOfferReserveFor`,
  `feeOfferDaysFor`, `feeOfferAnswerDayFor`, `feeOfferResolveDayFor`, `feeOfferVerdictFor`,
  `feeOfferOutlookFor`, `feeOfferBounds`, `clampFeeOffer`), every roll from the seeded streams.
  `market.ts`: `overallDeltaForMove`, `overallAfterMoveOf`, `realOffseasonMovesInto`,
  `openingHeadlinesOf`, `openingLockedIds`. `seatSwap.ts`: the delta on a takeover's leavers.
  `types.ts`: `FeeOffer`; `CareerSave.feeOffers?` and `CareerSave.openingLocks?` (optional,
  additive; `persistContract` green).
- **Config** `CAREER_TRANSFER.feeOffer` and `CAREER_TRANSFER.openingMoves` (`balance.ts:3383`).
- **Store** `careerFlow.ts` (every edit marked `rc4 F4`): the fee offer section, the signing's
  gate and fee, `agreedLate` (an agreed deal completes after the close), `acceptBidFlow` /
  `declineBidFlow` routing for fee offers, the AI's locked ids (opening movers and the players the
  manager has an offer for), the opening moves, `keepInWorld`, the window report's span.
  `careerDecisions.ts`: answered offers ride the "bid" kind. `careerStore.ts`: `sendFeeOffer`,
  `withdrawFeeOffer`, `acceptFeeCounter`. Bots (`careerArcBot.ts`, `auditHumanBot.ts`): offers at
  100 %, signed on the answer, and a player the market would refuse today ("Just signed", no tries
  left, too dear) is passed over for the next one (R409). `careerFeeOffersForTests.ts` (new, test support only):
  `agreeFeeForTests` for suites that bought players under contract in one call.
- **UI** `MarketScreen.tsx` (card footer and lock badge, sheet, Deals), new `market/FeeOfferPanel.tsx`,
  `market/FeeOffersList.tsx`, `market/FeeOfferCard.tsx`; `hub/DecisionBlock.tsx` (the HQ card),
  `SaleConsequences.tsx` (overall at the buyer), `news/newsView.ts` and `newsText.ts`,
  `engine/career/communications.ts` (the opening lines stay in the feed).
- **Copy** a new group `rc4Offers` (`copy.career.rc4Offers.en.ts` / `.pt.ts`, spread into the
  career copy in one line each), placed in tier T2 of `src/content/fr/tiers.ts` (English until
  translated).

## Decisions (R397–R410, for ROAD-TO-WORLDS-DECISIONS)

- **R397, sem compra instantânea:** todo jogador com contrato é comprado em duas etapas: primeiro uma proposta de passe ao clube dele, respondida em dias (aceita, contraproposta ou recusa); depois os termos dele no negociador de sempre, sobre o passe acertado. Agente livre continua assinando na hora (não há passe), e a troca (R135) continua sendo a própria proposta. `CAREER_TRANSFER.feeOffer.enabled` false volta à compra do rc.3.
- **R398, o prazo da resposta:** sorteado pela semente da carreira conforme a fração do valor pedido: 100 % ou mais responde no dia seguinte (nunca na hora); de 90 % a 100 %, em 1 a 2 dias; abaixo de 90 %, em 1 a 3 dias. Nunca passa do fechamento da janela; uma proposta feita no último dia é respondida quando o dia vira. A ficha mostra a faixa de dias, não o dia sorteado; depois de enviada, a lista mostra a data da resposta.
- **R399, a resposta do clube:** cada clube tem um piso por jogador e por janela, sorteado entre 80 % e 100 % do valor pedido (o mesmo piso para uma segunda proposta na mesma janela). No piso ou acima: aceita. Até 12 pontos abaixo do piso: contraproposta no piso mais metade do caminho até o pedido (arredondada para cima em $50). Mais baixo: recusa. O técnico vê a expectativa pela faixa do piso, nunca o piso. A proposta vai de 60 % a 120 % do pedido.
- **R400, a ordem e o dinheiro:** passe primeiro, termos depois. Nada fica reservado enquanto a proposta espera: o dinheiro é conferido ao enviar (o passe precisa caber acima da linha do patrocinador), ao aceitar uma contraproposta e de novo ao assinar (passe, luvas e rescisão, como sempre). Uma reserva escondida mexeria no saldo sem aparecer no extrato, e o técnico pode ter até três propostas abertas.
- **R401, os limites:** no máximo três propostas abertas, uma por jogador, e três tentativas por jogador em cada janela (a recusa diz quantas restam). Um jogador com proposta do técnico fica fora das janelas da IA até a resposta e enquanto o acordo estiver de pé.
- **R402, o último dia, depois do fechamento e o relógio:** a proposta feita no último dia da janela é respondida quando o dia vira, e o acordo aceito se conclui mesmo com a janela fechada. Uma resposta (acordo ou contraproposta) segura o relógio como uma oferta recebida (R110, sem "Depois"): o técnico acerta os termos, aceita o preço ou desiste antes de avançar. Durante um evento em andamento o elenco está travado, então o acordo não segura o relógio até o evento acabar. Uma contraproposta perto do fim da janela vale como as outras: aceita no dia, os termos podem ser feitos no mesmo dia, mesmo que seja o dia seguinte ao fechamento.
- **R403, as respostas na caixa de entrada:** cada resposta (aceita, contraproposta, recusa, caducou, caiu porque ele saiu do clube) é uma mensagem do agente, categoria Transferência, com link para Mercado › Negócios. A HQ mostra o card do acordo (aceitar a contraproposta, acertar os termos, desistir). A integração com o card de caixa de entrada do F3 fica com o integrador.
- **R404, o overall não muda quando o jogador troca de clube:** quem sai do elenco (venda, troca, dispensa, fim de contrato) chega ao novo clube com o overall que tinha no elenco, incluindo a fração do treino. Antes o mundo lia a carta anual dele mais um ajuste parado em zero: Atomic, 84 no elenco, aparecia com 93 na M80. A confirmação da venda e a ficha da oferta mostram o overall que o comprador vai ver.
- **R405, a janela de abertura de 2027 mostra os movimentos reais:** um takeover em 2027 abre com os movimentos reais de 2026 para 2027 no histórico da janela, tirados das cartas anuais (nunca à mão), os melhores no topo, acima das contratações da IA no dia 1. O feed abre com o total e três manchetes: primeiro as do clube do técnico, depois as da região dele, depois o resto. Jogador de 2027 sem carta em 2026 não tem movimento conhecido e fica de fora.
- **R406, "Recém-contratado" até a janela de inverno:** todo jogador que trocou de time na pré-temporada de 2027 fica travado para o técnico e para a IA até a janela 1 (inverno). Vale para o takeover de 2027 e para a carreira fundada que chega a 2027 (as transferências da IA no dia 1, que realizam esses mesmos movimentos pela passagem de âncora). A trava fica no save, fora do histórico de 150 linhas.
- **R407, o card do mercado:** para jogador com contrato, o número principal é o passe ao clube dele; o salário vem em segundo, e o rodapé leva o clube e a etiqueta da proposta (Proposta enviada, Contraproposta, Passe acertado). A grade não muda.
- **R408, a venda mostra o overall no comprador:** a confirmação de uma venda ou troca traz a linha "Overall dele na M80: 84", o mesmo número que o mundo vai ler.
- **R409, os bots de teste fazem proposta:** os bots de simulação (arc e audit) oferecem 100 % do pedido (sempre aceita no dia seguinte) e assinam na resposta, com o titular planejado saindo no mesmo movimento; vaga vazia e ausência são cobertas por agentes livres (assinam na hora); um negócio por vez. O bot pula o jogador que o mercado não aceitaria hoje (Recém-contratado, sem tentativas, caro demais) e vai para o próximo da lista, como a etiqueta do Mercado manda; sem isso ele travava a janela de abertura de 2027 tentando os mesmos titulares travados. Os números das simulações mudam por isso (ver Testes).
- **R410, o relatório da janela cobre a janela inteira:** o relatório do fechamento lia duas semanas fixas e perdia a primeira semana das janelas de três semanas do clube (W1 e W10), com os movimentos de abertura e o passe da IA no dia 1. Agora volta até a primeira semana da própria janela.

## DESIGN-DECISIONS (#344–#347)

- **#344 The offer sheet opens on the fee.** For a player under contract, the sheet's first block is the fee to his club: the asking fee as a fact row, the offer in display type (30 px, bold) with its share, a range slider (60 to 120 % of the ask, 1 % notches, a 44 px touch target), the outlook in its tone (good, ink, orange, bad), the answer's day range, the tries left and "nothing is held", the balance after, one primary "Send offer". Once sent, the block becomes the offer's status with one primary action (accept the counter) and a ghost (withdraw, walk away). The negotiator appears only once the fee is agreed, on that fee.
- **#345 The market card leads with the fee.** Under contract, the footer's first line is the kicker "Fee" and the fee in display type (15 px, semibold), the wage at the right in sub ink; the second line is the club's mark and name, then the offer tag. Free agents keep rc.3's footer. No new card size. On a locked card under contract ("Just signed", a reputation or pull lock) the lock badge sits at the card's foot, at the end of the club's row, instead of its middle, so the fee and the club's mark stay readable under the dimming.
- **#346 Deals opens with "Your offers"; HQ gets a fee card.** The Deals tab's first panel lists the offers out (n of 3) in the deal-row layout (title, tag, club, the date or "your answer is due", the fee as the figure) with the one action each status allows. The Deals tab's count includes answered offers. HQ's decision block places `FeeOfferCard` in NowBid's layout: kicker and tag, the club's mark (lg), the player, the club with its stars, the status line, a primary action (accept the counter, or "Agree his terms" to Market › Deals) and "Walk away"; the block's own row below says the clock waits.
- **#347 The sale confirm says the overall at the buyer.** `SaleConsequences` adds one fact row, "His overall at M80: 84", for a squad player going to an org, read from the same delta the move writes.

## Tests and probes

**New suites.** `src/store/rc4F4.feeOffers.test.ts` (the arithmetic: answer days, the verdict
against the floor, the floor per player and window, the slider's bounds and the outlook; the
flows: no instant buy, an offer at the ask from send to signing with nothing held, a counter
taken and a refusal with the tries left, one offer per player and the caps, the window's last
day and the deal after the close, the R110 hold and its event exception, walking away, a
player who left his org) and `src/store/rc4F4.market.test.ts` (R404 on a sale and a release,
nothing written when the world already agrees; R405–R406 on a 2027 takeover, the headline
order, the locks window by window, a 2026 takeover reaching 2027, which is the path a founded
club takes; R410's report on the opening window). `src/store/careerFeeOffersForTests.ts` gives
older suites an agreed fee (`agreeFeeForTests`).

**Runs** (all through `heavy.sh`, vitest by file, `--testTimeout` 60–120 s):

- 34 suites that sign players or answer decisions (606 tests): 4 failures, all suites that
  bought a player under contract in one call (`careerDev02` ×2, `careerLoan`,
  `careerRc37Market`). Fixed with `agreeFeeForTests`, then green.
- 76 more suites that create careers or move the clock, the goldens included (580 tests): 3
  failures. `balanceVersion` fails as expected (balance.ts changed, the version is not mine to
  bump). Two goldens moved and were refreshed, each explained by switching F4's parts off on
  the branch (scratch probe, deleted):
  - `endlessFlagOff` NA:9100 moves only through R404 (the fee offers and the opening moves change
    nothing there). Natto, sold on day 150, reads his squad overall at the buyer and APAC's
    results follow. R404 off gives back the old digests. SAM:17019 does not move.
  - `clubEra.pyramid.flow`'s rc.2 golden (a 2027 SAM takeover) moves through all three:
    5a761cc4 with F4, fe601015 without the fee offers, c2a16412 without the opening moves too,
    and rc.2's own 2b9ace70 with R404 off as well. The R274 rule holds.
- After the bots learned to pass over a player the market refuses (R409): every suite that plays
  the bots, plus mine (28 files, 224 tests) green; the refreshed goldens did not move again.
- R410's test, added last, green with the rest of `rc4F4.market.test.ts` (9 tests).
- The other 248 test files (the rest of the full suite, on the final code): 204 files and 2,629
  tests green, 44 files skipped (probes behind their flags).
- `tsc --noEmit` clean. eslint on the 32 touched files: 0 errors, 4 warnings that are not mine
  (unused `p` in `clubLeagueSeat` / `clubChallengerSeat`, `copy.career.en.ts:2278/2280`,
  `copy.career.pt.ts:2252/2254`, from 09303f5a3).
- Soft-lock probe (`P1_SOFT=1`, every staging flag): 2027 takeovers NA, EU, SAM × autopilot,
  tuned, 3 seasons, and founded clubs NA, SAM (tuned) for 7 seasons, into 2027: 0 findings.

**Before / after** (arc bot, tuned, Normal; "before" is `644e86bd`):

| Career | Season | Before: rank, titles, rating, signings, fees paid / in | After |
|---|---|---|---|
| Founded NA 9100, SAM 17019 (classic) | 3 seasons | | identical |
| Founded EU 9101 (classic) | S0, S1 | | identical |
| | S2 | 19th, 0, 79.9, 2, $0 / $27.5k | 18th, 0, 80.9, 2, $0 / $39.8k |
| KC 2027 takeover (club era) | 2027 | 10th, 5, 80.5, 5 (1 star), $95k / $838k | 12th, 3, 80.9, 5, $219k / $793k |
| | 2028 | 10th, 1, 85.3, 7 (2 stars), $1.34M / $2.61M | 17th, 1, 85.9, 3, $0 / $305k |
| NRG 2027 takeover (club era) | 2027 | 12th, 2, 89.3, 2, $177k / $866k | 12th, 3, 89.0, 3, $119k / $864k |
| | 2028 | 11th, 2, 89.9, 2, $379k / $654k | 16th, 1, 88.3, 3, $239k / $859k |

A founded club buys nobody under contract in its first three seasons, so only R404 can touch
it (EU's season 2). In the takeovers the team's rating at the season's end moves by less than
2 points either way; the bot trades less in 2028 (each offer takes a day, one deal at a time,
the 2027 movers locked in the opening window) and the results follow the world (titles 5 → 3
and 2 → 3 in 2027). No soft lock in any run.

## Screenshots

In `docs/club-era/rc4/shots/` (JPEG, 17–56 KB), from the dev server with every staging flag on.
Karmine Corp's 2027 takeover (EU, seed 2027, the board's mandate acknowledged) unless noted;
the fixtures were written by a scratch probe, deleted.

- `F4-1280-hq-opening`, `F4-375-hq-opening`: day one. The newsroom leads with the club's own
  real moves (Atow. and Vatira to Gentle Mates, M0nkey M00n in from Twisted Minds), then "72
  players changed teams"; the lead says Atow. is "Just signed" until the winter window. The
  window panel lists the real moves ("Show all 123 moves").
- `F4-1280-market-cards`, `F4-375-market-cards`: Under contract. "Fee" leads, the wage sits at
  the right, the club's row below; on a locked card the badge sits at the foot, the fee readable.
- `F4-1280-market-just-signed`: further down the same list: "Just signed" on 2027 movers (Oski,
  Joreuz, archie, juicy), the club still readable, and Seikoo open with his fee.
- `F4-1280-offer-compose`, `F4-375-offer-compose`: the offer sheet at 100 % of the ask: "They
  will accept", "Answer in 1 day", the offers left, nothing held while he waits, the balance
  after, Send offer; a trade is still offered below.
- `F4-1280-deals-waiting`: My deals after sending: "Offer sent", "Answer by Oct 14", Withdraw.
- `F4-1280-hq-answered`, `F4-375-hq-answered`: the next day, HQ's decision block: "Fee agreed",
  "Geekay Esports accepted $843,750. Now agree his terms.", Agree his terms / Walk away, "Last
  day to answer. The clock waits.", the countered offer under "Also".
- `F4-1280-hq-countered`: that morning's other answer: Manchester City Esports want $159,850 for
  TempoH (offered $141,700): Accept $160k / Walk away.
- `F4-1280-deals-answered`, `F4-375-deals-answered`: My deals with both answers, "2 of 3".
- `F4-1280-terms`: Agree his terms: the contract sheet on the agreed fee.
- `F4-1280-sale-confirm`: a bid for M0nkey M00n: the confirm shows "His overall at Gentle Mates"
  (92), the overall his new squad will carry.
- `F4-1280-founded-market`: a founded club on day one (Orbit Club, SAM, seed 4404): Under
  contract with the fee lead and the reputation locks at the foot.

## Not done or not verified

- **French.** `rc4Offers` sits in tier T2 of `src/content/fr/tiers.ts` and reads in English in a
  French game until it is translated (the next `FR_REPORT=1` catch-up).
- **F3's inbox card.** The answers are mail items (kind `offer`, from the agent, category
  Transfer, link `/career/market#deals`) and HQ shows `FeeOfferCard` inside `DecisionBlock`.
  Moving them into F3's card is the integrator's step.
- **A founded club reaching 2027** takes the same path as the 2026 takeover in
  `rc4F4.market.test.ts`, and the soft-lock run played two of them into 2027. Not played in the
  browser.
- **Two rules without their own test:** the AI leaving a player alone while the manager's offer
  is out (R401, one line in the Monday pass's locked ids) and R404 on an expiring contract (the
  same write at the rollover, read against the next season's card).
- **Bots offer the ask only (R409).** Offers below the ask (counter, refusal, a second try) are
  covered by `rc4F4.feeOffers.test.ts`, not by the simulation bots.
- **Not measured:** win rates by difficulty (`difficulty.matrix`) and the challenge seeds. F4
  changes no match or rating number; the founded careers above show what moves.

## Seen, not mine

- A trade (R135) answered during an event in progress holds the clock like a bid, but a signing is
  `rosterLocked` during the event, so the only way on is to refuse it. Fee offers do not hold during
  an event (R402); trades may want the same rule (`tradeDecisionsOf`, `src/store/careerDecisions.ts:295`).
- The dataset's 2027 team named "1" (root cause 2). It shows in the Karmine Corp fixture too:
  "AYYJAYY finds a home at 1".

## Questions for Miguel

1. **The team named "1" (2027, NA).** Is "1" its real name, or should the dataset carry a
   display name (`data-sources/teams.md:4675`)? Today the feed says "kofyr finds a home at 1".
2. **An answered deal holds the clock (R402).** Rocket Draft has no "Later" for bids (R110), so an
   accepted or countered fee waits on HQ until you agree his terms, take the price or walk away.
   Keep it that way, or should a deal wait in Deals until its last day (the clock moving)?
3. **The club's floor (R399):** drawn between 80 % and 100 % of the ask, a counter up to 12 points
   below it, the counter at the floor plus half the way to the ask. Are those the numbers, and is
   60 % to 120 % the right range for the slider?
4. **Players new in 2027 with no 2026 card** have no known move, so they are not on the opening
   wire and not "Just signed" (R405). Lock them too (they are new signings for their teams), or
   keep the rule to real moves?
5. **The three opening headlines** go to your club's moves first, then your region's, then the
   biggest names. Is that the order you want on day one?
