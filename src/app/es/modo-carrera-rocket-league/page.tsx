import { notFound } from "next/navigation";
import { FEATURES } from "@/config/balance";
import { FR_ROUTES, LANDINGS, LANDING_ROUTES, PAGE_ROUTES } from "@/content/pages";
import { careerShareSrc } from "@/lib/assets";
import { contentMetadata } from "@/lib/contentMeta";
import { LandingPage } from "@/components/content/ContentPage";

const COPY = LANDINGS.es.page;

// v2.4.10 (#454): /rocket-league-manager for Spanish searches. Exists only in a build that ships the career.
export const metadata = FEATURES.careerMode
  ? contentMetadata(COPY, {
      enPath: PAGE_ROUTES.manager.en,
      ptPath: PAGE_ROUTES.manager.pt,
      frPath: FR_ROUTES.manager,
      others: LANDING_ROUTES,
      locale: "es",
      image: { url: careerShareSrc("en"), alt: COPY.title },
    })
  : { robots: { index: false, follow: false } };

export default function EsManagerPage() {
  if (!FEATURES.careerMode) notFound();
  return <LandingPage locale="es" />;
}
