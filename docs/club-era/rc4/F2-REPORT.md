# rc4 F2: the managed series flow (report)

Branch `club-era/rc4-f2-manage`, worktree `.claude/worktrees/rc4-f2`. Brief: `RC4-SPEC.md` §F2.
Nothing was pushed, built or deployed. No copy was added, no save field was added, the engine
did not change, and `BALANCE_VERSION` was not bumped (see Tests). Line references are to `644e86bd`
(HEAD before F2) unless they say otherwise.

## What Miguel will see

- A managed series ends, Continue, and the next series' plan is on screen right away (about
  0.14 s, measured). The Match Center no longer shows the previous series and then the one just
  played before it.
- "Skip to the result" on the plan, and "Skip series" during a game, land on the end of THAT
  series (score, games, players). The end stays 3 s and the day moves on by itself, so a skip is
  still one click. Continue moves on at once.
- After the last series of the day, or after an elimination, Continue opens the event's result
  (or Saturday's verdict) at the top of the page. The 30 s of AI rounds that used to play first
  are gone (Manage only; Watch keeps them).
- A reload, or a trip to HQ and back, reopens the room where it was. The game that was on screen
  restarts from its kickoff, and an end stays on its end. Before, a reload during the reveal
  replayed the finished series game by game, and a reload during a game dropped that game.
- Each step opens with the top of the room in view: the matchup, the live board, the result.
  On the phone, Skip and Continue sit in the same bottom row.
- Reduced motion: the extra Continue that opened each series and the "See results" click at the
  end of the day are gone.

## The state machine

```
LEVELS (prefs, setMatchdayLevelFlow / matchdayLevelOf)
  Result  quick + playbackDefault "instant": instant results, the day's result only
  Watch   quick + playbackDefault "full": the coach plans; the classic playback reveals the
          rounds one by one, the user's series beat by beat in the Match Center (F2 left it as is)
  Manage  custom + stopAt "every": every user series opens the SERIES ROOM
          (an old save on stopAt "playoffs": Swiss series stay the coach's and are revealed the
           classic way; playoffs, and every series of a two-day event, open the room)

HQ ── Advance / batched Advance / autoplay ──▶ stop on the matchday (continueKind ≠ "advance")
HQ ── Continue ──▶ lobby (F1) ── Watch ──▶ EVENT PLAYBACK (EventScreen › EventPlayback)

EVENT PLAYBACK, Manage
  rounds played but not on screen ── the clock reveals them (AI results pop in) ──┐
                                                                                 ▼
  userSeriesGate(save, t)   "play"  stepEventRound plays the round (no user series in it)
                            "open"  R376: opened AT ONCE (userSeriesDueOf → playEventRound → its plan)
                            "wait"  the room holds the round (deskReady); the event bar hides

  SERIES ROOM   moment = roomMomentOf(games played, series over, whistles seen)
    PLAN ── Play the series ──▶ LIVE game k ── final whistle ──▶ coach's read, 3.5 s
     │                           │  ▲                            (chips: style, sub, timeout)
     │                           │  └── BREAK: the timeout if called, playSeriesNext ◀──┘
     │                           ├── Skip game ──▶ that game's final whistle
     │                           ├── Pause · speed 1/2/4× · Timeout (called for the next break)
     │                           └── Skip series ──┐
     └── Skip to the result ───────────────────────┤  delegateSeries: the coach plays the rest
                                                   │  with the plan on the board
                                                   ▼
    END ◀── last whistle                 END after a skip ── 3 s (skipEndHoldMs) ──┐
     └── Continue ──────────────────────────────────────────────────────────────────┤
                                                                                    ▼
        R375 continueUserSeriesFlow: ONE write; everything it played counts as shown
         ├─ the next user series is due ──▶ its PLAN, the same day (Swiss rounds, bracket days)
         ├─ the day's stop (a two-day event's Saturday) ──▶ Saturday's verdict, top of page ──▶ HQ
         └─ the event's end (out, or champion) ──▶ the event's result, top of page ──▶ HQ
        One series a day (a league round, a Cup tie): PLAN ──▶ END ──▶ the event's result.

RELOAD at any moment. The save says what was PLAYED. The session cursor
(sessionStorage rd:career:series:<seed>:<event>:<round>) says what was SHOWN.
  plan → plan · live game k → game k from its kickoff · coach's read → the next game ·
  end → end (it waits for Continue) · a new tab → every game played counts as seen
```

The same diagram, at room level, heads `src/components/career/event/seriesRoomModel.ts`.

## Root causes

1. **"The next game shows, then after advancing the previous one comes back."** At a series'
   end, Continue (`EventScreen.tsx:1021–1026`, `continueFromDesk`) called `playEventRound()` and
   left the rounds it played to the classic reveal clock (`EventScreen.tsx:643–727`). Before
   revealing the first of them, the clock paused for `roundGapMs`, 1.6 s (`:714`). During that
   pause the Match Center fell back to `lastUser` (`:847–855`, chosen at `:864`), which is the
   user's PREVIOUS series. The clock then showed the series just finished again: its banner
   lingered for `userSeriesLingerMs`, 3 s (`:701`, `:704`), while the AI results ticked in. Only
   after `advanceMs` (`:727`) did the next plan open. That is about 5–7 s per series of content
   the player had already passed. Two sources of truth disagreed: the save (the rounds played)
   and the screen's reveal state (`revealedRounds`, `liveRoundsRef`). The room updated only the
   save.
2. **"Skipping breaks the whole flow."** The plan's "Skip to the result"
   (`SeriesRoom.tsx:191`) called `onContinue()` right after `delegate()`, so the room never
   showed the series' end. The screen went straight into (1): the previous series first, then
   the skipped series' banner in the Match Center.
3. **A reload or a trip to HQ during that reveal replays the series game by game.**
   `liveRoundsRef` (`EventScreen.tsx:641`) lives only in the component's memory. After a remount,
   `playedLive` (`:716`) was false, so the clock replayed the finished series beat by beat. This
   is the longest form of "the previous game comes back".
4. **A reload during a game dropped the game on screen.** On mount, the room's `watched` started
   at `games.length` (`SeriesRoom.tsx:103`). The game being watched counted as seen, so the room
   jumped to the next game, or to the end, and gave the score away.
5. **The room's key** was the round key (`SeriesRoom.tsx:85`). Round keys repeat from event to
   event (`sw:0`, `po:0`), so series from two events could share one room's state.
6. **Friction.** The first series of a day waited `advanceMs` behind a "Next up" Match Center
   before its plan opened (a flash, `:727`). Under reduced motion the clock is off (`:645`):
   each due series waited for the event bar's Continue (`:1067`), and the day's result waited for
   "See results" (`:1062`). After the last series, or an elimination, Continue first revealed
   every remaining AI round, about 30 s on a regional day, before the result.

Suspects from the brief that I checked and ruled out:
- Effects that re-sync from a stale save: none found in the room. The break effect is guarded
  by `playedRef`.
- The series index after a delegate: delegate plays out the same `userSeries`, and its round
  key does not move.

Left as it was: in Manage, the event bar's "Sim to end" stops at the next series' plan
(`simEventToEnd` → `playRoundsOn` opens it, the slice-3 rule). With R376 that bar is rarely on
screen in Manage.

## What changed

| File | Change |
|---|---|
| `src/store/careerFlow.ts` (block `// rc4 F2:` after `delegateUserSeriesFlow`) | `continueUserSeriesFlow` handles Continue at a series' end in ONE write. It plays the series' round and every round after it, up to the next managed series (opened on its plan), the day's stop or the event's end. It plays the same rounds, in the same order, on the same RNG cursors as stepping, and returns the same save when there is nothing to continue. `userSeriesDueOf` is true when a Manage event's next round holds the user's series and the series is not opened yet. |
| `src/store/careerStore.ts` | New `continueSeries` action. |
| `src/components/career/screens/EventScreen.tsx` (series parts, marked `// rc4 F2`) | The R376 effect opens a due series at once. `continueFromDesk` is now one write: everything played is marked as shown, the day's results count as seen (reduced motion), and the page scrolls to the top when the day is done. |
| `src/components/career/event/SeriesRoom.tsx` | The moment comes from `roomMomentOf`. Adds the session cursor and a key with the event id. A skip lands on this series' end, holds 3 s, then moves on. Each step anchors at the room's head (`scroll-mt-28 sm:scroll-mt-40`). |
| `src/components/career/event/seriesRoomModel.ts` (new) | The moments and the cursor as plain functions, with the diagram in the header. |
| `src/config/balance.ts` | `MATCH_LIVE.skipEndHoldMs: 3000`. |

## Clicks

Every day below also costs the entry and the exit, which are F1's and unchanged: the HQ
Continue, the lobby's Watch, and the result's Continue back to HQ.

| Day | Path | Before | After |
|---|---|---|---|
| Swiss day, N series (classic qualifier, SAM Regional Series stop; 5 series in the runs) | watch each series | 2 per series, 2N+3 = 13. After each Continue, 5–7 s of the previous series and the finished one; about 30 s of AI rounds before the result | 2 per series, 13. The next plan about 0.14 s after Continue; the result at once |
| | skip each plan | 1 per series, N+3 = 8. Each skip went into (1), and the room never showed its result | 1 per series, 8. Each skip lands on that series' end for 3 s, then the next plan |
| | Play, then "Skip series" | 3 per series (Play, Skip series, Continue) | 2 per series |
| Bracket day (Club Kick-Off London Saturday, 24-team double elimination: 5 series, 3-2) | watch / skip | 13 / 8, with the reveals of (1) | 13 / 8 |
| Cup tie (EU Regional Cup, Round of 32) | watch | 5: HQ Continue, lobby Watch, Play, Continue, result Continue | 5 |
| | skip | 4 | 4 (the end holds 3 s, then the result) |
| Any day, reduced motion | | +1 per series (the bar's Continue that opened it), +1 "See results" | none |

The Swiss day, London Saturday and the Cup tie were played in the browser before and after
(watch, and skip followed by Continue). The skip-and-hold counts follow from the code: the hold
was added last and was not clicked through in the browser (see Not verified). No confirmation
appears anywhere in the flow.

## Decisions (R375–R382, for ROAD-TO-WORLDS-DECISIONS)

- **R375, Continue no fim de uma série gerenciada é uma escrita só:** o Continue joga a rodada da série e todas as seguintes até o plano da próxima série do usuário, a parada do dia (o fim do sábado de um evento de dois dias) ou o fim do evento (`continueUserSeriesFlow`). São as mesmas rodadas, na mesma ordem e nos mesmos cursores do passo a passo de `stepEventRound`, e tudo o que foi jogado conta como já mostrado. A tela nunca volta à série que acabou nem à anterior (o fallback do Match Center).
- **R376, a série devida abre na hora:** quando a próxima rodada do Manage tem a série do usuário e tudo o que foi jogado já está na tela, o plano abre sem a batida do relógio (0,6 s). Com movimento reduzido, abre também sem o clique em Continue antes dele (`userSeriesDueOf`).
- **R377, pular leva ao fim daquela série:** "Skip to the result" no plano e "Skip series" ao vivo entregam a série ao técnico com o plano escolhido. A sala para no fim DESSA série (placar, jogos, números), nunca num jogo nem na série anterior. Depois de um pulo, o fim fica 3 s na tela (`MATCH_LIVE.skipEndHoldMs`) e o dia segue sozinho; o Continue segue na hora. Pular continua sendo um clique (#233). Uma série assistida até o fim espera o Continue.
- **R378, recarregar retoma exatamente:** a sala guarda, por série e por sessão (sessionStorage, nunca no save), quantos apitos finais o jogador viu. Um reload ou uma ida ao HQ reabre no jogo que estava na tela, a partir do kickoff, ou no fim. Uma aba nova conta como vistos os jogos já jogados.
- **R379, uma sala por série de um evento:** a chave da sala e do cursor leva o id do evento, porque as chaves de rodada se repetem de um evento para outro. O momento da sala (plano, ao vivo, intervalo, fim) sai só dos jogos do save e dos apitos vistos, e só anda para a frente.
- **R380, cada passo abre no topo da sala:** o plano, o jogo ao vivo e o fim abrem com a cabeça da sala no alto da tela (o confronto, o placar ao vivo, o resultado), nunca no meio do cartão onde o passo anterior foi rolado. No celular, Skip e Continue ficam na mesma linha de baixo.
- **R381, o último Continue do dia vai direto ao resultado:** depois da última série do dia, ou da eliminação, o Continue abre no topo da página o resultado do evento ou o veredito do sábado. Some a revelação das rodadas da IA (cerca de 30 s num regional) e some o "See results" do movimento reduzido. O modo Watch não muda.
- **R382, mesmos resultados que o passo a passo:** jogar, pular em qualquer momento, recarregar depois de cada escrita e trocar para Watch no meio produzem o mesmo evento, jogo a jogo, que o caminho antigo (`careerMatchday.rc4.test.ts`). Nada muda na engine nem nos cursores de RNG, e o save não ganha campo novo.

## DESIGN-DECISIONS (#336–#338)

- **#336 The room is the only surface of a managed series.** Before rc4, the series room showed the series and then the playback clock revealed the same round again: during the round gap the Match Center fell back to the user's previous series, then the finished series' banner lingered. From rc4, the room's Continue is one store write and everything it played is marked as revealed. In Manage, the Match Center never re-shows a series the room has shown, and the day's AI rounds are read in the results (ticker, bracket, digest) instead of being revealed one by one. Watch keeps the classic reveal.
- **#337 Each step anchors at the room's head.** The plan, live and end steps open with the room's head at the top of the viewport, under the sticky bars. On the phone, the live dock and the end's Continue share the bottom row, so the action stays in place. On desktop the primary button still sits at the bottom of the card, and the card's height differs from step to step (plan, end), so the button moves. A docked action bar would fix that; it is a question below. The coach's read chips also open at the head of the live dock at each whistle, which pushes the desktop buttons down one row for 3.5 s.
- **#338 A skip holds its result, then moves on.** #233 counts one click to skip. Landing on the series' end after a skip shows the player the score he skipped to, but waiting there for Continue would make a skip cost two clicks. So the end holds for `MATCH_LIVE.skipEndHoldMs` (3 s, the length of the classic linger on the user's series) and then the day moves on by itself; Continue moves on at once. A series watched to its end, and an end reopened by a reload, wait for Continue.

## Tests and probes

- `src/store/careerMatchday.rc4.test.ts` (new, 9 tests). Store-level sequences driven the way
  the room drives them, each checked against the classic step-by-step drive:
  - a regional, from the Swiss into the bracket (plan → games → end → the next plan);
  - "Skip to the result" from every moment;
  - a JSON reload after every write;
  - the qualifier's last Continue landing on the day's result;
  - a single tie (a league round or a Cup tie);
  - a Major: Saturday's last Continue lands on the pause, and Sunday opens on its first plan;
  - what continue and due refuse;
  - a switch to Watch in the middle of a series.
- `src/components/career/event/seriesRoomModel.test.ts` (new, 6 tests): the room's moments
  only move forward; a skip from any moment lands on the end; a reload at any moment; the
  coach's read counting its whistle; a new tab; the cursor key carrying the event.
- Results: before the skip hold, both files passed (15/15). The final run is queued behind the
  heavy lock: the two files above, `careerMatchday.rc9`, `careerMatchday`,
  `careerMatchdayIdleRound`, `CareerMatchCenter`, `clockPlayback`, `liveModel` and
  `persistContract`, then the hash tests, `tsc` and eslint on the touched files.
- `src/store/careerMatchday.rc4.fixtures.probe.test.ts`: off by default. With `MD_RC4_FIX=1
  MD_RC4_FIX_OUT=<dir>` it writes the Manage saves used in the browser, on the morning of each
  matchday (12 saves):
  - an EU partner takeover: Kick-Off London, a Regional Cup tie, the Cup final, an unofficial
    cup, a league round, the Finale;
  - a SAM takeover: the Kick-Off Open Swiss, a Regional Series stop, an unofficial cup;
  - a founded club: the qualifier, the regional, an unofficial cup.
- Browser (dev server, 1280 and 375): the classic qualifier, the SAM Regional Series stop, the EU
  Regional Cup tie and London Saturday were played on the old code and again on the new code.
  Across those runs, series were:
  - watched;
  - skipped from the plan and live;
  - reloaded in the middle of a game (the room reopened on the same game).

  Not every event got every path. The game results matched the runs on the old code, because
  the flow is deterministic. The model test covers reloads at the other moments.

## Screenshots (`docs/club-era/rc4/shots/F2-*.jpg`, EN, each under 50 KB)

These were taken before the skip hold was added. The hold does not change any layout.
- `F2-1280-live.jpg`: a live game in the room (SAM Regional Series, Swiss round 1). The live view
  itself did not change.
- `F2-1280-end.jpg`: that series' end.
- `F2-1280-next-plan.jpg`: the next series' plan, right after Continue, with no Match Center in
  between.
- `F2-1280-cup-plan.jpg`, `F2-1280-cup-skip-end.jpg`, `F2-1280-cup-result.jpg`: an EU Regional
  Cup tie: the plan, the end after "Skip to the result" (now held 3 s), and the result at the top
  of the page.
- `F2-1280-london-saturday.jpg`: Club Kick-Off London, Saturday's verdict after the last
  Continue.
- `F2-375-plan.jpg`, `F2-375-live.jpg`, `F2-375-end.jpg`, `F2-375-result.jpg`: the same Cup tie
  on the phone. The live dock (Timeout, Pause, speed, Skip game, Skip series) and the end's
  Continue use the same bottom rows.

## Not done or not verified

- **Not clicked through in the browser:**
  - the skip hold (3 s, then the day moves on), added after the browser runs;
  - reduced motion (verified by reading the code and by the store tests only);
  - the other event kinds: the classic regional, the Kick-Off Open's Swiss and finals, Regional
    Series Finals, League Opens, the Challenger League and its playoffs, a league round, the Cup
    final, the Finale, the unofficial cups. The store tests cover a regional, a qualifier, a
    single tie and a Major.
- **The desktop action position** still follows the card's height (#337), and the coach's read
  chips push the live buttons down one row at each whistle.
- **Watch** keeps its reveal, unchanged.

## Seen, not mine or not investigated

- **"TIMEOUT USED" without a deliberate press:** in one scripted run on the old code, a timeout
  was spent before game 2, and the end text confirms it. Only the Timeout button or the coach's
  read chip can queue it. The likeliest cause is my scripted click landing on a chip that
  appeared at the whistle (see #337). Not reproduced.
- **Cup prize:** two runs of the same Cup tie paid $869 and $875. The HQ modals were closed on
  different pages between the runs. Not investigated (F1/F5).
- **HQ modals on the event page:** during a run, the training cycle report modal opened on the
  event page as well as on HQ. Each run closed it on a different page (F1/F3).

## Questions for Miguel

1. After a skip, should the end hold for 3 s and move on by itself (one click, as #233 says), or
   wait for Continue (two clicks, but the result stays as long as you want)?
2. After an elimination in Manage, the AI rounds are no longer revealed one by one: you land on
   the result, and the bracket and the ticker are in it. Do you want the reveal back as an
   option?
3. On desktop, should the room's actions sit in a docked bar at the bottom of the screen (like
   the phone), so Play, Skip and Continue never move?
