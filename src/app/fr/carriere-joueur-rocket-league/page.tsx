import { notFound } from "next/navigation";
import { FR_ROUTES, PAGES_EN, PAGES_FR, PAGES_PT, PAGE_ROUTES, isPageLive } from "@/content/pages";
import { playerShareSrc } from "@/lib/assets";
import { contentMetadata } from "@/lib/contentMeta";
import { ContentPage } from "@/components/content/ContentPage";
import { RegisterFrench } from "@/components/content/RegisterFrench";

const R = PAGE_ROUTES.player;

// v2.4 (DESIGN-DECISIONS #452): the French twin of /rocket-league-player-career.
// It exists only in a build that ships the mode:
// with either flag off it is a 404 boundary (never indexed) and
// scripts/postexport.mjs deletes the exported file.
export const metadata = isPageLive("player")
  ? contentMetadata(PAGES_FR.player, {
      enPath: R.en,
      ptPath: R.pt,
      frPath: FR_ROUTES.player,
      locale: "fr",
      image: { url: playerShareSrc("fr"), alt: PAGES_FR.player.title },
    })
  : { robots: { index: false, follow: false } };

export default function FrPlayerCareerPage() {
  if (!isPageLive("player")) notFound();
  return (
    <>
      <RegisterFrench />
      <ContentPage
        slug="player"
        en={PAGES_EN.player}
        pt={PAGES_PT.player}
        fr={PAGES_FR.player}
        initialLocale="fr"
        path={FR_ROUTES.player}
        backHref="/"
        ctaHref="/player"
      />
    </>
  );
}
