import { notFound } from "next/navigation";
import { FR_ROUTES, PAGES_EN, PAGES_PT, PAGE_ROUTES, isPageLive } from "@/content/pages";
import { playerShareSrc } from "@/lib/assets";
import { contentMetadata } from "@/lib/contentMeta";
import { ContentPage } from "@/components/content/ContentPage";

const R = PAGE_ROUTES.player;

// v2.4 (DESIGN-DECISIONS #451): the Player Career landing, in Portuguese.
// It exists only in a build that ships the mode:
// with either flag off it is a 404 boundary (never indexed) and
// scripts/postexport.mjs deletes the exported file.
export const metadata = isPageLive("player")
  ? contentMetadata(PAGES_PT.player, {
      enPath: R.en,
      ptPath: R.pt,
      frPath: FR_ROUTES.player,
      locale: "pt",
      image: { url: playerShareSrc("pt"), alt: PAGES_PT.player.title },
    })
  : { robots: { index: false, follow: false } };

export default function PtPlayerCareerPage() {
  if (!isPageLive("player")) notFound();
  return (
    <ContentPage
      slug="player"
      en={PAGES_EN.player}
      pt={PAGES_PT.player}
      initialLocale="pt"
      path={R.pt}
      backHref="/pt"
      ctaHref="/player"
    />
  );
}
