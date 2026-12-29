"use client";

import type { PageLocale } from "@/lib/locale";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { useCopy } from "@/content/copy";
import { HOME_SEO, NAV_UI } from "@/content/copy.en";
import { PT } from "@/content/copy.pt";
import { ContentArticle, type ContentPageCopy, type RelatedLink } from "./ContentArticle";
import { CareerLanding, type LandingConfig } from "./CareerLanding";
import { PlayerLanding, type PlayerLandingConfig } from "./PlayerLanding";
import { RegionShowcase } from "@/components/database/RegionShowcase";
import type { DbRegionShowcase } from "@/lib/database";
import { SyncLocale } from "./SyncLocale";

/**
 * Locale-aware content body. Follows the EN/PT toggle exactly like the rest of
 * the app (mounted-gated: renders `initialLocale` on the server / first paint to
 * match SSR, then the player's chosen language). `initialLocale` is the URL's
 * canonical language, so /about ships EN HTML (crawlable) and /pt/sobre ships PT
 * HTML — while the toggle still translates either in place for the player. The
 * related links switch with it, so a PT reader is sent on to the PT pages.
 *
 * v2.2 (#318): a page with French copy (`fr`, only the career landing's French
 * route passes it) shows it while French is the language; any other page
 * stays English for a French player, as before. Its labels come from the
 * French dictionary, which that route registers before rendering.
 */
export function LocaleContent({
  en,
  pt,
  fr,
  relatedEn,
  relatedPt,
  relatedFr,
  region,
  landingEn,
  landingPt,
  landingFr,
  player,
  initialLocale,
  backHref,
  ctaHref,
}: {
  en: ContentPageCopy;
  pt: ContentPageCopy;
  /** v2.2 (#318): the French copy, its links and its landing (the French career landing only). */
  fr?: ContentPageCopy;
  relatedEn: RelatedLink[];
  relatedPt: RelatedLink[];
  relatedFr?: RelatedLink[];
  /** A regional page's data from the public database (its showcase block). */
  region?: DbRegionShowcase;
  /** The landing layout, with its guide links in each language. */
  landingEn?: LandingConfig;
  landingPt?: LandingConfig;
  landingFr?: LandingConfig;
  /** v2.4 (#451): the Player Career landing, with its links in each language. */
  player?: Record<PageLocale, PlayerLandingConfig>;
  initialLocale: PageLocale;
  backHref: string;
  ctaHref: string;
}) {
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  const t = useCopy();
  const active = mounted ? lang : initialLocale;
  const isPt = active === "pt";
  const isFr = active === "fr" && fr !== undefined;
  const nav = isPt ? PT.NAV_UI : isFr ? t.NAV_UI : NAV_UI;
  const copy = isPt ? pt : isFr ? fr : en;
  const related = (isPt ? relatedPt : isFr ? relatedFr : relatedEn) ?? relatedEn;

  const landing = isPt ? landingPt : isFr ? landingFr : landingEn;
  return (
    <>
      {initialLocale === "pt" || initialLocale === "fr" ? <SyncLocale locale={initialLocale} /> : null}
      {player ? (
        <PlayerLanding
          copy={copy}
          config={player[isPt ? "pt" : isFr ? "fr" : "en"]}
          backHref={backHref}
          backLabel={nav.backToMenu}
          related={related}
          relatedLabel={nav.moreGuides}
          moreLabel={(isPt ? PT : isFr ? t : { HOME_SEO }).HOME_SEO.more}
        />
      ) : landing ? (
        <CareerLanding
          copy={copy}
          config={landing}
          backHref={backHref}
          backLabel={nav.backToMenu}
          related={related}
          relatedLabel={nav.moreGuides}
          moreLabel={(isPt ? PT : isFr ? t : { HOME_SEO }).HOME_SEO.more}
        />
      ) : (
        <ContentArticle
          copy={copy}
          ctaHref={ctaHref}
          backHref={backHref}
          backLabel={nav.backToMenu}
          related={related}
          relatedLabel={nav.moreGuides}
        >
          {region ? <RegionShowcase data={region} /> : null}
        </ContentArticle>
      )}
    </>
  );
}
