# rc4 F3 — One decision system and the inbox

Front F3 of v2.3.0-rc.4, branch `club-era/rc4-f3-decisions` (from `644e86bd`). Spec:
`docs/club-era/RC4-SPEC.md` §F3. Decisions R383–R396, DESIGN-DECISIONS #339–#343.

## What Miguel will see

- **HQ has one decision card.** Whatever the manager owes (a weekly insert, a player's talk, a
  media day, a 1v1 / 2v2 invite, a bid, a trade proposal) shows in the HQ main card's decision area
  with the same anatomy: who or what it is about (player face or org / event mark, mood, tier),
  one line of context, the lead figure on the right (fee, prize pool, cash), and two to four
  options side by side. Each option lists what it gains (green ring with a plus) and what it costs
  (red ring with a minus) in plain words: mood, money, reputation, chemistry, practice weeks,
  promises, load. The option the staff pick when nobody answers carries the tag "If you do not
  answer", and the card's foot says when that happens (`No answer by <date>: the staff answer
  "Earn it"`, or `... it lapses as declined` for a media day) or "The clock waits for your
  answer." when it holds. One click on an option answers it in place; a bid or a trade still opens
  the Market's confirm before it commits.
- **"+N more"** under the card pages through the rest of the queue; "Back to the first" returns.
  Kinds that keep their own body (the coach's training proposal, the sponsor pop-up, the board
  plan, the post sheet, the contract review and short-squad stops, the event and Sunday cards of
  F1) page in the same place.
- **The inbox announces every new decision.** Each one arrives as an email with its category's
  icon and colour and an "Answer in HQ" button that opens HQ with that decision in the card. When
  it is answered the email says "Answered" (a talk's and a media day's mail also name the answer
  or the outcome; the others say "You answered this one."); when it lapses, "Lapsed". "Reply needed" now counts only decisions still waiting (it used to follow the mail's
  type and stayed forever).
- **The inbox has twelve categories**, one icon and one colour each: Locker room, Events, League,
  Transfers, Contracts, Sponsors, Media and fans, Finances, Board, Staff, Unlocked, Club. The
  filter row shows the categories present plus "Reply needed (N)". The HQ inbox teaser uses the
  same icons.
- **Squad and the locker room route to HQ.** A player's mood sheet shows "Waiting for your
  answer", the talk's title and its last day, and "Answer in HQ". HQ's locker strip only lists
  minutes promises at risk (it used to list talks and link to a section no screen rendered).
- **Fewer duplicate situations.** With the locker room on, the "A starter asks for a lighter
  week" insert no longer rolls (the locker room's load talk is that situation); with media days on,
  the "Media day" insert no longer rolls (the media day offer is that situation). A player asking
  to play a 1v1 / 2v2 cup and the cup's invite are one card: "Enter with <player>", "Enter with
  another lineup", "Pass".

## Inventory: every source of a choice

Before = HEAD `644e86bd`. "Mail" = what reached the inbox before F3.

### The queue (`store/careerDecisions.ts`)

| Kind | Trigger | Options | Effects | Before F3: shown / answered | After F3 |
|---|---|---|---|---|---|
| event | today's matchday, an event in progress, the Saturday pause | play / continue | the event | HQ main card (F1) | unchanged (F1 owns the adapter) |
| sunday | Saturday evening before the user's Sunday | start, optional briefing | briefing | HQ (F1) | unchanged (F1) |
| seasonReview | season end | open the review | rollover | HQ stop → review screen | unchanged; pages in the card |
| notice | money notice / credit offer (front H) | acknowledge (accept credit) | money | HQ modal | unchanged, not mailed (it is the notice itself) |
| contractReview | rollover with players leaving | review contracts | renewals | HQ stop → Contracts | + own mail `decision_contractReview` (Contracts) |
| squadShort | under 3 players on the eve / day of an event | go to Squad / Market | event entry | HQ stop | + own mail `decision_squadShort` (Locker room) |
| insert | 14 % a week, Tue–Thu (`CAREER_INSERTS`) | 2 (catalogue below) | money, reputation, chemistry, practice weeks | HQ only, two buttons, no mail | DecisionCard + own mail `decision_insert`, category by subject |
| invite | a fresh unofficial (1v1 / 2v2 / community) invite | accept / pass | the cup's prize pool, a matchday | HQ card; the player's "side" ask separately in the inbox | DecisionCard; with a side ask: with him / without him / pass (R386) + mail |
| training | the coach's period proposal (front E) | approve / adjust | training plan | HQ bespoke card, no mail | body kept + own mail `decision_training` (Staff) |
| bid | incoming bid for a squad player; a trade proposal | accept / decline / later | fee, the player leaves | HQ card and the Market screen; bid mail | DecisionCard (fee figure, blockbuster / emergency / listed tags); bid mail stamped |
| sponsor | sponsor offers | pick a deal / later | weekly income | HQ pop-up; offer mail | body kept; mail stamped |
| follow | an event the user is out of | watch / results / skip | none | HQ | unchanged, not mailed (no choice owed) |
| board | pre-season package; job after a dismissal | pick | mandate | HQ plan table; board mail | body kept; mail stamped |
| post | the offer to post after a big moment | post / skip | followers | HQ sheet, no mail | body kept + own mail `decision_post` (Media and fans) |
| **talk** (new) | a locker-room talk is open | 2–3 (topics below) | mood, promises, load, lineup | **inbox reader only**; never in HQ | DecisionCard; mail stamped; never holds |
| **media** (new) | a media day offer is open | accept / decline | cash, the player away 2–4 days | **inbox reader only** | DecisionCard (cash figure); mail stamped; never holds |

### The weekly inserts (`data/career/inserts.ts`)

| Insert | Requires | Option a | Option b | Category after F3 |
|---|---|---|---|---|
| ins-5050-showmatch | — | +money 1,500, +1 rep, −0.3 wk | nothing | Events |
| ins-duds-showmatch | — | +money 1,200, +chem 0.05, −0.3 wk | nothing | Events |
| ins-showmatch | — | +money 1,500, +chem 0.05, −0.3 wk | nothing | Events |
| ins-charity-cup | — | +2 rep, −500 | nothing | Events |
| ins-pc-dies | — | −800 | −0.4 wk | Finances |
| ins-fan-meetup | rep 15 | +1 rep, −300 | nothing | Media and fans |
| ins-media-day | rep 25 | +1 rep, −0.3 wk | nothing | **merged into media days (R391)** |
| ins-sponsor-content | sponsor | +1,200, −0.4 wk | nothing | Sponsors |
| ins-sponsor-jersey | sponsor | +900, +1 rep, −0.2 wk | nothing | Sponsors |
| ins-rest-request | — | −0.3 wk, +chem 0.05 | +0.2 wk | **merged into the load talk (R390)** |
| ins-lan-bootcamp | balance 2,000 | −1,500, +0.6 wk, +chem 0.1 | nothing | Staff |
| ins-coach-clinic | coach | −400, +0.5 wk | nothing | Staff |

Before F3 every insert was HQ-only with two bare buttons; nothing reached the inbox.

### The locker room's talks (`engine/career/lockerRoom.ts`)

| Topic | Trigger | Answers (neutral = staff answer on the day) | Before F3 | After F3 |
|---|---|---|---|---|
| bench | Nth event on the bench in a row while he expects to start (:631) | promise minutes / earn it (neutral) / blunt | inbox reader | HQ card |
| bid | a bid for him refused, no stay promise (:585) | promise stay / promise minutes / focus (neutral) | inbox reader | HQ card |
| request | mood under the bar for N weeks, off cooldown (:688) | sell / promise minutes / refuse (neutral) | inbox reader | HQ card |
| load | high load on a heavy workload (:744) | lighten / keep the load (neutral) | inbox reader | HQ card; now also the rest request (R390) |
| more | good mood, form ≥ 0, no load, normal / light workload, a roll (:754) | push him / hold back (neutral) | inbox reader | HQ card |
| side | a 1v1 / 2v2 cup surfaced, a roll (:768) | enter him / pass the cup (neutral) | inbox reader, apart from the invite | folded into the invite's card (R386) |
| start | the next official event is `regional`, a reserve sat out, a roll (:786) | start him / not yet (neutral) | inbox reader | HQ card |

### Emails that carried a choice

| Email | Before F3 | After F3 |
|---|---|---|
| `lockerTalk_*` | answered with buttons inside the reader (`LockerTalkAnswers`) | "Answer in HQ"; then Answered / Lapsed with the answer given |
| `mediaOffer` | answered inside the reader (`MediaOfferAnswers`); body said to answer here | "Answer in HQ"; body says "Answer in HQ by …" |
| bid / trade mails | read-only; answered in HQ or Market | stamped, "Answer in HQ" |
| sponsor offers | read-only; HQ pop-up | stamped |
| board mails | read-only; HQ | stamped |
| club prep entries (`ClubPrepCard` focus, `ClubSeriesEntryCard` enter / withdraw) | HQ club-week cards (F1), outside the queue, no mail | **left with F1** (R396) |
| money notice / credit offer | HQ modal | unchanged (not a queue decision the inbox should duplicate) |

## Duplicates found and merged

1. **Rest request insert ↔ locker load talk.** `data/career/inserts.ts:73` rolled "a starter asks
   for a lighter week" at random; `engine/career/lockerRoom.ts:744` opens the load talk when a
   player is actually tired on a heavy workload. Same situation, two triggers, two effect sets.
   Merged into the load talk while `FEATURES.lockerRoom` is on (`InsertDef.mergedInto`,
   `engine/career/inserts.ts` `insertMerged`). The insert's own effects (a: −0.3 wk, +0.05 chem;
   b: +0.2 wk) are dropped with it; the talk keeps its own (light load until the block ends).
   Recorded as R390.
2. **Media day insert ↔ media days.** `data/career/inserts.ts:59` (+1 rep, −0.3 wk) vs the media
   day offer (`engine/career/mediaDays.ts`, cash for a named player's days away). Merged into media
   days while `FEATURES.mediaDays` is on. R391.
3. **1v1 / 2v2 side ask ↔ the invite.** `lockerRoom.ts:768` opened a talk "let me play this cup"
   for the same cup the queue's `invite` asked about: two decisions, answerable in contradiction
   (enter him in the inbox, pass the invite in HQ). One card now (`sideTalkOfInvite`). R386.

The insert pick still rolls 14 % a week; the merged inserts' weight goes to the rest of the pool
(the same number of inserts a season, more of the others). With the flags off (dev, tests,
fixed-seed batteries) nothing changes: the merged inserts still roll.

Judged distinct and kept: the bench talk and the start ask (one is a complaint after N benches,
the other a request before a regional, with a cooldown between them); the showmatch inserts and
the cup invites (an afternoon friendly vs an entered event); the LAN bootcamp insert and the
toolbox bootcamp (one-off vs a training choice); the coach clinic and the coach's training
proposal; the fan meetup and the post offer.

## Root causes (HEAD `644e86bd`)

- **Four answer surfaces for one queue.** Talks were answered inside the mail reader
  (`components/career/screens/NewsScreen.tsx:323` `LockerTalkAnswers`), media offers too
  (`NewsScreen.tsx:324` `MediaOfferAnswers`), the queue kinds in HQ (`DecisionBlock.tsx`), and a
  third talk widget (`LockerTalk`) lived in `LockerRoomBlock.tsx`, which no screen mounted: HQ's
  `NowLocker.tsx:51,65` linked to `/career/squad#locker-room`, an anchor that only existed in that
  unmounted block (`LockerRoomBlock.tsx:48`).
- **Talks and media offers were not decisions.** `store/careerDecisions.ts:47-61` (`DecisionKind`)
  had no talk or media kind, so HQ never showed them and its count missed them.
- **"Reply needed" by mail type, not by state.** `components/career/news/newsView.ts:202-203`
  (`mailNeedsReply`) matched `REPLY_KEYS`: an answered or lapsed talk kept "Reply needed" and the
  filter count forever.
- **Most decisions never reached the inbox.** Inserts, invites, the training proposal, the post
  offer, the short-squad and contract-review stops had no mail at all.
- **An inbox where everything looks alike.** One icon per `MailKind`
  (`engine/career/types.ts:1585`, six kinds) through `MailKindIcon`
  (`NewsScreen.tsx:269,302`, `HubScreen.tsx:194`), and most mail is kind `club`: same icon, same
  colour for a locker talk, a league table, a media offer and a board note.
- **Duplicates** as listed above.

## What changed (files)

New:
- `src/components/career/hub/decisionCards.ts` — the decision card model and one adapter per
  source (insert, talk, media, invite with its side ask, bid, trade); `decisionCardOf`.
- `src/components/career/hub/DecisionCard.tsx` — the card (subject mark, kicker with category
  icon / mood / tier / tags, title, figure, options grid with gains / costs, lapse line, links).
- `src/store/decisionInbox.ts` — `decisionMailAfter` (runs after every store write: stamps the
  source mail or delivers the decision's own mail, marks answered / lapsed), `decisionHrefOf`,
  `decisionIdOfHash`, `decisionIdForTalk`, `mailDecisionOf`, `waitingDecisionIdsOf`.
- `src/components/career/news/mailCategory.ts` — the one category map (icon + tone per category,
  by key, prefix, decision kind, insert, sender, kind); `MailCategoryIcon.tsx`.
- `src/content/copy.career.decisions.en.ts` / `.pt.ts` — the `rc4Decisions` group.
- Tests: `mailCategory.test.ts`, `decisionInbox.test.ts`, `decisionCards.test.ts`,
  `careerDecisions.rc4.test.ts`, `inboxVariety.probe.test.ts` (opt-in probe).

Changed:
- `src/store/careerDecisions.ts` (shared, `// rc4 F3`) — kinds `talk` and `media`,
  `talkDecisionsOf`, `mediaDecisionsOf`, `sideTalkOfInvite`, `talkLastDayOf`; order group 5.
- `src/store/careerStore.ts` (shared) — `decisionMailAfter` after `mediaDaysAfter` in `withSave`
  and `withResult`.
- `src/components/career/hub/DecisionBlock.tsx` — renders the DecisionCard, answers talk / media /
  invite / bid / trade in place, "+N more" / "Back to the first", `#decision=` focus. A card paged
  to that does not hold (talk, media, invite) keeps the clock's Play / Skip / +1 day under it only
  while nothing else in the queue holds the clock (the screenshot run showed Play under the media
  day while the weekly insert held the day: a button that does nothing, since `advanceDayFlow`
  returns the same day; rc.9's chips already had it for an invite).
- `src/components/career/screens/NewsScreen.tsx` — category filters, Reply needed by state,
  Answered / Lapsed tags, "Answer in HQ", outcome line; the in-reader answer widgets removed.
- `src/components/career/news/newsText.ts`, `newsView.ts` — titles / bodies of decision mails,
  category labels, `mailNeedsReply` by state.
- `src/components/career/screens/HubScreen.tsx` (shared) — inbox teaser icons by category.
- `src/components/career/locker/NowLocker.tsx` (at-risk promises only), `PlayerMoodSheet.tsx`
  (waiting request → "Answer in HQ"), `lockerUi.tsx` (dead hook removed).
- `src/data/career/inserts.ts`, `src/engine/career/inserts.ts` — `mergedInto`, `insertMerged`.
- Copy: `copy.career.en.ts` / `.pt.ts` (group wiring), `copy.career.media.*` and
  `copy.career.locker.*` (bodies now point to HQ), `src/content/fr/tiers.ts` (the new group's tier).
- `src/store/careerClockForTests.ts` (test support, `// rc4 F3`) — the stuck bound of
  `stepDayForTests` (see Tests).

Removed: `LockerRoomBlock.tsx`, `LockerTalk.tsx`, `LockerTalkAnswers.tsx`,
`MediaOfferAnswers.tsx`, `MailKindIcon.tsx`.

No save field was added (the mail stamps live in the existing `params` record), so the persist
contract is untouched. No balance value changed (`BALANCE_VERSION` untouched). Results move only
with the staging flags on, and only through the insert pool (R390, R391): with the flags off the
merged inserts still roll, the talk and media decisions are empty, and the decision mail runs in
the store, not in the flows the golden tests drive, so flag-off careers are byte for byte what
they were (the hash suites below pass unchanged).

## Decisions (R383–R396)

- **R383, uma decisão, um cartão:** toda escolha que o técnico deve vira um cartão com o mesmo
  desenho: de quem ou do que se trata, uma linha de contexto, de duas a quatro opções lado a lado,
  cada uma com o que ganha (verde) e o que custa (vermelho) em palavras simples, e o que acontece se
  ninguém responder e quando. Um adaptador por fonte (`hub/decisionCards.ts`): insert, conversa do
  vestiário, dia de mídia, convite, proposta por jogador e proposta de troca. As conversas do
  vestiário e as ofertas de dia de mídia entram na fila única (`talk`, `media`); antes só existiam
  na caixa de entrada.
- **R384, responde-se só no HQ:** o cartão de decisão do HQ é o único lugar onde se responde. A
  caixa de entrada, a ficha de humor do jogador (Elenco) e o vestiário mostram o estado e levam ao
  HQ ("Responder no HQ"). Saíram os botões de resposta dentro do e-mail (conversas e mídia). A tela
  de Mercado ainda responde propostas por jogadores: fica para a frente F4, dona do mercado.
- **R385, "+N outras" pagina a fila:** o cartão mostra a decisão do topo; "+N outras" passa para a
  próxima (no fim, volta ao começo) e "Voltar à primeira" retorna. O botão do e-mail abre o HQ com
  aquela decisão no cartão (`/career#decision=<id>`). A ordem da fila não mudou: o que segura o
  relógio vem primeiro; o patrocínio continua abrindo como pop-up.
- **R386, o pedido para jogar a copa 1v1/2v2 é parte do convite:** quando um jogador pede para
  jogar a copa a que o clube foi convidado, é uma decisão só, com três opções: "Entrar com
  <jogador>", "Entrar com outra escalação", "Passar". Antes eram duas (a conversa na caixa de
  entrada e o convite no HQ), e dava para responder uma contradizendo a outra. Os efeitos são os de
  antes: com ele = a resposta "inscrever" da conversa (que já aceitava o convite); com outra
  escalação = "passar a copa" + aceitar; passar = "passar a copa" + recusar.
- **R387, toda decisão nova chega como e-mail:** cada decisão nova também chega à caixa de
  entrada, com o ícone e a cor da sua categoria e o botão "Responder no HQ". Quando a fonte já manda
  um e-mail (conversa, mídia, proposta, patrocínio, diretoria), esse e-mail é marcado com a decisão;
  quando não manda (insert, convite, proposta de treino, oferta de post, elenco curto, revisão de
  contratos), sai um e-mail próprio, do clube ou da comissão. Não viram e-mail as paradas que não
  são escolha: o dia de evento, o domingo, a revisão da temporada, o aviso de dinheiro e
  "acompanhar um evento".
- **R388, "Responder" pelo estado:** a etiqueta "Responder" e o filtro contam só os e-mails cuja
  decisão ainda espera. Respondida, o e-mail mostra "Respondida" e a resposta dada; vencida,
  "Venceu" e o que aconteceu (a resposta da comissão, a oferta recusada). Antes a etiqueta seguia o
  tipo do e-mail e ficava para sempre.
- **R389, cada insert tem assunto:** na caixa de entrada e no cartão o insert leva a categoria do
  que trata: amistosos e copa beneficente em Eventos, PC queimado em Finanças, encontro com fãs em
  Mídia e torcida, conteúdo e camisa do patrocinador em Patrocínio, bootcamp e clínica em Comissão.
- **R390, o pedido de descanso é a conversa de carga:** com o vestiário ligado, o insert "um
  titular pede uma semana mais leve" não sorteia mais; a situação existe uma vez, como a conversa
  de carga do vestiário, que só abre quando o jogador está mesmo cansado numa carga pesada. Os
  efeitos do insert (a: −0,3 semana de treino e +0,05 de química; b: +0,2 semana) saem com ele; a
  conversa mantém os seus (carga leve até o fim do bloco). O sorteio semanal continua em 14 %: o
  peso dele passa para os outros inserts.
- **R391, o dia de mídia é o dos dias de mídia:** com os dias de mídia ligados, o insert "dia de
  mídia" (+1 de reputação, −0,3 semana) não sorteia mais; a situação é a oferta da marca (dinheiro
  pelos dias de um jogador fora), com prazo e recusa automática.
- **R392, categorias da caixa de entrada num mapa só:** doze categorias, cada uma com ícone e cor
  próprios (`news/mailCategory.ts`), e um teste garante que nenhuma repete ícone nem cor: Vestiário,
  Eventos, Liga, Transferências, Contratos, Patrocínio, Mídia e torcida, Finanças, Diretoria,
  Comissão, Desbloqueios, Clube. "Decisão" é um estado (Responder / Respondida / Venceu), não uma
  categoria: uma conversa continua no Vestiário. Não há "Olheiros": promessas e novatos são
  notícia pública, não e-mail.
- **R393, o relógio não muda:** conversas e ofertas de mídia nunca seguram o relógio, como antes.
  O último dia de uma conversa é o dia anterior ao prazo (na manhã do prazo a comissão dá a
  resposta neutra); a oferta de mídia vence recusada depois do prazo. Nada ganha "Depois"
  (`laterKinds` continua vazio).
- **R394, sem telas de resposta mortas:** saíram o bloco do vestiário que nenhuma tela montava
  (`LockerRoomBlock`, com a âncora `#locker-room` para onde o HQ apontava), o widget de conversa e
  os botões de resposta do leitor de e-mail. A faixa do vestiário no HQ (`NowLocker`) lista só as
  promessas de minutos em risco.
- **R395, corpos próprios ficam:** proposta de treino do coach, patrocínio (pop-up), plano da
  diretoria, oferta de post, revisão de contratos, elenco curto e os cartões de evento e domingo
  (F1) mantêm o corpo que já tinham; entram na mesma paginação e no mesmo aviso por e-mail.
- **R396, preparação do clube e inscrição na Series ficam com F1:** o foco da semana
  (`ClubPrepCard`) e a inscrição/desistência da Series (`ClubSeriesEntryCard`) são escolhas fora da
  fila, nos cartões da semana do clube, que são da frente F1. Ficam como estão neste rc; ver
  pergunta 2.

## DESIGN-DECISIONS (#339–#343)

- **#339 The decision card.** Subject mark on the left (player face, or org / event mark), kicker
  (category icon + label, mood, tier, tags), caps title, one context line, the lead figure on the
  right (fee, prize pool, cash; inline under the context on a phone), options as a grid of whole
  tiles (2 → two columns, 3 → three, 4 → two on tablet and four on wide), the foot with the lapse
  line or "The clock waits for your answer." and the card's links. Matches the market's offer
  cards and the series room, not a list of buttons.
- **#340 Gains and costs.** A ringed plus in the good colour and a ringed minus in the bad colour
  before each line, the value in the side's colour, the explanation in `text-sub`; screen readers
  get "Gains" / "Costs". An option with neither says "Nothing changes". The neutral option carries a
  faint caps tag "If you do not answer".
- **#341 The inbox categories.** One map, twelve categories, icon and tone unique per category
  (tested), tones from the default palette next to the theme's own (`text-cyan`,
  `text-orange-bright`, `text-sky-300`, `text-blue-bright`, `text-teal-300`, `text-amber-300`,
  `text-pink-300`, `text-good`, `text-violet-300`, `text-lime-300`, `text-ink`, `text-sub`). Six
  glyphs come from the old `MailKindIcon`, six are new (person, trophy, flag, megaphone, columns,
  clipboard).
- **#342 The inbox row and reader.** Row: category icon, "Category · Sender", the state tag (orange
  "Reply needed", neutral "Answered" / "Lapsed"). Reader: the waiting line and a primary "Answer in
  HQ", or the outcome line once decided; no answer buttons in mail.
- **#343 Routing from Squad and the locker room.** The mood sheet shows the waiting request (title,
  last day) with "Answer in HQ"; HQ's locker strip keeps only promises at risk.

## Tests and probes

New tests:
- `src/components/career/news/mailCategory.test.ts` — no two categories share icon and tone (and
  each is unique on its own), every category has an EN and a PT label, every insert has a
  category, ~26 mail keys land in the expected category, decision mails by kind.
- `src/store/decisionInbox.test.ts` — the insert's own mail opens HQ and turns "answered" when
  answered; a talk's mail is stamped (no second mail), answered and lapsed; a media day's mail is
  stamped; a side ask is one decision with its invite, announced by the talk's mail; an unstamped
  mail never asks; the HQ hash round-trips.
- `src/components/career/hub/decisionCards.test.ts` — in EN and PT, a model for every insert,
  every talk topic, a media day, an invite with and without a side ask, a blockbuster bid: 2–4
  options, no `undefined` / `NaN` / `{param}` holes.
- `src/store/careerDecisions.rc4.test.ts` — a talk never holds and its last day is the day before
  the staff answer; what holds today comes before a talk; a media day stands until its deadline;
  only the two inserts are merged; six seeds × two seasons of rolls never return a merged insert
  while its system is on.
- `src/store/inboxVariety.probe.test.ts` — opt-in probe (`INBOX_PROBE=1`), below.

Runs (vitest through the heavy-job lock, `--testTimeout=30000`):

| Run | Result |
|---|---|
| `tsc --noEmit` | clean |
| flag-off: the 4 new tests, careerDecisions, persistContract, newsView, i18n.fr, hqPolish, careerHq, lockerRoomFlow, mediaDaysFlow, copy.career.locker / media, lockerRoom, mediaDays, launchPolish, rocketStreet, careerRc36_6, careerEco04, careerRace, careerClosed, careerTourChapters (23 files) | 290 passed, 11 skipped (the flag-gated cases) |
| staging flags: the 4 new tests, persistContract, newsView, hqPolish (7 files) | 83 passed |
| flag-off again after the test-clock bound: careerDecisions, careerHq, mediaDaysFlow, lockerRoomFlow, careerDecisions.rc4, decisionInbox | 61 passed, 6 skipped |
| flag-off, every other suite that walks with `stepDayForTests` (23 files: careerFlow, careerV2, careerSunday, careerWeekend, careerSellTrade, careerRace, careerEco02/04, careerLoan, careerRepair, careerTraining ×2, fanFeedFlow ×2, weekendView, careerUi.weekend, …) | 367 passed, 2 skipped |
| whole-save hashes, flag-off: `careerBoard.flagOff`, `clubEra.pyramid.flow` | 6 passed (no hash moved) |
| `eslint` on the touched source files | 0 errors; 6 warnings, all on lines F3 did not touch (`copy.career.en.ts:2278,2280`, `copy.career.pt.ts:2252,2254`, `copy.career.locker.en.ts:146,147`) |
| inbox probe (staging flags), below | passed; no soft lock in either season |
| flag-off, the other 24 suites that import a module F3 changed (careerBoard, careerSponsors, careerMandate, careerOrgEntry, careerOrgMode.round2, careerBal02, careerEco07, careerRtw05, careerRc37Finance, careerV2C1, rc9Org, fanFeedOffer, clubEra.helpers, endless, gala, achievementsList, SalaryNegotiator, clubPyramidView, orgCopy, momentText, sharedPath, …) | 332 passed |
| after the last changes (the insert mail's body, the Play fix in `DecisionBlock.tsx`): `tsc`, `eslint` on every touched file, then mailCategory, decisionInbox, newsView, decisionCards, careerDecisions.rc4, persistContract flag-off and with the staging flags | tsc clean; eslint the same 6 warnings; 66 passed / 10 skipped flag-off, 76 passed with the flags |

**The hour-long run of 07/12 (12:55).** My first flag-on batch also listed suites written for the
flag-off game (`careerDecisions.test.ts`, `careerHq.test.ts`, `lockerRoomFlow`, `mediaDaysFlow`:
they set `FEATURES` themselves and expect it off). With `NEXT_PUBLIC_BOARD=1` a new save starts on
the board's season package, a hold `walkPastForTests` does not answer, so every
`while (save.clock.day < x) save = stepDayForTests(save)` in those two suites
(`careerDecisions.test.ts:267,276,304,387,393,439,446`, `careerHq.test.ts:139,206,208,255,256`)
got the same day back forever: a synchronous loop, which `--testTimeout` cannot stop. Fix:
`stepDayForTests` (`src/store/careerClockForTests.ts`) now throws after 200 calls in a row that
leave the clock where it was, naming the hold. Re-run with the staging flags, the same two suites
now end in 15 s and 7 s with "held by board board" instead of spinning (they are flag-off suites;
their flag-on failures are expected), and every suite that walks with `stepDayForTests` still
passes flag-off (below).

## Inbox variety, a real season

`INBOX_PROBE=1` with the staging flags (`src/store/inboxVariety.probe.test.ts`): the arc bot
("tuned") plays one season of a 2027 takeover (EU, seed 7, a third down the takeover list) and one
of a founded EU club, with the store hooks the bot does not run (media days, decision mail) once a
day. Every mail is collected in arrival order and read newest first, like the inbox. "Before" is
rc.3's look (one icon and tone per `MailKind`) over the mail rc.3 would have sent (no decision
mails); "after" is the category's look over all of it. "Same look" = a mail looks like the one
right above it.

| Season | Mails (decision mails) | Same look as the one above, before → after | Longest run of one look, before → after |
|---|---|---|---|
| 2027 takeover, EU | 67 → 76 (9) | **48.5 %** (32/66) → **18.7 %** (14/75) | 9 → 3 |
| Founded club, EU | 51 → 56 (5) | **38 %** (19/50) → **14.5 %** (8/55) | 7 → 3 |

Mix before (`MailKind`): takeover club 41, finance 19, sponsor 4, offer 3; founded club 26,
finance 19, unlock 3, offer 2, sponsor 1. Mix after (category): takeover Events 22, Finances 20,
Media and fans 8, Sponsors 7, Locker room 6, Board 4, Club 3, Transfers 3, League 3; founded
Finances 20, Events 14, Locker room 8, Unlocked 3, Transfers 2, Sponsors 2, Media and fans 2, Club
2, Board 2, Staff 1. Most stamped mails were already in the inbox (16 and 10 stamped).

What the keys show (for other fronts): `cashWarning` is the single most frequent mail in both
seasons (14 each, about one every other week), then the Series stop wins (10, takeover) and the
missed regionals (9, founded). No `lockerTalk_start` and no `lockerTalk_load` arrived in either
season (the bot's workloads never go heavy; the start ask needs a `regional`-tier event).

## Screenshots

`docs/club-era/rc4/shots/`, taken from `next dev` in headless Chrome with the staging flags. The
save is a bot-played 2027 Karmine Corp takeover (EU, seed 11), day 36 of the season (Mon, Nov 16),
with three decisions queued at once: the weekly insert (it holds the day), a media day for bibbaba
and a "more training" talk from M0nkey M00n. The insert and the talk were set on that day by a
throwaway generator test (not committed); the media day is the game's own. The older "Fans ask
for a meetup" mail reads "Lapsed" because the bot walked past it. The round "N" in a corner is the
dev server's indicator, not the game.

| File | What it shows |
|---|---|
| `F3-hq-top-1280.jpg` | HQ at 1280: the decision card in the main card, "+2 more" and the chips of the other two |
| `F3-hq-card-1-1280.jpg` | The insert: two options side by side, gains / costs, "The clock waits for your answer." |
| `F3-hq-card-2-1280.jpg` | "+2 more" → the media day: the fee as the lead figure, "If you do not answer" on Decline, the lapse line, "Back to the first" |
| `F3-hq-card-3-1280.jpg` | The talk: face, overall, mood, category, the staff's default answer and its date. "Answer in HQ" in the talk's mail opened `/career#decision=talk%3A1` on this same card (3 of 3) |
| `F3-inbox-1280.jpg` | The inbox: category icons and colours, the filter row with "Reply needed (3)", the three decision mails, a lapsed one |
| `F3-inbox-reader-1280.jpg`, `F3-inbox-talk-reader-1280.jpg` | The insert's and the talk's mail open: the situation, then "This decision waits for you in HQ" and "Answer in HQ" |
| `F3-mood-sheet-1280.jpg` | Squad → M0nkey M00n's mood sheet: "Waiting for your answer", the talk, its last day, "Answer in HQ" |
| `F3-hq-after-answer-1280.jpg` | After "Pass" on the insert in place: the media day comes to the front (1 of 2), and with nothing holding the day the clock's controls are back |
| `F3-inbox-after-answer-1280.jpg`, `F3-inbox-answered-reader-1280.jpg` | The insert's mail now "Answered", "Reply needed (2)" |
| `F3-hq-card-1-375.jpg`, `F3-hq-card-2-375.jpg` | The insert and the media day at 375: options stacked, the chips wrap |
| `F3-inbox-375.jpg`, `F3-inbox-reader-375.jpg` | The inbox and the insert's mail at 375 |

The first run of these shots found one bug, fixed before the ones above: paging to the media day
showed Play / Skip / +1 day under it while the insert held the day (see `DecisionBlock.tsx` in
What changed).

## Not done / not verified

- **The Market screen still answers bids** (accept / decline beside the comparison). The spec's
  "no other screen asks" is met everywhere F3 owns; the Market is F4's screen in this rc (R384).
- **Club prep focus and the Series entry stay on F1's club-week cards** (`ClubPrepCard`,
  `ClubSeriesEntryCard`): outside the queue and not mailed (R396).
- **The invite + side-ask card is covered by tests, not by a screenshot.** A club-era week rarely
  has an unofficial invite while no event of the user's is pending (`inviteDecisionOf` needs no
  `pendingEventDef`), so the shot save has none.
- **French:** the `rc4Decisions` group reads in English until a French catch-up (`fr/tiers.ts` has
  its tier); the two bodies F3 reworded (`mediaOffer`, `lockerTalk_bench_0`) become "stale" in
  `FR_REPORT`.
- **The `start` ask** opens only before a `regional`-tier event (`balance.lockerRoom.ts:200`,
  `lockerRoom.ts:697`). In the two probe seasons above none arrived; whether a club-era season can
  offer one at all is not covered by a dedicated test.
- **A decision answered by the same store write that created it** gets no mail (the mail is
  written after the write; by then it is gone). A player always sees a decision before answering
  it, so this only shows in bots.
- **Toasts:** decision mails toast like any new mail (with the HQ link). Not tuned for volume.
- **An answered decision other than a talk or a media day** (insert, invite, bid, training plan,
  sponsor, board) reads "You answered this one." without the answer: the save keeps no record of
  which option the week's insert took (talks and media days do, and their mails name it). Naming it would need the answer stamped on the mail by the
  store's answer actions.
- **No before/after battery for the insert pool.** With every gate open the two merged inserts
  were 5 of 27 weight points (rest request 3, media day 2), so about 1 insert in 5 now rolls as
  another one; at 14 % a week that is under one insert a season, each worth at most ±0.3 practice
  weeks, +1 reputation or a showmatch fee. Estimated, not measured.
- **The whole suite was not run in one go** (one heavy job at a time across the fronts): every
  suite that imports one of F3's changed modules directly was run (about 70 files, table above);
  the other ~280 of the 362 were not run by F3.
- **The soft-lock probe (P1_SOFT)** was not run: talks and media never hold (tested), and the
  insert change only reshuffles which insert rolls. The integrator's pre-staging P1_SOFT run covers
  it.

## Questions for Miguel

1. **R390 / R391, effect totals.** The merged inserts' effects leave with them (rest request: a
   −0.3 wk / +0.05 chem, b +0.2 wk; media day: +1 rep, −0.3 wk); the weekly insert chance is
   unchanged, so their weight goes to the other inserts. OK, or should the load talk's "lighten"
   also carry the old +0.05 chemistry?
2. **Club prep and the Series entry** (F1's cards): should they become decision cards too (one
   more adapter each), or stay as the week's own controls?
3. **Market bids:** keep answering on the Market (it has the comparison), or route the Market's
   bid answers to the HQ card as well (F4)?
4. **The pager:** "+N more" sits beside the chips of the other decisions (rc.9's row). Keep both,
   or only the pager?
5. **Categories:** twelve, with "Club" as the catch-all. Any you want split (for instance results
   as their own "Match" category)?
