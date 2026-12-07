# rc.4 F7 — Operations CTA and the type baseline (integrator)

## Operations on HQ

Miguel (07/12): "melhorar a visualização das operations no HQ, o cta deve ser laranja para deixar
claro que um upgrade está disponível."

- `hub/OperationsBlock.tsx`: when the next facility level is one the board signs and the org can
  pay for today (`nextPurchaseLineOf(...).canBuy`), the block reads in orange: a dot beside the
  OPERATIONS title, the facility's next level segment in orange, an orange-tinted "Upgrade
  available" box with the level's effect and the upkeep it adds, and the **primary (orange)**
  Upgrade button. Otherwise the box stays neutral (blue tint) with the reason (board confidence,
  frozen, money).
- Each facility's level is drawn as one segment a level (built in blue) instead of a thin bar.
- Phone row (`hub/HubGlance.tsx`): "Upgrade available: <name> · <price>" in orange when ready.
- Copy: `orgmode.ops.available` (EN "Upgrade available", PT "Ampliação disponível").

Decision **#353**: the HQ's Operations upgrade is an orange (primary) button when an upgrade is
available, a deliberate exception to "one filled button per screen" (DESIGN.md), at Miguel's request:
an available upgrade must be seen at a glance. When nothing can be built the block has no filled
button.

## Type baseline (diagnosed; the fix needs Miguel's call)

Miguel (07/12): "algumas letras ficam um pouco abaixo da linha de alinhamento do resto da fonte ...
nos títulos da preleção do coach e nas notificações de email e notícia".

- **Not a missing glyph.** Industry covers every Latin-1 character the game prints (canvas width
  test in the dev build, weights 500/600/700); nothing falls back to Barlow.
- **Root cause: the Industry files themselves.** Measured with `measureText().actualBoundingBoxDescent`
  at 1000 px: **a, b, d, u** (and ã, á, …) reach 16 units (0.016 em) below the baseline in every
  weight, while the other round letters (c, e, o, s) and all capitals sit exactly on it (0). In a
  normal font every round letter overshoots alike, so nothing stands out; in Industry only those
  four do.
- **Why it shows at UI sizes.** Chrome snaps the text baseline to a whole pixel (verified: offsets
  of 0/0.25 px render identically, 0.5/0.75 px move one pixel; `text-rendering: geometricPrecision`
  does not change it). So the 0.24–0.27 px dip at 15–17 px always spills into the pixel row under the
  baseline, and those letters read one pixel low. It happens in every mixed-case use of the display
  face (team-talk cards, toast and inbox headlines, article titles); caps titles are unaffected
  (only Q and Ç descend, by design).
- **CSS cannot move single glyphs** (the baseline is shared by every glyph on a line; ascent/descent
  overrides, `size-adjust` and a second `@font-face` with `unicode-range` all keep the dip).
- **Options for Miguel:** (1) lift a, b, d, u and their accented forms by 16 units in the five
  Industry webfont files (an invisible fix everywhere; only if the Fort Foundry licence allows
  modifying the files; needs fontTools from PyPI); (2) set the mixed-case display text that is
  small (cards, toasts, inbox) in caps, or in the text face.
