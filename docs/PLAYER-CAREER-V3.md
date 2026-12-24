# Player Career, third pass: the working spec

Written 2026-12-24, for the agents building it. When it ships, what is still true
moves to `PLAYER-CAREER.md` and this file goes.

Miguel on what exists today: "está tudo muito simples, muito mal feito",
"extremamente superficial". He is right about the screens, not about the engine:
chapters, world, economy, offers, matches and awards are deep and tested. **This
pass makes the mode worth looking at and playing**, and reworks what he asked for by
name: the time away, the games on the stage, the garage, the manager's chair.

His design document: `C:\Users\Miguel\Downloads\rocket-draft-player-career-gdd-v2.md`
(11k words: `grep -n "^#"`, then read your sections only). Engine map and decisions:
`docs/PLAYER-CAREER.md`. UI rules: `DESIGN.md` (read it whole, it is short).

## What he asked for (24/12), in his words

- "gosto da ideia de termos capítulos, com o momento de vida e objetivos."
- "os treinamentos podem ser interativos como mini-games, mas depois de jogar a
  primeira vez você pode deixá-los automáticos."
- "ranked 3v3, 2v2 e 1v1, e melhorar habilidades específicas em cada um dos modos, e
  pode assistir os jogos em 3d."
- "precisamos pensar como fazer o motor base funcionar, como os dias avançam sem
  ficar chato."
- "conforme melhoram as estruturas e os salários, você vai desbloqueando novas
  maneiras de se desenvolver, de manter seu humor (comprar coisas para seu conforto)".
- "no endgame, é você ter coisas realmente caras para comprar, com benefícios reais,
  e poder inclusive investir em algumas fontes que te tragam renda passiva".
- "ao terminar sua carreira, será oferecido você continuar como manager do time em
  que está se aposentando."
- "você terá seu carro que poderá ser personalizado, comprando itens com dinheiro do
  jogo."
- "jogos sempre com o visualizador 3d, mas precisamos pensar em como não deixar muito
  chato." The **player camera is the only camera of this mode**.
- "sobre o idle, a ideia é que você saia e o jogo continue jogando ranked e
  treinando. pode jogar várias partidas, mas os ganhos serão bem reduzidos, comparado
  com os jogos ativos."
- "os minigames de treinamento, futuramente serão feitos no visualizador 3d também
  [...] podemos preparar para recebê-los."
- "precisamos deixar o modo mais bonito, mais completo, mais organizado, mais bem
  feito." The manager's career is the bar (`src/components/career/**`).

## What he has turned down before (do not repeat)

- Hand-drawn SVG icons and illustrations as art: "horrorosos". Art is the game's own:
  3D renders (car, room), special card photos, org logos, rank emblems, crests.
- Screens stripped to text rows ("só texto puro, sem nenhum visual, nenhuma
  hierarquia"). Also the opposite: tiles full of text, "muito poluída".
- Gradients, glows, metal frames on UI ("degradês clichês de IA"). Flat colour.
- Everything grey. Equal stacked cards. Two straight columns. A box in a box.
- Pop-ups in the middle of a match. Confusing paths: several buttons of equal weight.
- Long explanations. A card that stretches into blank space.

## The shape of a day (what keeps the calendar from being a chore)

1. **One button moves the career**, in the hero of Home. It does the recommended
   thing with the routine and stays on the page: the day's cell fills in, the figures
   move, the next day lights up. Playing it by hand (a drill, a ranked night on the
   stage) is the second button and is worth more.
2. **"To the next event"** runs whole weeks in the same place, the strip sliding, and
   stops for whatever needs him.
3. **Games are watched when they matter.** By default a ranked night opens the stage
   for its deciding games; the others flip by as results. He can always ask for all
   of them, or for none.
4. **Something new every session:** a chapter goal within reach, a purchase that shows
   (the room, the car), a story of the RLCS, a game worth watching again.
5. **He leaves it on and comes back to a report** he can enjoy: the night's games, the
   rank's line up and down, the best game to watch in 3D.

## Fronts and who owns what

Everybody works in this one worktree at the same time. **Touch only your files.** The
shared ones (`types.ts`, `create.ts`, `heal.ts`, `playerStore.ts`, `playerCopy.test.ts`,
`player.test.ts`): small edits of your own lines, re-read right before each edit, never
reformat. Commit nothing, stash nothing, switch no branch.

| Front | Owns |
|---|---|
| **Stage** (the lead) | `src/components/player/match/**`, `MatchRun`, `SessionScreen`, `EventScreen`, `Plan`, `Pitch`, `src/components/match/viewer/**`, `src/engine/career/viewerScript.ts`, copy `content/player/match.*` |
| **Drills** | `src/components/player/drills/**` (new), `Drills.tsx`, copy `drills.*` |
| **Room** | the lab `C:\Users\Miguel\CLAUDE\rocket-draft-room` (new), `public/room/**`, `src/components/player/room/**` (new), `Room.tsx`, `LifeArea.tsx`, `Deals.tsx`, copy `room.*` |
| **Garage** | `src/components/player/garage/**` (new), `src/lib/garage/**` (new), `src/config/playerGarage.ts`, `src/engine/player/garage.ts`, `public/garage/**`, the viewer patch (`docs/viewer-patches/`), copy `garage.*` |
| **Engine** | `src/engine/player/**` except the files named here, `src/config/playerCareer.ts`, copy `away.*`, `wire.*` |
| **Chair** | `src/engine/player/chair.ts` (new), `RetiredScreen.tsx`, the manager's side of the hand-over, copy `chair.*` |
| **Screens** (second wave) | `PlayerApp`, `Rail`, `shared`, `HomeArea`, `Chapter`, `CreateScreen`, `PlayerArea`, `CompeteArea`, `TeamArea`, `Reports`, `SeasonReview`, the rest; copy `home.*` |

## Rules every front keeps

- `AGENTS.md`: logic only in `src/engine` (pure, seeded RNG); numbers in
  `src/config/player*.ts` (**never `balance.ts`**: it marks duel links stale); every
  string in EN and PT, same keys; `AppLink`; asset URLs from `src/lib/assets.ts`; no
  server code; three.js never enters the game's chunks (prebuilt, content-hashed files
  in `public/`, loaded like `viewerApi.ts` does).
- Saves: persist version stays 1. A new field is optional or filled in `heal.ts`;
  every save in `public/zz-saves/` must keep opening.
- Copy: your own fragment file. The old groups in `copy.player.*.ts` may be edited
  when they describe your screen; delete keys you leave unused. No em dash, no "·".
  Sentence case, except titles and buttons. Miguel reads PT: write it well.
- Text 13 px at least, 15 px for body. 44 px touch targets. Works at 375 px with no
  sideways scroll. `prefers-reduced-motion` respected. Animate transform and opacity.
- Files stay short and flat: no speculative options, no comments that restate code.
- **One heavy job at a time on this PC** (tsc, vitest, a build, a sim): take the lock
  first, `until mkdir "$SP/heavy.lock" 2>/dev/null; do sleep 3; done`, and `rmdir` it
  right after, also on failure. `SP` is
  `/c/Users/Miguel/AppData/Local/Temp/claude/s/996712981773/scratchpad`.
  Run only the test files you need. Never start a second dev server.
- Look at your work. The dev server is `http://localhost:3270`. Use your own origin,
  so your save is not the others': `http://<front>.localhost:3270/player`
  (`drills`, `room`, `garage`, `engine`, `chair`, `screens`). To load a save: open
  `http://<front>.localhost:3270/zz-saves/<name>.json`, run
  `localStorage.setItem('rocket-draft:player:v1', document.body.innerText)`, open
  `/player`. Saves: `day1`, `chapter1`..`chapter7` (chapter openings), `ch2`..`ch7`
  (mid chapter), `meet`, `offers-indie`, `offers-org`, `event-*`, `report-*`,
  `review0`..`review22`, `retired` (list the folder). Open **your own tab**
  (`tabs_create`) and pass its `tabId` in every call. Check 1440 × 900 and 375 × 812,
  and put the viewport back with preset "desktop". WebGL is slow in the pane (a few
  frames a second): that is the pane, not your code.
- The page may break for a minute while another front is mid-edit. Wait, retry, and do
  not fix files that are not yours: tell the lead in your report.

## Contracts between the fronts

```ts
// components/player/garage/CarStage.tsx
<CarStage s={save} className? spin? interactive? />   // his car, live 3D, with a still until it is ready
<CarStill s={save} className? size? />                 // a cached picture of it (cards, rail, lists)

// components/player/room/RoomStage.tsx
<RoomStage s={save} className? focus?: GearId | LuxId | null onPick? />
<ItemArt id={GearId | LuxId | StaffId...} level? className? />   // a render of the thing, for the shop

// engine/player/wire.ts
interface WireStory { id: string; k: WireKind; s: number; w: number; p: Record<string, string | number>; refs: { id: string | null; n: string }[]; weight: number; me?: true }
wireOf(s: PlayerSave): WireStory[]        // newest first; the lead story is the heaviest of the week

// components/player/drills/registry.ts
interface DrillProps { drill: DrillId; level: number; seed: number; tone: string; onDone: (perf: number) => void }
// a drill is `canvas` today; `viewer` is the slot for the games the 3D viewer will bring
```

The save gains: `garage` (config and owned items), `view.pace` (`"key" | "all" |
"none"`), `view.speed`, `view.replays`, the new `idle` fields, `chair` (what he chose
after retiring).
