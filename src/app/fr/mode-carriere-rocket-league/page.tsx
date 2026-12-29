import { notFound } from "next/navigation";
import { FEATURES } from "@/config/balance";
import { FR_ROUTES, LANDING_ROUTES, PAGES_EN, PAGES_FR, PAGES_PT, PAGE_ROUTES } from "@/content/pages";
import { careerShareSrc } from "@/lib/assets";
import { contentMetadata } from "@/lib/contentMeta";
import { ContentPage } from "@/components/content/ContentPage";
import { RegisterFrench } from "@/components/content/RegisterFrench";

const R = PAGE_ROUTES.manager;
const FR_PATH = FR_ROUTES.manager;

// v2.2 (DESIGN-DECISIONS #318): the French twin of /rocket-league-manager, the
// one French URL. Like its twins it exists only in a build that ships the
// career mode (scripts/postexport.mjs deletes it with the flag off).
export const metadata = FEATURES.careerMode
  ? contentMetadata(PAGES_FR.manager, {
      enPath: R.en,
      ptPath: R.pt,
      frPath: FR_PATH,
      others: LANDING_ROUTES,
      locale: "fr",
      image: { url: careerShareSrc("fr"), alt: PAGES_FR.manager.title },
    })
  : { robots: { index: false, follow: false } };

export default function FrManagerPage() {
  if (!FEATURES.careerMode) notFound();
  return (
    <>
      {/* French in this route's own chunk (#318); LocaleRoot waits for it before the first render. */}
      <RegisterFrench />
      <ContentPage
        slug="manager"
        en={PAGES_EN.manager}
        pt={PAGES_PT.manager}
        fr={PAGES_FR.manager}
        initialLocale="fr"
        path={FR_PATH}
        backHref="/"
        ctaHref="/career"
      />
    </>
  );
}
