# Patches for the 3D repos

Made on copies while other sessions were editing the repos. Apply each with `git apply <file>` at the root of its repo, then delete it here.

- `2026-12-24-garage-engine.patch`, for rocket-draft-garage (0.4.0 to 0.4.1): `bare` (the car alone on a transparent canvas), `spin`, `wheelZoom`,
  `thumbBackground`, `still(look)`, finish thumbnails, and a second entry, `skin.<hash>.js` (`paintSkin`), that paints a livery without three.js.

- `2026-12-26-player-mechanics.mjs`, for rocket-draft-match-viewer (0.11.0 to 0.11.1). The 0.11.0 sources were not at hand, so it replaces exact
  text in the built worker: `node docs/viewer-patches/2026-12-26-player-mechanics.mjs` reads `worker.MVIL4VUE.js`, writes the new hashed worker and
  the manifest, and writes nothing if a text is missing. Port it to the sources before the next viewer build, or the build drops it. It adds
  `mechs` to a script player: a level from 0 (never) to 4 (at every chance) for each `MechId` of `src/config/playerCareer.ts`. A player without
  `mechs` plays exactly as in 0.11.0.

The own-car patch is part of `rocket-draft-match-viewer` since 24/12 (0.11.0 sources, not committed there yet).
On Git Bash, build the viewer with `MSYS_NO_PATHCONV=1`, or `--base /match-viewer/` becomes a Windows path and no model loads.
