# Patches for the 3D repos

Made on copies while other sessions were editing the repos. Apply each with `git apply <file>` at the root of its repo, then delete it here.

- `2026-12-24-garage-engine.patch`, for rocket-draft-garage (0.4.0 to 0.4.1): `bare` (the car alone on a transparent canvas), `spin`, `wheelZoom`,
  `thumbBackground`, `still(look)`, finish thumbnails, and a second entry, `skin.<hash>.js` (`paintSkin`), that paints a livery without three.js.

The own-car patch is part of `rocket-draft-match-viewer` since 24/12 (0.11.0 sources), and the player mechanics (`mechs`) since 0.12.0 (28/12); neither is committed there yet.
On Git Bash, build the viewer with `MSYS_NO_PATHCONV=1`, or `--base /match-viewer/` becomes a Windows path and no model loads.
