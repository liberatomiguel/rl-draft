import { notFound } from "next/navigation";
import { FR_ROUTES, PAGES_EN, PAGES_PT, PAGE_ROUTES, isPageLive } from "@/content/pages";
import { playerShareSrc } from "@/lib/assets";
import { contentMetadata } from "@/lib/contentMeta";
import { ContentPage } from "@/components/content/ContentPage";

const R = PAGE_ROUTES.player;

// v2.4 (DESIGN-DECISIONS #452): the Player Career landing.
// It exists only in a build that ships the mode:
// with either flag off it is a 404 boundary (never indexed) and
// scripts/postexport.mjs deletes the exported file.
export const metadata = isPageLive("player")
  ? contentMetadata(PAGES_EN.player, {
      enPath: R.en,
      ptPath: R.pt,
      frPath: FR_ROUTES.player,
      locale: "en",
      image: { url: playerShareSrc("en"), alt: PAGES_EN.player.title },
    })
  : { robots: { index: false, follow: false } };

export default function PlayerCareerPage() {
  if (!isPageLive("player")) notFound();
  return (
    <ContentPage
      slug="player"
      en={PAGES_EN.player}
      pt={PAGES_PT.player}
      initialLocale="en"
      path={R.en}
      backHref="/"
      ctaHref="/player"
    />
  );
}
