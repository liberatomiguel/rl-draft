# Room lab

The source of the Player Career home: the live 3D room and the pictures of its shop. The game only sees what the build
leaves in `public/room` (one hashed engine, hashed pictures, `manifest.json`), through `src/components/player/room/roomApi.ts`.
three.js is a dev dependency and never enters the game's chunks.

- `npm run build:room` builds the engine and every picture (about 10 minutes without a GPU). `-- --engine` builds only the
  engine; `-- --art=dog,home` only those pictures; `-- --packs` the smooth solids and the
  engine (run it after changing a `solid(...)`). Commit `public/room` with the source.
- To look at it: `npx esbuild labs/room/src/lab.js --bundle --format=esm --outfile=node_modules/.cache/room/lab.js`, then
  `node labs/room/serve.mjs` and open `http://localhost:4177/labs/room/`.

| File | What it holds |
| --- | --- |
| `src/room.js` | `createRoom`: what stands where, the camera, clicks, what changed |
| `src/homes.js` | the six homes: walls, light, furniture and the places for his things |
| `src/decor.js` | what each chapter (1 to 8) leaves on the walls, bought or not |
| `src/setup.js`, `lux.js`, `vehicles.js`, `center.js` | what he buys, by level |
| `src/art.js`, `brands.js`, `shots.js` | the shop's pictures |
| `src/stage.js` | light and picture: one quick frame while it moves, many added up at rest, then nothing |
| `pack.mjs`, `src/packs.js` | the smooth solids, worked out by the build and read by the engine |
| `src/geo.js`, `kit.js`, `skin.js`, `props.js`, `views.js` | shapes, the bench that merges them, surfaces, small props, window views |

A thing keeps its id everywhere: `RoomThing` in `roomApi.ts`, the config's gear and lux ids, the keys of the manifest.
