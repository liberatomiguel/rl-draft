# Rank images — MENU art set

Drop one PNG per rank here (shown on the home screen). Exact filenames:

```
unranked.png
bronze.png
silver.png
gold.png
platinum.png
diamond.png
champion.png
grand-champion.png
supersonic-legend.png
```

Recommended: square images with transparent background, ≥160×160px.
While a file is missing, the app shows a styled CSS placeholder automatically
(component: `src/components/ui/RankBadge.tsx`, variant `menu`).

The divisions (`bronze-1.png` to `grand-champion-3.png`) are GENERATED from the
emblems above by `npm run build:ranks`: change `scripts/build-rank-svgs.mjs`,
never the files. Then run `npm run build:images`.
