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

## Type baseline (fixed in the font files, Miguel's call 07/12: "Edit the font")

Miguel (07/12): "algumas letras ficam um pouco abaixo da linha de alinhamento do resto da fonte ...
nos títulos da preleção do coach e nas notificações de email e notícia".

- **Not a missing glyph.** Industry covers every Latin-1 character the game prints (canvas width
  test in the dev build, weights 500/600/700); nothing falls back to Barlow.
- **Not CSS.** The baseline is shared by every glyph on a line; ascent/descent overrides,
  `size-adjust`, `text-rendering` and a second `@font-face` with `unicode-range` all keep it.
- **Root cause: Industry's TrueType hinting** (FontForge/ttfautohint-style instructions in the
  files). The outlines of **a, b, d, u** and their accented forms dip only 4–6 units (of 1000) under
  the baseline, but each glyph's hinting places the *inside* of the bowl first, anchored to the
  baseline and rounded **down** (below 42 ppem), then puts the bottom stroke a rounded thickness
  under it. Whenever the thickness rounds up, the bottom lands a full pixel below the baseline. In
  Chrome on Windows (hinting applies at every size we use) that is the case at most UI sizes, in
  every weight: measured pixel by pixel on a canvas, the original files put a full-strength pixel
  row under the baseline for those letters at 11–13, 15–24, 28, 32, 40 px and more (it varies by
  weight), never for n, o, x, e, h, l. The earlier "16 units at 1000 px" reading was this hinted
  outline (Chrome draws big text from the outline hinted at 64 px), not the design.
- **The fix (#354).** `scripts/fix-industry-baseline.py` (fontTools + brotli from PyPI) edits the
  five `src/app/fonts/industry-*.woff2` files: in each of the 21 affected glyphs a weight (a b d u
  à á â ã ä å ā ă ď đ ù ú û ü ū ů ű), the two roles are swapped (the bottom point is anchored to
  the baseline, the inside is placed from it), the reference points the original left are restored,
  and the overshoot points move onto the baseline (4–6 units, invisible). Only `glyf`/`loca`/`head`
  change; `maxp` limits hold; Chrome's font sanitizer accepts the files. The script is idempotent
  (`--check` exits 1 if anything is left to fix) and re-creates the committed files exactly, so a
  future Industry update is one command away.
- **Verified** (canvas, Chrome on Windows, 11–64 px, weights 500/600/700, 700 italic, 900): no
  letter reaches below the baseline, and the x-height and ascender tops of a/u/b/d stay level with
  n/o/x/e and h/l at every size. Rejected alternatives, measured: dropping the four glyphs'
  hinting fixes the bottoms but leaves a/u and b/d one pixel shorter than their neighbours at
  12/13/17/19/28/32 px; removing only the minimum-distance flag changes nothing.
- **Licence.** The files are Fort Foundry's (© 2014 Mattox Shuler); Miguel chose to edit them
  knowing it applies only if the webfont licence allows modification (his call, 07/12).

Decision **#354**: the Industry webfonts ship with the baseline fix above; replacing them means
re-running `python -I scripts/fix-industry-baseline.py`.
