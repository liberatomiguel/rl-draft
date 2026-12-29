import type { PageLocale } from "@/lib/locale";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppLink } from "@/components/ui/AppLink";
import { LANDING_ROUTES, PAGE_ROUTES, frRoute, landingTwins, type LandingLocale } from "@/content/pageRoutes";
import { DATABASE_UI, NAV_UI } from "@/content/copy.en";
import { FR } from "@/content/copy.fr";
import { PT } from "@/content/copy.pt";
import { LANDINGS, LIVE_PAGE_SLUGS, PAGES_EN, PAGES_FR, PAGES_PT, REGION_PAGES, localePath, type PageSlug } from "@/content/pages";
import { FEATURES } from "@/config/balance";
import { careerShareSrc, careerShotSrc, orgLogoSrc, playerShareSrc, rankSrc, type CareerShotId } from "@/lib/assets";
import { CAREER_FOUND_HREF, careerTakeoverHref } from "@/lib/careerEntry";
import { dbTeam, regionShowcase } from "@/lib/database";
import { LANDING_SHOWCASE, LANDING_STARTS } from "@/lib/takeoverOrgs";
import { articleJsonLd, breadcrumbJsonLd, careerGameJsonLd, faqJsonLd } from "@/lib/jsonld";
import roomManifest from "../../../public/room/manifest.json";
import type { ContentPageCopy, RelatedLink } from "./ContentArticle";
import { CareerLanding, type LandingConfig } from "./CareerLanding";
import type { PlayerLandingConfig } from "./PlayerLanding";
import { LocaleContent } from "./LocaleContent";

/** A page's H1 in a language. French has one page (#318): the others read in English. */
function pageTitle(slug: PageSlug, locale: PageLocale): string {
  if (locale === "pt") return PAGES_PT[slug].title;
  if (locale === "fr") return (PAGES_FR as Partial<Record<PageSlug, ContentPageCopy>>)[slug]?.title ?? PAGES_EN[slug].title;
  return PAGES_EN[slug].title;
}

/**
 * The other content pages, as links in one language (v2.0, WEB-01). Every
 * article ends with them, so each page is one click from all the others and a
 * crawler that lands on any of them finds the rest. The PT list points at the
 * PT URLs. Anchor text is each page's own H1. The French list (the French
 * career landing, #318) points at the English pages, titled in English.
 */
function relatedLinks(slug: PageSlug, locale: PageLocale): RelatedLink[] {
  const db = locale === "pt" ? PT.DATABASE_UI : locale === "fr" ? FR.DATABASE_UI : DATABASE_UI;
  const region = REGION_PAGES[slug];
  return [
    // A regional page leads with its own teams; every page links the database.
    ...(region ? [{ href: `/rlcs/teams#${region}`, label: db.regionTeams(region) }] : []),
    { href: "/rlcs", label: db.hubTitle },
    ...LIVE_PAGE_SLUGS.filter((s) => s !== slug).map((s) => ({
      href: localePath(s, locale),
      label: pageTitle(s, locale),
    })),
  ];
}

/** The Road to Worlds guides, as cards on the landing page. */
const CAREER_GUIDES: readonly PageSlug[] = ["career-guide", "career-market", "career-finances", "career-training"];

/** v2.4 (#452): the Player Career app. */
const PLAYER_HREF = "/player";

/** Its pictures, from the mode's own art (public/room, `artSrc` in the game). */
const art = (id: string): string => `/room/${(roomManifest.art as Record<string, string>)[id]}`;
const PLAYER_ART: PlayerLandingConfig["art"] = {
  chapters: ["controller-0", "circuit", "analyst", "agent", "arena", "jet", "trophies", "chair-4"].map(art),
  cups: ["cup-regionals", "cup-majors", "cup-worlds"].map(art),
  homes: [0, 1, 2, 3, 4, 5].map((n) => art(`home-${n}`)),
};
/** The climb in ranked: the ranks' names are the game's own, in every language. */
const PLAYER_RANKS = [
  ["diamond", "Diamond"],
  ["champion", "Champion"],
  ["grand-champion", "Grand Champion"],
  ["supersonic-legend", "Supersonic Legend"],
] as const;

/** The Player Career landing's layout: the captures beside its sections, and where its reader goes next. */
function playerLandingFor(locale: PageLocale): PlayerLandingConfig {
  return {
    hero: "player-match",
    art: PLAYER_ART,
    ranks: PLAYER_RANKS.map(([id, name]) => ({ name, src: rankSrc("profile", id) })),
    logos: LANDING_SHOWCASE.slice(0, 6).map((o) => ({ id: o.id, name: orgName(o.id), logo: orgLogoSrc(o.id, 56) })),
    shots: {
      chapters: "player-home",
      ranked: "player-ranked",
      training: "player-training",
      clubs: "player-offer",
      legacy: "player-legacy",
    },
    startHref: PLAYER_HREF,
    managerHref: localePath("manager", locale),
    guides: (["player-guide", "manager"] as const).map((s) => ({ href: localePath(s, locale), label: pageTitle(s, locale) })),
  };
}

/** The org's name in the public database (the dataset's org list), falling back to the id. */
const orgName = (id: string): string => dbTeam(id)?.name ?? id;

/** The organizations in the takeover door's window: the landing's first six cards. */
const DOOR_LOGOS = 6;

/**
 * The career landing's layout (v2.0.21; v2.1.2, #313): the two doors open the
 * wizard's two roads, the org cards open the takeover pick on their org, and a
 * capture stands beside the features that have one.
 */
function landingFor(slug: PageSlug, locale: PageLocale): LandingConfig | undefined {
  if (slug !== "manager") return undefined;
  const orgs = LANDING_SHOWCASE.map((o) => ({
    id: o.id,
    name: orgName(o.id),
    region: o.region,
    stature: o.stature,
    logo: orgLogoSrc(o.id, 44),
    href: careerTakeoverHref(o.id),
  }));
  return {
    // v2.2.7 (#376): the match viewer leads: a goal on the stage, then the viewer's row under matchday.
    hero: "viewer-goal",
    shots: {
      board: "board",
      found: "found",
      player: "player-home",
      matchday: ["viewer-play", "viewer-replay", "viewer-end"],
      calendar: "calendar",
      squad: "market",
      business: "finances",
      world: "hq",
    },
    foundArt: "/landing/career-found-crests.svg",
    doorLogos: orgs.slice(0, DOOR_LOGOS).map((o) => ({ id: o.id, name: o.name, logo: orgLogoSrc(o.id, 40) })),
    orgs,
    starts: LANDING_STARTS.map((o) => ({
      id: o.id,
      name: orgName(o.id),
      region: o.region,
      start: o.start,
      logo: orgLogoSrc(o.id, 44),
      href: careerTakeoverHref(o.id),
    })),
    foundHref: CAREER_FOUND_HREF,
    takeoverHref: careerTakeoverHref(),
    ...(FEATURES.playerCareer ? { player: { href: PLAYER_HREF, landing: localePath("player", locale) } } : {}),
    guides: CAREER_GUIDES.filter((s) => LIVE_PAGE_SLUGS.includes(s)).map((s) => ({
      href: localePath(s, locale),
      label: pageTitle(s, locale),
    })),
  };
}

/**
 * v2.0.33: the career landing has its own share image (careerShareSrc, made by
 * scripts/build-og-career.mjs; its route passes it to the metadata too) and its
 * own VideoGame node.
 */
const CAREER_SHOTS: readonly CareerShotId[] = [
  "viewer-goal",
  "viewer-play",
  "takeover",
  "board",
  "hq",
  "found",
  "matchday",
  "calendar",
  "market",
  "finances",
];

const PLAYER_SHOTS: readonly CareerShotId[] = [
  "player-home",
  "player-ranked",
  "player-training",
  "player-offer",
  "player-match",
  "player-legacy",
];

/** The page's language as JSON-LD states it (`<html lang>`'s tags). */
const JSONLD_LANG: Record<PageLocale | LandingLocale, string> = { en: "en", pt: "pt-BR", fr: "fr", es: "es", de: "de" };

/** Each language's own name: a reader finds theirs without a translation. */
const ENDONYM: Record<PageLocale | LandingLocale, string> = { en: "English", pt: "Português", fr: "Français", es: "Español", de: "Deutsch" };

/**
 * v2.2.14 (#324): the page's other language versions as plain links, one quiet
 * line under the article. `hreflang` in the head tells search engines the pages
 * are twins but is not a link: authority one version earns (an article linking
 * the Portuguese landing) reaches the others only through a link like these.
 * Server-rendered in the URL's language, so it is in the exported HTML.
 */
function LanguageVersions({ slug, current }: { slug: PageSlug; current: PageLocale | LandingLocale }) {
  const fr = frRoute(slug);
  const versions: { locale: PageLocale | LandingLocale; href: string }[] = [
    { locale: "en", href: PAGE_ROUTES[slug].en },
    { locale: "pt", href: PAGE_ROUTES[slug].pt },
    ...(fr ? [{ locale: "fr" as const, href: fr }] : []),
    ...Object.entries(landingTwins(slug)).map(([l, href]) => ({ locale: l as LandingLocale, href })),
  ];
  const label = current === "es" || current === "de" ? LANDINGS[current].ui.languages : current === "pt" ? PT.NAV_UI.ariaLanguage : current === "fr" ? FR.NAV_UI.ariaLanguage : NAV_UI.ariaLanguage;
  return (
    <nav aria-label={label} className="mt-8 flex flex-wrap gap-x-5 text-sm text-sub">
      {versions.map((v) => (
        <span key={v.locale} className="flex min-h-11 items-center">
          {v.locale === current ? (
            <span aria-current="page" className="font-semibold text-ink">
              {ENDONYM[v.locale]}
            </span>
          ) : (
            <AppLink
              href={v.href}
              hrefLang={JSONLD_LANG[v.locale]}
              lang={JSONLD_LANG[v.locale]}
              className="underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {ENDONYM[v.locale]}
            </AppLink>
          )}
        </span>
      ))}
    </nav>
  );
}

/** v2.4.10 (#454): the career landing in Spanish or German. Its text is the URL's, whatever the player's language. */
export function LandingPage({ locale }: { locale: LandingLocale }) {
  const { ui, page } = LANDINGS[locale];
  const config = landingFor("manager", "en");
  if (!config) return null;
  const path = LANDING_ROUTES[locale];
  const image = careerShareSrc("en");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: page.title, path }], { name: NAV_UI.home, path: "/" })} />
      <JsonLd data={articleJsonLd({ headline: page.title, description: page.metaDescription, path, inLanguage: locale, image })} />
      <JsonLd data={careerGameJsonLd({ description: page.metaDescription, path, inLanguage: locale, image, screenshots: CAREER_SHOTS.map((id) => careerShotSrc(id).src) })} />
      <JsonLd data={faqJsonLd(page.faqs ?? [], locale)} />
      <CareerLanding copy={page} config={config} backHref="/" backLabel={ui.back} related={relatedLinks("manager", "en")} relatedLabel={ui.related} moreLabel={ui.more} />
      <LanguageVersions slug="manager" current={locale} />
    </>
  );
}

/**
 * One content page. JSON-LD (Breadcrumb + Article + FAQPage) is server-rendered
 * in the URL's canonical language so crawlers get the right structured data per
 * URL; the visible article (LocaleContent) follows the player's EN/PT toggle.
 * v2.2 (#318): a page with French copy (`fr`, the career landing only) follows
 * the FR choice too; the French route passes `initialLocale="fr"`. The EN and
 * PT routes do not pass it, so their HTML carries no French.
 */
export function ContentPage({
  slug,
  en,
  pt,
  fr,
  initialLocale,
  path,
  backHref,
  ctaHref,
}: {
  slug: PageSlug;
  en: ContentPageCopy;
  pt: ContentPageCopy;
  fr?: ContentPageCopy;
  initialLocale: PageLocale;
  path: string;
  backHref: string;
  ctaHref: string;
}) {
  // A page without French copy is English on a French request.
  const lang: PageLocale = initialLocale === "fr" && !fr ? "en" : initialLocale;
  const canonical = lang === "pt" ? pt : lang === "fr" && fr ? fr : en;
  const home =
    lang === "pt"
      ? { name: PT.NAV_UI.home, path: "/pt" }
      : { name: lang === "fr" ? FR.NAV_UI.home : NAV_UI.home, path: "/" };
  const inLanguage = JSONLD_LANG[lang];
  const shareImage = slug === "manager" ? careerShareSrc(lang) : slug === "player" ? playerShareSrc(lang) : undefined;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: canonical.title, path }], home)} />
      <JsonLd
        data={articleJsonLd({
          headline: canonical.title,
          description: canonical.metaDescription,
          path,
          inLanguage,
          image: shareImage,
        })}
      />
      {shareImage ? (
        <JsonLd
          data={careerGameJsonLd({
            description: canonical.metaDescription,
            path,
            inLanguage,
            image: shareImage,
            screenshots: (slug === "player" ? PLAYER_SHOTS : CAREER_SHOTS).map((id) => careerShotSrc(id).src),
            ...(slug === "player" ? { name: "Player Career", genre: ["Sports", "Esports", "Simulation", "Role-playing"] } : {}),
          })}
        />
      ) : null}
      {canonical.faqs && canonical.faqs.length > 0 ? (
        <JsonLd data={faqJsonLd(canonical.faqs, inLanguage)} />
      ) : null}
      <LocaleContent
        en={en}
        pt={pt}
        relatedEn={relatedLinks(slug, "en")}
        relatedPt={relatedLinks(slug, "pt")}
        region={REGION_PAGES[slug] ? regionShowcase(REGION_PAGES[slug]) : undefined}
        landingEn={landingFor(slug, "en")}
        landingPt={landingFor(slug, "pt")}
        player={slug === "player" ? { en: playerLandingFor("en"), pt: playerLandingFor("pt"), fr: playerLandingFor("fr") } : undefined}
        {...(fr ? { fr, relatedFr: relatedLinks(slug, "fr"), landingFr: landingFor(slug, "fr") } : {})}
        initialLocale={initialLocale}
        backHref={backHref}
        ctaHref={ctaHref}
      />
      <LanguageVersions slug={slug} current={lang} />
    </>
  );
}
