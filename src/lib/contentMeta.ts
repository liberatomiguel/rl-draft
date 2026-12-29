import type { PageLocale } from "@/lib/locale";
import type { LandingLocale } from "@/content/pageRoutes";
import type { Metadata } from "next";
import { SITE } from "@/config/site";
import type { ContentPageCopy } from "@/components/content/ContentArticle";

/** The share image (src/app/opengraph-image.png, exported at this URL). */
const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Rocket Draft: draft RLCS history, survive the bracket",
  type: "image/png",
};

/**
 * One page's complete <metadata> (v2.0, WEB-01).
 *
 * Next merges metadata shallowly: a page that sets `openGraph` or `twitter`
 * REPLACES the root layout's object, it does not extend it. Before this helper
 * the content pages set a partial `openGraph` and lost `og:image`,
 * `og:site_name` and `og:type` (a shared link had no preview image), and every
 * page kept the home's `twitter:title` / `twitter:description`; the app pages
 * set none and kept the home's `og:title` and `og:url`. So every page builds
 * the whole block here: a self-referencing canonical, its own Open Graph and
 * Twitter card with the share image, and (for a page with a twin in the other
 * language) the EN ↔ PT hreflang alternates.
 *
 * `title` is used as written (absolute); pass the brand in it where wanted.
 */
export function pageMetadata(opts: {
  title: string;
  description: string;
  /** Slash-less path of this page ("/" for the home). */
  path: string;
  locale?: PageLocale | LandingLocale;
  /** EN and PT URL of a page that exists in both languages (v2.2: and its French URL, if any). */
  twins?: { en: string; pt: string; fr?: string } & Partial<Record<LandingLocale, string>>;
  /** false → `noindex, follow` (per-device pages a search result should not show). */
  index?: boolean;
  /** The page's own 1200 × 630 JPEG share image (v2.0.33: the career landing). */
  image?: { url: string; alt: string };
}): Metadata {
  const { title, description, path, locale = "en", twins, index = true, image } = opts;
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  const shareImage = image
    ? { url: image.url, width: 1200, height: 630, alt: image.alt, type: "image/jpeg" }
    : OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      ...(twins
        ? {
            languages: {
              "en-US": twins.en,
              "pt-BR": twins.pt,
              ...(twins.fr ? { "fr-FR": twins.fr } : {}),
              // One page for every country that speaks it.
              ...(twins.es ? { es: twins.es } : {}),
              ...(twins.de ? { de: twins.de } : {}),
              "x-default": twins.en,
            },
          }
        : {}),
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      url,
      title,
      description,
      locale: OG_LOCALE[locale],
      ...(twins ? { alternateLocale: alternateLocales(locale, twins) } : {}),
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@liberatoRL_",
      title,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
    // The staging build's blanket noindex (root layout) is inherited; a page
    // only states its own robots when it opts out of the index.
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Open Graph locale per page language. */
const OG_LOCALE: Record<PageLocale | LandingLocale, string> = { en: "en_US", pt: "pt_BR", fr: "fr_FR", es: "es_ES", de: "de_DE" };

/** The twins' Open Graph locales other than the page's own: one string, as
 *  before, for an EN/PT pair; a list once a French twin joins (v2.2, #318). */
function alternateLocales(locale: PageLocale | LandingLocale, twins: { fr?: string } & Partial<Record<LandingLocale, string>>): string | string[] {
  const others = (["en", "pt", ...(["fr", "es", "de"] as const).filter((l) => twins[l])] as (PageLocale | LandingLocale)[])
    .filter((l) => l !== locale)
    .map((l) => OG_LOCALE[l]);
  return others.length === 1 ? others[0] : others;
}

/** `"<title> · Rocket Draft"`, unless the title already carries the brand. */
export function withBrand(title: string): string {
  return title.includes(SITE.name) ? title : `${title} · ${SITE.name}`;
}

/**
 * A content page's <metadata>: a self-referencing canonical, EN↔PT hreflang
 * alternates (so Google serves the right language and doesn't treat them as
 * duplicates), and an absolute title carrying the brand exactly once.
 * v2.2 (#318): a page with a French twin (`frPath`, the career landing) adds
 * `fr-FR` to the set, on all three pages.
 */
export function contentMetadata(
  copy: ContentPageCopy,
  opts: { enPath: string; ptPath: string; frPath?: string; others?: Partial<Record<LandingLocale, string>>; locale: PageLocale | LandingLocale; image?: { url: string; alt: string } },
): Metadata {
  const other = opts.locale === "es" || opts.locale === "de" ? opts.others?.[opts.locale] : undefined;
  const path = other ?? (opts.locale === "pt" ? opts.ptPath : opts.locale === "fr" && opts.frPath ? opts.frPath : opts.enPath);
  return pageMetadata({
    title: withBrand(copy.metaTitle),
    description: copy.metaDescription,
    path,
    locale: opts.locale,
    twins: { en: opts.enPath, pt: opts.ptPath, ...(opts.frPath ? { fr: opts.frPath } : {}), ...opts.others },
    image: opts.image,
  });
}
