# Player Career (carreira de jogador)

Written from scratch on 2026-12-22, redesigned on 2026-12-23 after Miguel's
second design document (GDD v2: chapters, flow, calendar, training, matches,
economy), every screen made again on 2026-12-24, and the days,
ranked and decisions redone on 2026-12-26 (PC55 to PC61, which win over any older line here); PC161 is the latest. It replaces the v2.2 "Pro" attempt (`docs/PRO-SPEC.md`), which he
discarded. This file is the design and the map; numbers live in
`src/config/playerCareer.ts`.

Flag `FEATURES.playerCareer`: on in every build but the playtest since v2.4.0 (kill switch `NEXT_PUBLIC_PLAYER_CAREER=0`).
Route `/player`, key `rocket-draft:player:v1`, three slots.

## In one line

You are 13, it is RLCS X, you are Diamond and nobody knows you. Train, climb to
Champion, meet your trio, win small cups, join a real lineup, sign for a club,
and see how far one player can go.

## Decisions

| # | Decision | Why |
|---|---|---|
| PC1 | Own engine, own world, own save. Nothing of the manager's flow is called. | The world is real rosters per season (2020-21 to 2027), then it evolves by itself. |
| PC2 | Age 13 in RLCS X, one year a season. RLCS from 15. | Two seasons of their own (ranked, trio, cups) before the RLCS. |
| PC3 | A week is 3 blocks and a weekend. A season is 36 weeks. | One tap plays a block, and finishing it turns the page by itself. |
| PC4 | **The time away never moves the calendar.** Only training and ranked go on (Miguel, 23/12). See PC39. | He wants a reason to come back, not a career that plays itself. |
| PC11 | No hidden talent. Overall is the mean of the six attributes, ceiling 99 for everyone. | Bad seeds are not a punishment. |
| PC12 | Money buys gear, staff, a home and businesses, with small capped effects. | Progress you can see, never the way to win. |
| PC13 | Tunables stay out of `balance.ts`. | A change there marks every duel link stale. |
| PC14 | The favourite is studied: an opponent gains strength against a team at the top that is also the stronger side of that series, and more after every RLCS title. An outsider is never studied. The screen says it. | Without it a late career won everything. It never lowers his own rating, and a weaker opponent never ends up stronger than a better one. |
| PC15 | A trio of friends has a strength ceiling and loses its best to the clubs. | Signing has to matter. |
| PC18 | A special card of the collection can be his inspiration (its attributes are learned 10% faster). | The one bridge from the draft game, small on purpose. |
| PC28 | **Eight chapters, each closed by an event of the career** (first trio, a stronger lineup, first club, top 8 at a Regional, first Major, a world title). A page opens each one: what changes and what comes next. Areas, programmes and shops open with the chapters: three areas in chapter 1, five later. | rc.2 showed everything at once and no story. Goals are measured in his career, never by a list of errands. **PC140: closed by all of its goals, not by one event.** |
| PC29 | **One recommended action on Home**, already filled in (`guide.ts`), with the only orange button. "Something else" changes it. Short, middle and long goals beside it. A ranked night, scrims and a tryout are sessions of games in a row. | "Caminhos confusos" was the complaint on rc.1 and rc.2. |
| PC30 | **A game is resolved whole from its seed, then watched**: 3D stage, quick, extended or full, or straight to the result. He brings his own plan (a stance and one of seven priorities), never the team's; a change counts from the next game. No pop-up stops a game. | GDD v2 §11. It replaces the key plays of rc.2 (PC7, PC9, PC19, PC20). What is on screen can never disagree with the result. |
| PC31 | **Ten training programmes** with levels, each a short game the first time and "without playing it" after. Seventeen mechanics are learned inside them; from the Specialist level one can be his signature move. A good grade adds up to 25% to that block (15% before PC105), a bad one costs nothing. | GDD v2 §8. |
| PC32 | Ranked is three separate queues (1v1, 2v2, 3v3); each leans on different attributes, both to win and to learn. A new career starts in Diamond, about 50 overall. | GDD v2 §7. |
| PC33 | The way up is trio, established lineup, club. The step to a lineup needs level and cups; clubs watch him by reputation, and he can ask for a tryout. A club brings structure, a wage, a season goal and the coach's asks. | GDD v2 §10. |
| PC34 | What scrims show (attack, defence, rotation) says what to train next, worth 35% more. | Scrims were a button without a consequence. |
| PC35 | A home that changes on screen (his room), a setup with levels, staff, sponsors with a target, businesses late. | GDD v2 §13. |
| PC36 | The year ends in three pages (the season, the awards, what comes next), with real nominees for each award. | GDD v2 §14. |
| PC37 | A Swiss pairs nobody twice while the group has another draw. | The pairing took the lowest seed left and could corner itself. |
| PC38 | Saves of rc.1 and rc.2 open: `heal.ts` keeps what he earned (level, money, titles, team, cards) and fills the rest. The persist version stays 1. | Staging players keep their careers. |
| PC39 | **The time away** (Miguel, 24/12: many games, each worth little, noticeable, never needed). While the page is closed he plays on in real time: a ranked game every 12 minutes and a 30 minute training after every five, by his mix, queue and programme, for 12 hours at most. MMR moves by the real odds, up and down, 3 to 5 a game (`PC_RANKED.alone`, PC98): a night is worth a little less than one ranked night of the week. What it teaches falls 15% an hour. **A full absence halves what the next one teaches, and each career week played gives 6 points of it back** (never under 4%): living on it, or moving the device's clock, leads nowhere, and nothing scolds him. Days, energy, offers, cups and money never move. Results come at fixed moments of the clock, so the live card on Home (`idleNow`) and the report agree. | It replaces the sessions saved up, where nothing happened once they ran out. |
| PC40 | **The newsroom only says what the save holds** (`wire.ts`). Results, transfers and awards leave a short note when they happen (16 kept); the races, the fields, the ladder and the rising names are read from the week's tables. Stories about him weigh by his reputation, so he goes from a line to the headline. Nobody real is ever quoted. A race with equal points says so, with how many teams share the lead. The badge counts only what happened since he last opened the news (`unreadNews`): how the week stands is not news. | GDD v2 §16: a world that lives without him. |
| PC41 | **Every event has an MVP race** of five names, with ratings (`awards.ts`). His team's are the ones they played; the others' come from their results, on the scale of the match engine. The champion's players have the edge. An Open Qualifier has no winner and no MVP. **The season's awards** judge everybody on that same scale (`PC_SEASON.rating`: the others were rated far too high, so he was nominated and never won), and the MVPs of the year's events count in the vote (`PC_SEASON.awardMvp`, kept in `table.mvps`). A rookie is him in his first season with a club, against the 15-year-olds of the region. | Miguel: "premiações de melhor jogador da temporada e do evento, que você pode ser indicado ou ganhar". Before, a champion with the best rating of his own team was the MVP and nobody else existed. |
| PC42 | A block stays the unit of time; the screen shows it as dated days (`days.ts`). "To the next event" is the same step in a loop, a block at a time (`runRoutine`), until something needs him: a new offer or the partner's call the first time, a chapter, an event or the year's end every time until he deals with it. | He turned down a calendar that is a chore. |
| PC43 | **Playing with the team is playing 3v3.** Each team practice, scrim block, cup or RLCS series closes 5% of the gap between his 3v3 rating and what his level holds, upwards only, with no game counted. It stops at the best rank he reached by queueing, so no goal, unlock or leaderboard place can come from it. A ranked block with no queue is the coach's pick (`coachQueue`): 3v3, and 2v2 one week in three once he has a team. | A pro at a Major was Champion I in 3v3, the mode he plays for a living. |
| PC44 | **Every game is on the 3D stage, 1v1 and 2v2 included, from his own car's camera**, the only camera of the mode, with the manager career's broadcast graphics. How much of a night he watches is his choice (`view.pace`): the deciding games, all, or none. Ranked and scrims start on the deciding ones, cups and official games on all. The labels say which game is worth watching without giving the score away. The 2D pitch is only for a device without WebGL. | Miguel, 24/12: always the viewer, "mas precisamos pensar em como não deixar muito chato". |
| PC45 | **Ten training games drawn on a canvas** (`drills/`), three tries, a grade, arrows and space or touch (PC97). `drills/registry.ts` has a slot per game for a version in the 3D viewer: if that one fails to load, the canvas one plays. Difficulty lives in `config/playerDrills.ts` and was fitted with bots, not hands. | He wants them in the viewer later, "podemos preparar para recebê-los". |
| PC46 | **The garage** (`garage/`, `config/playerGarage.ts`). An item is free, bought or earned, and what is earned is never sold (ranks, first contract, titles). A club's decal stays his when he leaves. It opens with the shop, in chapter 2. A match shows the body, the livery and the finish; wheels, boost and goal explosion only show in the garage until the viewer can take them. | "Você terá seu carro que poderá ser personalizado, comprando itens com dinheiro do jogo." |
| PC47 | **His home is a real 3D room** (`room/`, built from `labs/room`, PC77), and each thing in the shop has its picture. What he buys appears in it. Late careers had $20M and nothing left to want, so a hot tub, a jet, a yacht and his own tournament close the list; comfort keeps its cap (`comfortMax`). | "No endgame, é você ter coisas realmente caras para comprar, com benefícios reais." |
| PC48 | **The chair** (`chair.ts`, `engine/career/heir.ts`). The club he retires at offers him the manager's job; from a trio, or with no team, the strongest club of his career that still exists; with neither, he founds one. The manager's career starts the season after, in his world, never in the dataset's. He takes his name, his record and a reputation by legacy; never his money. No free slot: the offer waits, nothing is deleted. Existing manager careers never enter this path. | "Será oferecido você continuar como manager do time em que está se aposentando." |
| PC49 | **Home is one lead on his colour**: what comes now, by hand or by the routine, over the days of the week, with his car. The weeks ahead, the newsroom, his ranks and the chapter come after it. Boards of different shapes, one orange button. | rc.8 read as a form. |

PC5 to PC10, PC16, PC17 and PC19 to PC27 belonged to rc.1 and rc.2 and are gone
(git has them). "Let the routine do it" and "On to the next event" are buttons he
presses: they do move the calendar and stop for whatever needs an answer.

- **PC50 One page, one question (interface review, 24/12).** The four areas with
  tabs are gone. The rail lists every page by name in three groups (player,
  competition, life) and `components/player/pages.ts` is the only list of pages:
  address, icon, group, the chapter that opens each, and its tabs. A tab stays
  only where two views answer the same question. Tabs and filters live in the
  hash (`#compete/2v2`, `#compete/rlcs-EU-season`).
- **PC51 One lead per page.** Each page opens on the slab title and one coloured
  field with one filled button; what can be picked on that field gets an ink
  outline (`.club-picked`), never a second fill. Ranked shows one queue at a
  time. Forming the trio takes the lead's place on Home.
- **PC52 A report closes at the top.** The time away and the season review have
  Continue in the title row on a computer; on a phone it is the bottom button.
- **PC53 Each fact once.** No label above a title, no news category, no second
  copy of a number on the same page; what explains goes in a hint. Energy is
  always "Takes 13 energy" beside the button that spends it.
- **PC54 The stage plays each side's style (24/12).** `match/script.ts` turns a side's `st` into the
  viewer's two axes with a fixed knowledge (`PC_MATCH.styleFit`); his own habits come from his plan.
  A group with no name of its own (his mates of one night) sends none. In a 1v1 two goals are at
  least `PC_MATCH.duelGoalGap` seconds apart: the viewer cannot stage them closer.

- **PC55 Each queue has its own ladder, and the world has a top 100 (Miguel, 26/12).** `PC_RANKS` holds his
  exact numbers per queue from Diamond I to SSL. MMR runs to what his level in that queue holds
  (`heldMmr`: the attributes that queue weighs), so only getting better keeps him higher; form,
  tiredness and luck move him around it. SSL comes around 84 overall (Miguel, 26/12; no cap: it is
  where the wins and losses even out), GC I around 70, the top 100 around 88.
  `board.ts` ranks the season's real players by queue and fills up with invented names. Old saves
  keep their rank, on the new numbers (`modernMmr`, `save.ladder`).
- **PC56 Ranked and scrims are a scoreboard.** A session is six games (scrims fewer): score, clock,
  goals as they happen, MMR, a speed and "to the result". The 3D stage is only for cups and official
  games. It replaces PC44 for ranked, scrims and tryouts.
- **PC57 The day is played on Home.** One stage holds today: the three queues with rank and what each
  teaches, every training, the team's work and rest, each one tap. "I play" or "Straight to the
  result" is one switch for all of them. The result stays on the same stage, over the next day's
  choices: no page to open, no report to close. It replaces PC29's single recommended action.
- **PC58 A decision takes the stage.** The first team, a club's offer, a sponsor and an event of his
  life replace the day until he answers. Each answer says what it does. Nothing moves the calendar
  meanwhile, and the skip stops for it. Events only appear when they fit his age and situation.
- **PC59 His card is on Home**: overall, car, six attributes, best rank, team crest. The car has a blue
  and an orange paint (`carOn`), and his colour is for the interface and the details, never a side.
  From his first team on, the pages wear the team's colours, and there is a Team page. The first team
  gets three ready names with crests, or his own from the manager's crest maker.
- **PC60 The time away is seen (Miguel, 26/12).** With the page open, he plays on by himself at the pace of a
  real session (a game in 12 to 15 s, then a training after six), each game worth 1 MMR, with
  the score and the totals growing on Home and one line on the rail. It stops while he plays. On
  return from being away, a pop-up says it was the time away and what it gave.
- **PC61 The manager's style of play.** His plan is the career's two axes: pressure, balanced or counter;
  demolitions, passing or solo plays. Each beats one and loses to another, and one suits his
  attributes. The match has the manager's viewer controls, plus his own car's camera, the default.
  It replaces the stance and seven priorities of PC30. The tip about it needs a coach (`hasCoach`).
- **PC62 Nothing before its time.** Money comes from wages, prizes, sponsors and events only: no weekly
  allowance, no starting cash, no pay for a chapter's goals. No rival before his first cup (`rivalOn`). The
  garage is open from day one. The solo trainings have no other car; the four with a team open in chapter 2.
- **PC63 The stage plays what he has learned.** The script sends the viewer his level in
  each of the seventeen mechanics (`mechs`, 0 to 4): 0 he never does it, 1 rarely, 4 often. Everybody else, and
  the other modes, play as before. The tree only has what the viewer can show: starve, ceiling and
  pinch went to speedflip, side wall and musty (`MECH_MOVED`), with the work he had done (the psycho is its own again: PC122);
  a career from before gets aerial and dribble by its attributes (`PC_MECH.old`).
  `mechs` is in the viewer's sources (`sim/mechs.ts`) since 0.12.0.
- **PC64 The phone.** Under 640 px each page is a strip of views (names in `content/player/phone.*.ts`), the
  first one its job, and the site's bar is off outside a live match or an event. Home is "Today", "This week" and the
  chapter; the day of PC57 stays whole on the first. The retired page opens on the manager's offer while there is one.
- **PC65 One next step, and colour only there (Miguel, 26/12).** Home's lead is `nextMove` with its reason and one
  button (rest is the second); the result and the other choices are plain boards under it, still one press each. The
  lead wears the team's colour, or night blue without a team (`leadOf`). His card has the draft's metal frame
  (`card-metal`, by `baseRarityOf`). The garage is in three groups: his, to buy, to earn; colours are never sold. Fans
  come from cups, official games and content: a rank brings them only from Grand Champion I (`rankFans`; `ladder: 3`
  marks a save that lost the old ones).
- **PC66 Two colours for each team (Miguel, 27/12).** `SIDE_PAINTS` (from the garage's repository) limits the body: cold
  paints on blue, warm ones on orange. The decal takes any paint, one per side (`garage.orangeSecond`). `sideOf(key)` gives
  a series its side, so both cars are seen; it changes the picture only, never a result.
- **PC67 Less on Home, and a chapter says where he is (Miguel, 28/12).** It wins over PC57, PC62 and PC65 where they differ.
  - **Home:** the lead has the next step, rest and "to the next event" (`useSkip`, moved out of the week strip). Everything
    else he can do is one kind at a time (ranked, training, team, other) behind tabs. One news story. No second list of
    aims beside the chapter's goals, no "change car" under his card (the garage has its own page).
  - **Chapter opening:** its number and name, two sentences on the moment of his career, and its goals, with the one that
    closes it marked. No list of what it unlocks.
  - **Pages open when they have something to say** (`pages.ts`): history and RLCS from chapter 2, clubs from 3, people from 4.
  - **Fewer stops:** a sponsor deal runs 18 to 30 weeks (it was 10 to 18), so offers come 2 to 4 times a season, not 5 to 7.
  - **A reserve who watched one RLCS event plays the next** (`starts`). **He goes with his club** when it plays in another
    region from one season to the next (`followClub`).

- **PC68 Several queues at once (Miguel, 28/12).** A ranked session takes any of the three queues together; the games are dealt among them and each keeps its own MMR.
- **PC69 He plays on by himself only when nobody is there (Miguel, 28/12).** It wins over PC60 on when it starts: after `PC_IDLE.live.quietMs`
  with no click, or when asked from ranked or free play. The bar on the page says what he plays, changes it (a queue, all, free play) and stops it.
- **PC70 A routine ends on its results.** Training and ranked close on a screen on Home's lead: what grew, or the games and the MMR.
- **PC71 News opens in place.** One story is open at a time, where it stands in the list.
- **PC72 Training has two halves,** programmes and mechanics, each with its own name on the page.
- **PC73 Rarities and prices.** `rarityOf` reads the price or the milestone (`RARITY_FROM`, `MILESTONE_RARITY`). A colour on wheels, boost or
  explosion is an item of $10 (`COLOR_PRICE`); a save from before keeps the ones it wears. Jet $4M, yacht $9M, top circuit $9M.
- **PC74 Each car in the match is somebody's** (`useMatchSkins`, `lib/garage/look.ts`). His is his own; a club from `TEAM_CARS_FROM` up, or a
  real one, drives its decal; the rest drive a car dealt from their name. What he reaches here also counts for the account's garage (`accountMarks`, DESIGN-DECISIONS #437).
- **PC75 House and money open by chapter (Miguel, 28/12).** The house opens in 2 with the desk alone, its comfort side in 3 (posters, lights
  and the first upgrade of the home moved there), money in 3, sponsors in 4, businesses in 6. Both wait on the menu with a lock and their chapter
  (`shown` and `lockedPages` in `pages.ts`). This changes the house "from chapter 1" of rc.20. Everything in the house is bought with career money.
- **PC76 What he does himself ends the autopilot (Miguel, 28/12).** Ranked, a block, the routine, the weekend, skipped weeks and a trip go through
  `byHand` in the store. No report comes up then: the dock keeps the last run. While it plays, the dock draws two lines, the rank of the
  queue and the overall, with what the run added in green (`climbOf`, `growthOf`). What a game is worth did not change.
- **PC77 The house's engine lives in this repository.** `rocket-draft-room` was out of reach, so its models were made again in `labs/room`
  (three.js, built with `npm run build:room` into `public/room`, same contract in `roomApi.ts` plus the chapter). Each home has its own shell, light and furniture; each chapter leaves something on the walls, bought or not. `public/room` is never edited by hand.
- **PC78 Every rank has four divisions (Miguel, 28/12).** Each is a quarter of the rank (`PC_RANKED.divisions`), read from the MMR
  (`rankView.sub`, `subNext`) and never stored: goals, news and saves go on counting ranks. SSL has none. One choice of queues
  (`view.queues`) for the home and the Ranked page, with a check on each; with a single one picked it follows the ladder on screen.
- **PC79 A decision is the lead of the home, not the page (Miguel, 28/12; replaces PC58's "the whole home").** The day's other blocks
  wait, everything else stays, as in the manager's HQ.
- **PC80 Breaking news (Miguel, 28/12).** `breakingOf` picks the heaviest story he has not been shown, at most a week old: a rank
  (Champion, Grand Champion, SSL), a contract, a title (a Major and the Worlds always, the others the first of the season), an
  upset, an award, a mate who leaves, the Worlds' champion. `view.told` remembers. The frame is the manager's
  (`ui/AnnouncementShell`); the pictures are `NewsArt`. What breaks is PC81's now.
- **PC81 News is what the scene would write (Miguel, 29/12: "não é notícia que um player aleatório virou champion").** `press.ts`
  reads the market of each new season from the save (`noteMarket`) and spreads it over the first weeks (`press`, `PC_WIRE.market`).
  Rank stories are gone. Breaking (`isBreaking`): the window's bombs, the Worlds, a Major for the home region or a repeat winner, his
  own contract, titles, award, and his upsets at a Major or the Worlds. RLCS X's Worlds is called off at week 24
  (`PC_CALENDAR.cancelled`, `calledOff`); a save that already crowned one keeps it. Copy rule: only facts of the save, never
  words in a real player's mouth.
- **PC82 The scenes come from a player's life (Miguel, 29/12).** `story.ts` casts a real club and a real player of his region
  (`sceneCast`) where a scene names one. A pending scene that no longer exists leaves the save (`refit`).
- **PC83 The career starts with the Octane (Miguel, 29/12).** The three open cars of rc.21 were meant for the account's garage only.
  A Fennec or a Dominus already on the car since then stays his.
- **PC84 The career opens with a match (Miguel, 29/12: not a rival, a friend).** `early.ts`. `s.friend` is a scene player a few points above
  him; chapter 1 opens on a 2v2 beside him (`SessionStage`), always a close win with a goal of his, free of energy, days and MMR.
  From week 7 the friend plays for `friend.team`; at their first cup together the draw puts them face to face, 40% of the cups after that. He ages with the scene and an RLCS club can sign him.
- **PC85 A game worth a rank stops the night (Miguel, 29/12).** `bigGame` finds it, `takeStage` puts it on the stage. Once a night, and never when he only wants results.
- **PC86 Community 1v1 (Miguel, 29/12).** CupId `duel`: every other week from week 1, chapters 1 and 2, no team. Eight players, Bo3, $60, no amateur points,
  outside career records and MVPs. His side is himself (`isSolo`, `soloSide`, id `duel:me:<rank>`), so a rank badge stands for a crest and the plan has only the stance.
- **PC87 A team only at Champion, trials before (Miguel, 29/12).** `callTrial` in weeks 3, 6 and 11: two games, average 6.4. A team that liked him waits, and is the one that calls (`meet.trial`). The answer comes by email: PC99.
- **PC88 More happens in chapter 1 (Miguel, 29/12).** Scenes marked `early` run in chapter 1 only, at a higher chance and one week apart.
- **PC89 The plan is seen (Miguel, 29/12: "hoje está só texto").** `PlanGlyph` draws each option; `TacticBoard` (the manager's, now with its label from outside and a `duel` play of two cars) runs it before a series. During a series only the drawings stay, the match is on screen.
- **PC90 An inbox (Miguel, 29/12: "como na de manager").** `engine/player/mail.ts`, `components/player/mail/Inbox.tsx`, words in `content/player/mail.*`. `s.mail` (optional, 40 letters) holds facts only; `news()` writes most letters through `mailOfNews`, `postOpen` the ones that wait. An answer is given where the decision is, never in the letter: the home still asks first, and the inbox is the record. A new `MailKind` needs its sender in `MAIL_FROM` and its words in both languages. A real club writes only facts; only the friend, who is made up, has a voice.
- **PC91 The opening is a chat (Miguel, 29/12: a visual novel, then "parecer mais um chat").** `friend/Talk.tsx`, `talkOf`/`endTalk` in `early.ts`. A drawn character was tried and refused ("muito genérico, muito cara de IA"): people in this mode are shown by their car, rank, crest and tag, never by a drawn face. The friend's car is `strangerLook(name)`, the one he drives on the pitch. The answer to "what do you want" stays in `s.friend.aim`.
- **PC92 The phone, second round (Miguel, 29/12: "poucos ou quase nenhum scroll, telas bem organizadas e tudo fácil de achar").** Goes on from PC64, under 640 px only. The top bar has the page's name (his own on Home). One strip of views a page: the page draws it and its parts take `only` (`House`, `Clubs` in `PlayerPage.tsx`). Ranked has "Growth" apart from the search. A long list opens with its first rows (`PHONE_FIRST`, `PHONE_SEASONS`, `PHONE_SHOWN`) and "Show more". After a session the way on is sticky over the bar. A page without bars sets `data-immersive`, so its dock is on the edge.
- **PC93 "More" in groups (Miguel, 29/12).** The phone's sheet reads as the rail does: news on a row of its own, then Player, Competition and Life, three tiles a row. The saves stand in the foot with the settings and the way out. Unread news is a quiet dot on its row and nothing on the bar: only what waits for an answer marks "More". Icons: a clock for History, an address book for People, a sofa for House (the little house is Home), a dumbbell for Training.
- **PC94 "Suits you" is earned (Miguel, 29/12).** `suitsPlay` in `match.ts`: the attributes a play uses (`PC_MATCH.uses`) and his style. An even player gets no suggestion. The words are advantage and disadvantage, never "beats". During a series the plan says which game it is for, and `match/Stats.tsx` shows both teams' numbers beside the match.
- **PC95 The first match is a win, and the friend explains the rest (Miguel, 29/12).** `goodOpening` in `session.ts` deals it; it plays in full. Then the chat (`talkOf` "after", `endLesson`): the week, ranked and training, when teams call, highlights. "Já sei como é" skips it.
- **PC96 The main card suggests ranked, not 3v3 (Miguel, 29/12).** He picks the queues in it, one or more. The card under it never repeats ranked while the main one has it.
- **PC97 Trainings are real situations, on arrows and space (Miguel, 29/12: "só setas e espaço, sem mouse").** The pitch has the game's proportions (`FIELD` in `cover.ts`) and three men stand where a real trio does. A game takes `x`, `y` and `goHit` from the keys, or `at` from a finger; the mouse is ignored. `games.test.ts` plays every level with keys alone and with a finger alone: a new game must pass both.
- **PC98 Ranked points as in Rocket League (Miguel, 29/12).** `lobbyOf` draws the opponents near his MMR, `gamePoints` gives 9 to 12 in most games and 6 to 15 at the ends (`PC_RANKED.points`). Alone it is 3 to 5 (`PC_RANKED.alone`). Where he settles is still what his level holds.
- **PC99 A trial's answer comes by email (Miguel, 29/12).** The report says they will think about it. `answerTrials` writes the week after (`PC_TRIAL.answer`): passed or not, with no mention of a rank. `waitingTeam` ignores a team that has not answered.
- **PC100 Each level reads at a glance (Miguel, 29/12: "progressão visual clara", and PCs 4 and 5 must look like "super PCs").** One language for the setup: 0 old and beige, 1 used and grey, 2 black and red, 3 white and his colour, 4 dark glass and light, 5 walnut and gold. PCs 4 and 5 have a builder of their own (`tank` in `labs/room/src/setup.js`), never the lower ones with more lights. Homes grow in kind, not only in size: `above` adds a floor from home 4 on, `plot` joins what he owns outside into one property. A new model must look better than the level under it in the shop picture AND from the room's camera.
- **PC101 Ranked and training take turns on the main card (Miguel, 29/12; over PC96).** The lead follows `nextMove` as it is. Both days share one layout: three things to pick (queues, or the guide's training and two more), the button, then the other one and rest. The card under it never repeats the trainings the lead shows. The skill tree (`profile/TreeStrip.tsx`) stands on Home and on the Training page. The 1v1 cup of PC86 is held in odd weeks, from week 1 (`PC_DUEL.first`).
- **PC102 A light room, the same picture (Miguel, 29/12: "sem perder qualidade").** Detail follows size: `turns` in `geo.js` keeps a round within 0.2 mm, `far(by, fn)` relaxes it for what is never seen from near (upper floor, plot, centre, jet, yacht). Smooth solids come from packs (`pack.mjs`, `packs.js`; `npm run build:room -- --packs`, about 10 s): run it after changing any `solid(...)`, since an old pack with the same key wins. A new part must not hold the page: `Room.set` builds in slices.
- **PC103 The home first, the rest after it (Miguel, 29/12: "tudo está demorando para carregar").** `PlayerApp` imports the home and the chapter; every other screen is a `later()` screen, fetched when the page is idle. Nothing under `/player` may reach the manager's copy, flow or world statically (`sharedPath.test.ts`).
- **PC104 A contract can end (Miguel, 29/12: "faça todos os ajustes que você citou").** `marketValue` is his value less what his age takes off from 28 on, and every club reads it. `wouldRenew` compares it with the weakest teammate, stricter with little trust or a missed goal; the Team page shows the answer at any time, so it is never a surprise. Two season goals missed in a row, with little trust and level to spare, release him at the end of that season with a settlement.
- **PC105 Difficulty and choices weigh more.** `PC_DIFFICULTY.pros` is what the RLCS adds to every opponent, apart from the amateur `rivals`. By hand is worth up to 25%.
- **PC106 The ambition of a season.** From nineteen and chapter 5 he picks one of three (`ambitions.ts`). Its prize skips the growth curve on purpose: past 95 training gives almost nothing, and this is what a veteran still plays for. Above 97 a point is worth half, so 99 stays rare.
- **PC107 The second half has its own scenes**, and a scene waits 60 weeks to come back.
- **PC108 The Golden Boost (Miguel, 29/12: "como se fosse a bola de ouro do fifa? precisa ter").** The award `mvp` under a name of ours, never the real trophy's. The list of the RLCS page, the award and the night read one vote (`vote.ts`). The other awards wait for the winner: they would give it away.
- **PC109 The first club can come before fifteen.** A club signs him at fourteen for the next season (`promise`): the bonus is paid at once and he keeps his trio until then. Only clubs the next season still has can do it.
- **PC110 Nominees first, three on the night (Miguel, 29/12; over PC108).** `nominate` in `press.ts` freezes the ten in `PC_GOLDEN.week`, one week clear of the last Major so the two never fight for the same breaking story. `worldBest` puts them ahead of everybody from then on. Before fifteen he gets the news and no letter.
- **PC111 Offensive and Defensive MVP (Miguel, 29/12).** `bestSide`: his real goals or saves a game; those of the others come from `PC_SIDES`, fitted to the match engine. The winner of one is out of the other.
- **PC113 A title weighs by its event in the vote.** `awardTitle` in `playerCareer.ts`: Worlds 3.5, Major 1.2, Regional 0.7. The nominees still close before Worlds (PC110), so a world champion with a modest season before it is not among them.
- **PC114 One Careers screen (Miguel, 29/12: "3 ou 4 slots, tanto para player ou para manager, na mesma tela").** `/career/saves` shows both modes, last played first. `SAVE_PLACES` (`config/saves.ts`) is four in all, and since v2.4.12 either kind may take any of them (#456); no key changed. More than four from before are kept and shown. A player's career still has no file export; it has had an account copy since v2.4.12.
- **PC115 The items reach the pitch.** Only a car somebody built sends them (`built` in `useCarSkins`): the clubs' and the dealt cars keep the stage's, so his stands out. The drawings are the garage's, copied into the viewer's `render/garage/`: a new item goes to both.
- **PC116 The autopilot has the whole screen (Miguel, 29/12: "um pop up de tela inteira, que não deixe você continuar mexendo").** `Autopilot` in `home/LiveDock.tsx`: a portal over the page, with only Stop. It wins over PC60 and PC69 on the bar that ran beside the page.
- **PC117 One plan, both things (Miguel, 29/12).** `idle.mix`, `idle.qs`, `idle.p` (null: all he knows, in turn), set in one modal (`home/AutoPlan.tsx`). Nobody left him at it (quiet page, page closed): always ranked and training. Closing the page in the middle of a run set by hand keeps that plan. `q` and `all` are still written for older versions.
- **PC118 A training can be simulated** once he has played the first one: worth a training left to himself, no hand bonus. Chapter 1 no longer asks for the same drill by hand several times.
- **PC119 A new rank is a moment.** `rankNews` compares each queue with `view.ranks`, the last rank he saw. Won by hand, a rank lost and won back counts again; by himself only a rank never seen does. `home/RankUp.tsx`, by the draft's `CeremonyPortal`.
- **PC120 One board for what he did alone** (`report/RunResult.tsx`): the autopilot's results and the time away read the same way. The order shown in the plan is the engine's (`comingUp`), not a drawing of it.
- **PC121 A 1v1 has the goals of a 1v1 (Miguel, 29/12: "os jogos estão sendo sempre de 2 gols").** One goal rate, fitted to 3v3, served every size: 3.4 goals a game. `PC_MATCH.duel` is the 1v1's own (`paceOf`): 9.6 goals at Diamond, both sides together, to 12.5 at the top, more with the level. Measured on: 9.3 Diamond, 10.2 Champion, 12.2 Grand Champion (unravel.gg/stats, 36,000 ranked replays), 12.5 the pros (50 replays of the viewer's). The win curve `k` and the size of a rating hold; 3v3 plays the same games as before. A 2v2 has its own too (`PC_MATCH.duo`): 5.9 goals at every level (5.9 ranked, 5.6 the pros). Overtimes: most end within 3 to 7 minutes, near twenty is one in thousands (his words). A goal in the first seconds can happen.
- **PC122 The psycho (Miguel, 29/12).** After the side wall shot, 84 of mechanics. On the stage it was part of the double tap: who had the double tap and not this one does not do it any more.
- **PC123 The first team comes whole (Miguel, 29/12: "já vir com dois players que te chamaram").** `meet.calls`: every team whose trial he passed, with the two who tried him out; with none, somebody he met in ranked and one more. It replaces the choice of a third. `callsOf` reads the saves from before; `partner`, `thirds` and `names` are still written for older versions.
- **PC124 The arena follows the game's number (Miguel, 29/12).** `viewerArenaOf`, the same rotation in the three modes: Night Stadium, Temple, Arc Dome, Park, Downtown, Neon District, Grand Stadium. Game 4 is always Park, games skipped or not.
- **PC125 to PC139 (Miguel, 30/12): chapters 2 and 3 were repetitive.** Measured before touching anything: chapter 2 had 1 scrim and 36 trainings, up to 6.7 in a row, 14 weekends with nothing and a form of -4.8; chapter 3 had no scrim at all.
- **PC125 The week has a rhythm.** `RHYTHM`: weeks alone, with a team, and of something big, one after the other. With a team there are scrims in every one and never two trainings in a row. Every weekend has a cup from the first team on (`reach` says which cup his team is sent to); a club keeps the RLCS calendar. A week he planned himself (`plan.own`) is never touched.
- **PC126 Chats, and his friend as the guide.** `chat.ts`: his friend, his mates and his rival write, and he answers. In the first weeks the friend opens the pages one at a time, when each starts to matter (`LESSONS`), and "I know all this" ends it. A real player never speaks in a chat (PC90): his row has no conversation.
- **PC127 Cups of one and of two beside the team's.** Without a team they are the weekends; with one, a weeknight every second week (every fourth in a club). The 2v2 is always with his friend, from chapter 1.
- **PC128 Another player in a mate's place**, in a team without a club: three names, one of them a real player when there is any near, at the cost of chemistry. An afternoon with one mate makes that one better. **Taken out in v2.4.18 (Miguel: "não deve poder trocar colega"); the afternoon with one mate stays.**
- **PC129 A fair form.** It asked for a rating of 6.7 of everybody, against anybody, and an even 3v3 gives 6.34: it fell on its own. It now asks what his level does against those opponents, fades to the middle, and scrims, good drills, ranked nights and rest move it.
- **PC130 The ladder pays more to who is under his level** (`PC_RANKED.climb`), and the three queues take turns.
- **PC131 More real people**: on the ladder near the level they have, in the lineups of amateur cups and among the replacements. Before their RLCS years they are nobody's players, so they fit.
- **PC132 Every cup keeps its bracket**, during it, in its report and in the calendar.
- **PC133 A stage for the Majors and Worlds.** The ones he plays open with the field, the group and the season's road; the ones he misses can be watched: champion, bracket, MVP, headline.
- **PC134 A game inside an event is played on the stage**, with the consequences told before for a win and a loss. Eighteen events have one.
- **PC135 The house comes with the chapter**, never bought and never down; the things in it are. Since PC140 he saves for it first.
- **PC136 A training has variations by level** (three each, `VARIANT_AT`): once open they take turns. The levels come sooner.
- **PC137 The Social page**: followers, the name he has in the scene, and one post a week out of three. It can go quiet, usual or viral, and what he promised is settled on the pitch, for or against.
- **PC138 A team without an org is not a club.** No org: no wage, a loose name, and the standard Octane of the draft, unless he draws a crest. An org: a wage, its logo or crest, and a name that says so (Gaming, Esports). `names.ts`; `heal` renames the invented orgs of older saves. One sponsor at a time until chapter 5, two in 6, three in 7.
- **PC139 Content is in sight.** With a studio, Home has a Content tab, the week puts a day for it in the place of a training (never in the week of something big), and the Social page says what it is and what each kind brings: a live pays more, a video brings more people, teaching a play gives reputation. Since PC145 it has a page of its own.
- **PC140 to PC145 (Miguel, 30/12, after playing v2.4.17).** Measured with `goals.sim.test.ts` (16 careers of 9 seasons): every goal of chapters 1 to 6 was reached by every career that got to its chapter; the club's goal was met in 93% of the seasons, so what felt like failing were the coach's asks, now easier. A reserve plays 58% of its club's RLCS events and becomes a starter at the same club in 33 of 39 cases.
- **PC140 A chapter ends with every goal done, one at a time, and the last one is money for the next place** (`PC_PATH.move`, chapters 1 to 5). A save from before the chapters is placed by the furthest thing it lived (`placePath`). The team's goals sit on the same board. The rank's pace was left alone on purpose, and a skip goes 4 weeks at most: he does not want the career to end too fast.
- **PC141 The chat is a pop-up** (`chat/ChatPop`, `friend/TalkBox`), the way the opening talk is. The guide's lessons are talks with two answers, never a paragraph about a page. A page that is not open does not show (this wins over the locked pages of PC75). A real player writes only while on his team, only about the team (this wins over PC81 and PC90 for chats alone); a real rival never does.
- **PC142 Messages is email and chats; the social network is a half of the profile.** The feed (`feed.ts`) is drawn from the save's week: results, him, and strangers being silly. All handles are invented.
- **PC143 A decision lives in one place.** Offers and sponsors are answered in their letter, with one line on Home; trials and invitations on Home, with no letter. One offer at a time as a rule, two at most.
- **PC144 The club's coach is a real one** (`coachOf`, `coaches.ts`; invented in v2.4.18, Miguel 30/12: "devemos usar os coaches reais do time"). The coach the dataset has beside the roster the career plays with, season by season. A club with none that season takes the one it had in the nearest season; one that never had any, and the clubs the game makes up, a real coach of the region who is at no club then. Nobody who plays in the world coaches in it. After the last season of the dataset he stays. He signs what the coach asks, and never writes in the chat.
- **PC145 The studio's page** (`studio.ts`, `social/Content`): three subjects a week from what is going on, a format, and the forecast of each (`forecastOf`, the same numbers the result is rolled with). A hot subject brings more, a repeated one less, and each has its own risk (`PC_CONTENT.topics`). **It comes out two blocks later** (`settleReels`, Miguel: "depois de uns dias você recebe o resultado"), pays then, and Home shows how it went (`home/ReelOut`). The covers are `social/Thumb` (PC146).
- **PC146 A cover is a video's cover** (Miguel: "thumbnails mais legais"): a loud ground, one big thing and a few words over it, a composition for each subject, sized in the cover's own width so the big one and the one in a list are the same picture. What it shows is his: the trophy and the place of the event it was about (kept in the recording, `Reel.run`), his club and mates, what his desk cost. The rays and the outlined words live only inside a cover: it is a picture of something of another site, not a surface of the game, so DESIGN.md's rules for boards do not change.
- **PC147 Every division has its emblem** (Miguel, 30/12). Bronze to Diamond: one, two or three crystals standing on the frame, upright but in Diamond, where they lean with the side of the stone, which goes from plain to the one of the game. Champion: side blocks, star, wings. Grand Champion II is the emblem of the game, I only its wings, III broader ones. `rankEmblem` gives the art id; `build-rank-svgs.mjs` draws them, never edit the files.
- **PC148 The whole mode is in French** (Miguel: "todo o modo carreira deve ter a tradução em francês"): `src/content/fr/player.*.ts`, a lazy chunk, and complete by test, unlike the rest of the French. His friend, his mates, his rival and the feed say "tu" and write loosely, as in the other two languages; the screens, the clubs, the brands and the league say "vous".
- **PC149 One place for each thing** (Miguel: "acho que complicamos demais"): nothing is chosen, listed or explained twice on a screen. The home keeps the day and shuts "something else" behind its kinds. Ranked has one row of queues and a switch for all of them. A mate is one card with what can be done with him; the coach is a line. The studio is one card: covers, format, forecast, record. A chat pops up with the new lines only, and a mate who left takes his chat with him. The count on Messages is what waits for an answer; a letter to read only has its dot. Skipping the play of something is always "Simulate". It redoes parts of PC68, PC126, PC141, PC142, PC145.
- **PC150 The feed is a social network** (Miguel: "deve parecer mais um feed de rede social, inclusive com o lugar de postar"): the box to post in is the top of the feed and previews the post itself (`draftOf`), so what goes out is what he saw. A clip is a goal of his: `noteClip` (`engine/player/clip.ts`) keeps the best one of the last games he scored in, from the game's own story, and the post takes a copy. The scene is drawn (`social/Goal.tsx`), not a replay of the 3D match: the facts are real, the movement is not. A picture is the cover of its subject without the words (`Thumb plain`). Still one post a week.
- **PC151 The friend and the others interrupt less, and chapter 1 has every page open** (Miguel, 30/12). Training, Ranked, the calendar, the garage, the news and the feed are there from the first day. In chapter 1 the friend sends him to search for a ranked first, then speaks of training and of the garage; the other small lessons are never said again. The pages of the later chapters open when their moment comes, and he may bring them as news, about two weeks apart. Somebody writes in 35% of the weeks (was 60%), and a chat opens by itself at most once in four weeks; the rest waits in Messages. All of it in `PC_CHAT`. Until he is fifteen and has a team, the calendar shows the RLCS with a lock and leads with the next community cup he can enter.
- **PC152 Offers on the home, the coach everywhere, a team's number in parts, the chat in the corner** (Miguel, 30/12; undoes PC143 and the letters' answers, and the pop-up of PC139/PC151). `home/Ask.tsx` leads with offers and deals; `mail.ts` writes nothing about them. `strengthParts` (`team.ts`) splits the number into lineup, form, chemistry and practice; offers and rankings compare `lineup`. `callsAway` (`offers.ts`, `PC_OFFERS.move`): a better club calls when he is over his own team. `chat/ChatDock.tsx` + `chat/dock.ts` float on every page outside a game; `rollChat` needs `PC_CHAT.gap` weeks of silence, then `chance`, or `moment` after something big. The camera and replay rows never hide for reduced motion.
- **PC153 Fewer presses, and more than practice in the last chapters** (Miguel, 30/12). `BlockDone.sim`: a simulated training, ranked night or scrim has no page to close. `PC_STORY.late` (from chapter 5) and fourteen events, ten with a game; `StoryGame` knows `with: "team"` and `vs: "top"`. The week before a Major or Worlds a club proposes a bootcamp when he has `PC_TEAM.camp.spare` times its price; the autopilot never pays for one.
- **PC154 The network looks like one** (Miguel, 30/12; over PC142 and PC150). `social/Social.tsx`: profile, box, feed, trends (`trendsOf`). A post takes `PostExtra` (which words, a clip of `clipsOf`, a photo of `photosOf`); `PC_SOCIAL.with` is what each is worth. `likePost`, `replyTo`: `canReply` says which posts take an answer, one a week counts (`PC_SOCIAL.reply`). Faces are drawn (`social/Avatar.tsx`), never a real person's photo. Still one post of his a week.
- **PC155 Content and events of the week: good-looking, but quiet; events are believable** (Miguel, 30/12: "bonito mas elegante"; over the covers of PC145). `social/Thumb.tsx`: one calm `Scene` for each topic and a frame for each format (`VideoCover`, `LiveCover`, `GuideCover`; the sheet's words are `STUDIO.teach`). Content and the decisions of the home (`Stage` in `home/Ask.tsx`) are plain boards, not fields of colour. A random event must be something that happens to a real player, and its title says what it is, not a teaser.
- **PC156 What the mechanics page shows is what he trains** (a player's report, 30/12: flip reset stuck at level 3). A mastered pick is let go (`practise`), `mechTarget` falls back to another open mechanic of the programme, and the page's button sets the pick first. The coach asks for a mechanic only while `canLearn`. `RHYTHM.big` (the RLCS weeks) has a training in every week, and content never takes it.
- **PC157 Diamond and Champion are short, Grand Champion is the long one** (Miguel, 30/12: "para que não tenhamos muitos players champion tendo grandes resultados"; over "a progressão de rank podemos deixar assim"). `PC_RANKED.target`: Champion I at 51.5, GC I at 59.5, II at 69, III at 79.5, SSL still at 86, so an RLCS level is GC II or more. Goals `reachGC` (chapter 3) and `reachGC2` (chapter 5) took the place of `champion3` and `grandChampion`, which still count in old saves (`WAS`). The first 1v1 cup is on every week until it is played (`firstDuel`). `bot.ts` follows the week of `planWeek`.
- **PC158 Covers with some life** (Miguel, 30/12: "agora as thumbs ficaram sem graça"; over the calm covers of PC155, whose quiet content page and event board stay). `social/Thumb.tsx`: `Ground` in two flat tones, `Words` with the last one on a plate, `Marks` by hand; one frame per format as before.
- **PC159 Chapter 7 closes, and the eighth is the last one he plays** (Miguel, 30/12). With its six goals met it stayed there: retirement was chapter 8. "Among the Greats" is chapter 8 now, with its own opening page and six goals that add up a whole career (`PC_PATH.last`: four Worlds, eight Majors, 25 Regionals, three Golden Boosts, everything for the house, legacy Greatest). It never closes, and its texts say so. Retirement is chapter 9 inside the save (`PC_PATH.retired`), with no number on screen; `heal.ts` moves the retired careers. Chapter 7 asks for 95 overall at his best instead of an attribute at 99, and whoever had the 99 keeps the goal.
- **PC160 The world champion is up for the Golden Boost** (Miguel, 30/12). The ten nominees come out before Worlds, so 32 of the first 58 world titles of real players came without a nomination. When Worlds ends, he joins as the eleventh if he won it and was not among them, with a letter from the RLCS. When another team wins it with none of its players up, its best one joins. The vote itself is the same.
- **PC161 The easy ambition is within reach** (Miguel, 30/12): the good year asks for a 6.6 average (was 6.9; 0 of 17 real players met it, and 6.6 is the usual average at 90 overall).
- **One 3D engine** (`lib/garage/engine.ts`, `lendEngine`): the small cars share one, moved from screen to screen. Building one held the page for up to 1.2 s on each screen, and a press seemed not to work.
- **PC112 The amateur year (Miguel, 29/12: "a ideia é sentir uma progressão mesmo, começando de baixo").** The RLCS stays at fifteen, its real age limit. Until then there is a cup every other weekend, each split closes with the Rising Cup and the year with the Season Finals. Prizes go up by the size of the cup and start very low, over the raise of PC105's version.

## Loop

- **Block:** (picked on Home) training, ranked, team practice, scrims, content, bootcamp or rest.
- **Weekend:** a cup, an RLCS event, or nothing.
- **Season:** three splits (2 Regionals and a Major each), windows, Worlds, the
  awards, one trait to pick, contracts.
- **Career:** the chapters. Decline from the mid twenties, retirement by choice
  from 24, or at 36.

## Measured (30/12, bots, after PC159 to PC161)

Whole careers, 13 to 36, the same seeds before and after:

| | Chapter 8 opens | Title years nominated, before and after | Careers with a Golden Boost | Good year met | All of chapter 8 |
|---|---|---|---|---|---|
| Normal (24) | 19, usually in the 14th season | 56 of 81, 89 of 89 | 20, 21 | 14 of 42, 35 of 42 | 10 |
| Hard (18) | 9, usually in the 17th season | 19 of 54, 49 of 49 | 11, 12 | 5 of 42, 26 of 42 | 0 |
| Easy (6) | 5, usually in the 11th season | 24 of 31, 28 of 28 | 6, 6 | none picked it | 4 |

## Measured (29/12, v2.4.5, bots, 23 seasons, four careers each)

| | Overall at 15 / 20 / 26 / 32 | Highest | Worlds (each career) | Majors | Golden Boosts | Everything bought at |
|---|---|---|---|---|---|---|
| Easy, good calls (EU) | 82 / 95 / 99 / 93 | 99.0 | 4, 9, 5, 6 | 16.5 | 3 to 7 | 30 |
| Normal, good calls (EU) | 79 / 94 / 98 / 92 | 98.5 | 3, 5, 6, 3 | 13.5 | 1 to 5 | 32 |
| Normal, good calls (SAM) | 80 / 95 / 97 / 87 | 98.8 | 6, 3, 5, 1 | 10 | 0 to 2 | 32 to 34 |
| Normal, routine only (EU) | 78 / 94 / 98 / 92 | 98.0 | 4, 5, 6, 4 | 11 | 0 to 2 | 32 to 34 |
| Normal, careless (EU) | 72 / 87 / 93 / 88 | 94.4 | 0, 2, 2, 0 | 4 | 0 | never |
| Hard, good calls (EU) | 77 / 93 / 97 / 91 | 97.8 | 2, 4, 6, 2 | 6 | 0 to 4 | one of four, at 36 |

With the hardest ambition every year, one of twelve normal careers reached 99.

## Measured (28/12, bots, SAM, two careers each)

Eighteen seasons with the prices of PC73:

| | Overall S1 / S6 / S18 | Worlds | Majors | Chapter 7 | Money at the end |
|---|---|---|---|---|---|
| Normal, good calls | 65 / 91 / 90 | 6.5 | 12 | season 6 to 8 | $11.2M |
| Normal, careless | 61 / 84 / 86 | 2.5 | 2 | season 8 to 11 | $4.1M |
| Hard, good calls | 63 / 90 / 89 | 4 | 10 | season 8 | $4.2M |
| Hard, careless | 61 / 82 / 85 | 1 | 3 | season 13 to 15 | $2.5M |

The dearest things are the yacht and the circuit ($9M): for a long, good career. The jet ($4M) is in reach of most.

## Measured (26/12, bots, after PC55 to PC61)

Six careers a region, twelve seasons, good calls: Worlds 2.2 NA, 2.3 EU, 2.2 SAM; Majors 5.8, 4.8, 5.7;
overall 64.8 at the end of the first season, 85 at the fourth, 95 at the ninth. Win rate by strength
gap stays within 4 points of the curve in the three styles. Never away 92.9 at the eighth season, a
night every week 94.8. The tables below are the longer runs of the 24th, still the direction.
First SSL of six careers: 84.4 to 86.4 overall in 3v3, 85.1 to 87.3 in 2v2, in the fifth or sixth season.

## Measured (24/12, bots)

Whole careers, 13 to 36, good calls, Competitive, never away, 6 a row:

| | Worlds by 25 / in all | Majors by 25 / in all | Regionals (of 69) | Chapter 7 |
|---|---|---|---|---|
| NA | 1.8 / 4.5 | 5.3 / 11.8 | 40 | season 8 to 14 |
| EU | 2.5 / 5.2 | 6.3 / 12.7 | 41 | 6 to 14 |
| SAM | 2.2 / 4.3 | 5.0 / 11.2 | 39 | 6 to 21 |

Chapters 2, 3 and 4 come at seasons 0.2, 1 and 2 everywhere, 5 at 2 to 3, 6 at 4 to
5. Overall goes from 63 at the end of the first season to 95 at the tenth and 96 at
its best, then falls to 83. Six careers a row: read the counts as a direction.

Until 24/12 the same bots won 7 to 9 Worlds and 17 to 25 Majors, because late in a
career the other clubs weaken with him. `PC_OFFICIAL.study` is 10 / 11 / 9.5 (was
4 / 4.4 / 4.4), in full for a team of 88 or more that is 10 over its opponent, and
nothing under 78 or 4 behind (`studyLead`; before, it counted against everybody).

Awards in a whole career, before that change: Worlds MVP of the year won 4 to 5.5
times of 12 to 13.5 nominations, regional 4 to 6 of 17.

The time away, overall at each year end (4 careers a row, 8 seasons):

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Never | 62.7 | 70.5 | 77.2 | 82.5 | 86.5 | 89.4 | 91.4 | 93.0 |
| A night every 3 weeks | 64.7 | 73.2 | 80.2 | 85.2 | 88.9 | 91.5 | 93.3 | 94.5 |
| A night every week | 65.3 | 74.1 | 81.0 | 85.9 | 89.5 | 91.9 | 93.5 | 94.7 |

At most 3.0 ahead every 3 weeks, 3.8 every week. A first night is worth 0.6 at 50
overall, 0.2 at 65, 0.1 at 80. Thirty nights and nothing else: 50.4 to 52.9, more
than half of it in the first five. MMR of 30 games: 0 at his level, +52 when he is
150 under it, +118 when he is 450 under (a night he plays: 0, +72, +131).

3v3 rating of a pro who queues 2v2, at each year end: 1365 1586 1694 1895 2037
(1232 1228 1229 1224 1228 before PC43).

Rerun: `PC_SIM=1 npx vitest run src/engine/player/balance.sim.test.ts` (also
`idle`, `match`, `world`, and `soak`: whole careers from 13 to retirement in the
seven regions, looking for dead ends and broken numbers). `PC_OUT` picks the
report file.

## Map

Screens are in `src/components/player`; the area and the view live in the URL's hash
(`go(area, view)` in `shared`).

| System | Engine (`src/engine/player`) | Screen |
|---|---|---|
| Creation | `create` | `CreateScreen`, `create/` |
| Chapters, what to do next | `chapters`, `guide` | `Chapter`, `HomeArea`, `home/`, `Rail` (pages in `pages.ts`, drawn by `PlayerPage`) |
| Week, routine | `week`, `flow`, `days` | `home/Day`, `home/Weeks`, `Routine` |
| Decisions | `story`, `offers`, `life` | `home/Ask` |
| Chats, the guide | `chat` | `chat/` |
| Posts, reputation, content | `social`, `life` (`contentYield`) | `social/` |
| Majors and Worlds, kept brackets | `show` | `event/`, `report/` |
| Training, mechanics | `programs`, `growth`, `config/playerDrills` | `Drills`, `drills/`, `profile/` |
| Ranked, scrims, tryouts | `ranked`, `session`, `scouts`, `board` (top 100) | `home/Score`, `compete/Ranked` |
| Events, matches | `bracket`, `events`, `match`, `moments`, `preview` | `EventScreen`, `MatchRun`, `match/`, `Plan`, `report/EventReport` |
| Time away | `idle` | `home/LiveDock`, `Routine` (`RoutineBoard`), `report/Away` |
| Newsroom, leaderboard | `wire` (notes in `news`), words in `content/player/wireText` | `home/Newsroom`, `compete/News` |
| Awards, best of the world | `awards` (events), `season` (the year), `vote` | `report/EventReport`, `SeasonReview`, `season/` |
| Teams, contracts | `offers`, `team`, `asks` | `team/`, `home/Ask`, `career/wizard/CrestMaker` |
| Money, home, people | `life` | `room/`, `Deals` |
| Car | `garage`, `config/playerGarage` | `garage/`, loader in `lib/garage` |
| World, seasons | `scene`, `calendar`, `season`, `competeView` | `compete/Calendar`, `compete/Rlcs` |
| Ambition of a season | `ambitions` | `Ambition`, `season/NextYear` |
| Story, legacy | `story`, `legacy`, `records`, `stats`, `profileView` | `Record`, `Mentor`, `RetiredScreen`, `retired/` |
| After retiring | `chair`, `config/playerChair`, `engine/career/heir` | `components/career/takeover/ChairDesk` |

Prebuilt 3D, content-hashed, loaded only when a screen asks (`public/_headers` caches
it for good): `public/match-viewer` (repository `rocket-draft-match-viewer`),
`public/garage` (`rocket-draft-garage`) and `public/room` (`labs/room` here, PC77). The
patch `rocket-draft-garage` still needs is in `docs/viewer-patches/`.

`flow.ts` is the only entry the store calls. Every function takes a draft save
and changes it; `store/playerStore.ts` clones, runs and persists. `bot.ts` plays
whole careers for the simulations and tests. Text: `content/copy.player.en.ts`
and `.pt.ts` with a fragment per screen in `content/player/`, read with
`usePlayerCopy()` (French is a lazy chunk, `copy.player.fr.ts`). `PlayerApp`
picks the screen from the save's phase; the area and tab live in the URL's hash.

**Analytics:** `store/playerAnalytics.ts` (pure) reads the events off the save before and
after each write; `playerStore.ts` sends them. A new action that he takes needs its
`what` (the third argument of `act` / `byHand`) if it should be counted. The contract:
`docs/ANALYTICS-EVENTS-2.0.md`, "Player Career".

## Not in yet

- The training games in the 3D viewer (the slot is there, PC45), and a check of their
  difficulty with real hands and on a phone.
- Wheels, boost and goal explosion of his car inside a match (PC46).
- No cloud copy of the save, no profile XP, missions or achievements from it.
- Seasons keep the 2026 format after 2027 (no Club Championship).
- French is complete (PC148): a new string needs EN, PT and FR, or `playerCopy.test.ts` fails.
