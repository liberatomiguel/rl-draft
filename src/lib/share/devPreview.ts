/**
 * rc9 SHARE: the dev server's share-image bench (never in a production build:
 * `SharePreviewDev` loads it behind `NODE_ENV === "development"`). It draws
 * the run image from real dataset cards so every variant (title, placement,
 * Post, Story, with and without a banner, EN and PT) can be rendered and
 * saved from the running app.
 */

import { cosmeticById } from "@/data/cosmetics";
import { specialCards } from "@/data";
import { EN } from "@/content/copy.en";
import { PT } from "@/content/copy.pt";
import { resolveCoach, resolveOrg, resolvePlayerCard, resolveSpecial, resolveSub } from "@/engine/cards";
import { bannerArtSrc, hasSpecialPhoto } from "@/lib/assets";
import { resolveShareFonts } from "./canvasKit";
import { renderRunImage, type RenderReport, type RunImageData, type ShareFormat } from "./runImage";
import { shareFaceOf } from "./runShare";

export type BenchLocale = "en" | "pt" | "fr";

/** The bench's few hard-coded run labels, per language. */
const BENCH_LABELS: Record<BenchLocale, { mode: string; difficulty: string; stage: string }> = {
  en: { mode: "Classic draft", difficulty: "Hard", stage: "Grand Final" },
  pt: { mode: "Draft Clássico", difficulty: "Difícil", stage: "Grande Final" },
  fr: { mode: "Draft classique", difficulty: "Difficile", stage: "Grande finale" },
};

/** A catalog banner's art URL by cosmetic id (null when the id is not a banner). */
export function benchBannerUrl(id: string | null): string | null {
  if (!id) return null;
  const def = cosmeticById.get(id);
  return def && def.kind === "banner" ? bannerArtSrc(def.style.art, 1200) : null;
}

export function benchBanners(): string[] {
  return [...cosmeticById.values()].filter((d) => d.kind === "banner").map((d) => d.id);
}

function runData(variant: "title" | "placement", locale: BenchLocale, bannerId: string | null, C: typeof EN): RunImageData {
  const S = C.SHARE_UI;
  // v2.3.10: the specials in their v8 skins (photo, crest-only, a coach and a
  // Legacy Org), next to base cards.
  const pick = (f: (s: (typeof specialCards)[number]) => boolean) => specialCards.find(f);
  const sp = pick((s) => hasSpecialPhoto(s.id) && s.rarity === "legendary") ?? specialCards[0];
  const mythic = pick((s) => hasSpecialPhoto(s.id) && s.rarity === "mythic" && !s.kind);
  const hof = pick((s) => s.rarity === "hall_of_fame" && !s.kind);
  const coach = pick((s) => s.kind === "coach");
  const legacy = pick((s) => s.rarity === "legacy" && s.kind === "org");
  const D = C.DRAFT_UI;
  const cards = [
    shareFaceOf(resolveSpecial(sp), D.player, C),
    mythic ? shareFaceOf(resolveSpecial(mythic), D.player, C) : shareFaceOf(resolvePlayerCard("zen-team-vitality-2223"), D.player),
    hof ? shareFaceOf(resolveSpecial(hof), D.player, C) : shareFaceOf(resolvePlayerCard("kaydop-dignitas-s5"), D.player),
    coach ? shareFaceOf(resolveSpecial(coach), D.slotCoach, C) : shareFaceOf(resolveCoach("gregan-coach-team-vitality-s7"), D.slotCoach),
    shareFaceOf(resolveSub("reepex-sub-dignitas-s5"), D.slotSub),
    legacy ? shareFaceOf(resolveSpecial(legacy), D.slotOrg, C) : shareFaceOf(resolveOrg("team-vitality"), D.slotOrg),
  ];
  const title = variant === "title";
  return {
    placementLabel: title ? S.championTitle : C.RESULTS_UI.runnerUp,
    champion: title,
    meta: [BENCH_LABELS[locale].mode, BENCH_LABELS[locale].difficulty].join("  ·  "),
    headline: title ? S.headlineChampion("3-1") : S.headlineOut("Team Vitality", BENCH_LABELS[locale].stage, "2-4"),
    road: [
      { label: S.roadSwiss, series: [true, false, true, true] },
      { label: S.roadPlayoffs, series: title ? [true, true, true] : [true, true, false] },
    ],
    figures: [
      { value: "91", label: S.figTeamOvr },
      { value: C.CHEM_TIERS.Great, label: S.figChemistry },
      { value: "3-1", label: S.figSwiss },
    ],
    cards,
    bannerUrl: benchBannerUrl(bannerId),
    site: "rocketdraft.app",
  };
}

export async function renderRunBench(
  variant: "title" | "placement",
  format: ShareFormat,
  locale: BenchLocale,
  bannerId: string | null,
): Promise<{ url: string; report: RenderReport }> {
  const report: RenderReport = { banner: null };
  const C = locale === "pt" ? PT : locale === "fr" ? (await import("@/content/copy.fr")).FR : EN;
  const canvas = await renderRunImage(runData(variant, locale, bannerId, C), format, await resolveShareFonts(), report);
  return { url: canvas.toDataURL("image/png"), report };
}
