import { notFound } from "next/navigation";
import { PAGES_EN, PAGES_PT, PAGE_ROUTES, isPageLive } from "@/content/pages";
import { contentMetadata } from "@/lib/contentMeta";
import { ContentPage } from "@/components/content/ContentPage";

const R = PAGE_ROUTES["player-guide"];

// v2.4 (DESIGN-DECISIONS #452): the Player Career beginner's guide, in Portuguese.
// It exists only in a build that ships the mode:
// with either flag off it is a 404 boundary (never indexed) and
// scripts/postexport.mjs deletes the exported file.
export const metadata = isPageLive("player-guide")
  ? contentMetadata(PAGES_PT["player-guide"], {
      enPath: R.en,
      ptPath: R.pt,
      locale: "pt",
    })
  : { robots: { index: false, follow: false } };

export default function PtPlayerGuidePage() {
  if (!isPageLive("player-guide")) notFound();
  return (
    <ContentPage
      slug="player-guide"
      en={PAGES_EN["player-guide"]}
      pt={PAGES_PT["player-guide"]}
      initialLocale="pt"
      path={R.pt}
      backHref="/pt"
      ctaHref="/player"
    />
  );
}
