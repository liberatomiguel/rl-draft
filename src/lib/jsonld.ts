/**
 * Structured-data (schema.org / JSON-LD) builders — pure, server-safe helpers.
 *
 * Search engines use these to understand page structure beyond the single
 * site-wide VideoGame node in the root layout. Rendered via <JsonLd> in
 * `@/components/seo/JsonLd`. Keep absolute URLs (crawlers want them) sourced
 * from SITE.url so canonical host stays consistent.
 */
import { SITE } from "@/config/site";
import { CONTENT_DATE } from "@/content/pageRoutes";

/** JSON for an inline `<script type="application/ld+json">` (#378). Plain
 *  `JSON.stringify` keeps `<` as is, so a name holding `</script>` (the
 *  database pages carry team and player names from the data files) would end
 *  the tag and run as HTML. `<`, `>`, `&` and the two JavaScript line breaks
 *  are written as \u escapes: the same JSON for a parser, inert for the page. */
export function jsonLdText(data: unknown): string {
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`);
}

/** Absolute URL on the canonical host for a route path ("/" → site root). */
export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE.url;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type Crumb = { name: string; path: string };

/**
 * BreadcrumbList for a content/hub page. Always lead with the home page: the
 * EN home by default, the PT landing page ("Início", /pt) for a PT page.
 */
export function breadcrumbJsonLd(crumbs: Crumb[], home: Crumb = { name: "Home", path: "/" }) {
  const items = [home, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

type QA = { q: string; a: string };

/** FAQPage — pairs of question/answer. `a` is plain text (no markup).
 *  `inLanguage` (v2.2, #318) where the page states its language. */
export function faqJsonLd(qa: QA[], inLanguage?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(inLanguage ? { inLanguage } : {}),
    mainEntity: qa.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

type HowToStep = { name: string; text: string };

/** HowTo — an ordered guide (the /how-to-play steps). */
export function howToJsonLd(opts: { name: string; description: string; steps: HowToStep[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

type ItemEntry = { name: string; url?: string; description?: string };

/** ItemList — e.g. the special-cards showcase. */
export function itemListJsonLd(opts: { name: string; items: ItemEntry[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: opts.name,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.url ? { url: absoluteUrl(it.url) } : {}),
      ...(it.description ? { description: it.description } : {}),
    })),
  };
}

/**
 * Article — one long-form content page, attributed to the site and its author
 * (v2.0, WEB-01). `dateModified` is the content date the sitemap also reports.
 */
export function articleJsonLd(opts: {
  headline: string;
  description: string;
  path: string;
  inLanguage: string;
  /** The page's own share image (v2.0.33: the career landing); the site's by default. */
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    inLanguage: opts.inLanguage,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: absoluteUrl(opts.path),
    image: absoluteUrl(opts.image ?? "/opengraph-image.png"),
    dateModified: CONTENT_DATE,
    author: { "@type": "Person", name: SITE.author, url: SITE.authorUrl },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };
}

/**
 * VideoGame — Road to Worlds, the career mode, as its own entity on its landing
 * page (v2.0.33). The root layout's node describes Rocket Draft as a whole; this
 * one tells search engines and answer engines that the career mode is a free
 * browser manager game, part of Rocket Draft, with real screenshots.
 */
export function careerGameJsonLd(opts: {
  description: string;
  path: string;
  inLanguage: string;
  image: string;
  screenshots: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Road to Worlds",
    alternateName: `${SITE.name}: Road to Worlds`,
    description: opts.description,
    url: absoluteUrl(opts.path),
    image: absoluteUrl(opts.image),
    screenshot: opts.screenshots.map(absoluteUrl),
    inLanguage: opts.inLanguage,
    genre: ["Sports management", "Esports", "Simulation"],
    applicationCategory: "GameApplication",
    operatingSystem: "Web browser",
    gamePlatform: "Web browser",
    playMode: "SinglePlayer",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    author: { "@type": "Person", name: SITE.author, url: SITE.authorUrl },
    isPartOf: { "@type": "VideoGame", name: SITE.name, url: SITE.url },
  };
}

/**
 * WebSite — the site's name for search results ("Rocket Draft", with the
 * one-word spelling people also search for) and its languages.
 */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: ["RocketDraft", SITE.domain],
    url: SITE.url,
    inLanguage: ["en", "pt-BR", "fr"],
  };
}
