# Patches for the two 3D repos

Made on copies while other sessions were editing the repos. Apply each with `git apply <file>` at the root of its repo, then delete it here.

- `2026-12-24-own-car.patch`, for rocket-draft-match-viewer (0.10.0): a car may wear a livery of its own.
  `ViewerOptions.skins` and `MatchViewer.setSkins([{ car, body?, livery, finish? }])`, where `livery` is a canvas or an image URL on the kit's UV atlas.
  That car leaves its team's instanced paint for one more draw call. Its trim, lights, boost, goals and HUD stay the team's. The game already ships this build.
- `2026-12-24-garage-engine.patch`, for rocket-draft-garage (0.4.0 to 0.4.1): `bare` (the car alone on a transparent canvas), `spin`, `wheelZoom`,
  `thumbBackground`, `still(look)`, finish thumbnails, and a second entry, `skin.<hash>.js` (`paintSkin`), that paints a livery without three.js.

On Git Bash, build the viewer with `MSYS_NO_PATHCONV=1`, or `--base /match-viewer/` becomes a Windows path and no model loads.
