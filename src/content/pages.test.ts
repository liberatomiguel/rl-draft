import { describe, expect, it } from "vitest";
import { COUNTS } from "@/data/counts";
import { contentMetadata, pageMetadata, withBrand } from "@/lib/contentMeta";
import { FR_PATHS, PT_PATHS, localeOfPath } from "@/lib/locale";
import enJson from "./pages.en.json";
import frJson from "./pages.fr.json";
import ptJson from "./pages.pt.json";
import { CAREER_ONLY_PAGES, FR_ROUTES, LIVE_PAGE_SLUGS, PAGE_ROUTES, PLAYER_ONLY_PAGES, type PageSlug } from "./pageRoutes";
import { PAGES_EN, PAGES_FR, PAGES_PT } from "./pages";

/**
 * The content pages (v2.0, WEB-01): the route map, the EN and PT copy and the
 * metadata they produce stay in step. Dataset-agnostic: no page text is pinned.
 */
const SLUGS = Object.keys(PAGE_ROUTES) as PageSlug[];
const strings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : Array.isArray(value)
      ? value.flatMap(strings)
      : value && typeof value === "object"
        ? Object.values(value).flatMap(strings)
        : [];
/** A value's shape with every string blanked (the EN and PT landing blocks must match). */
const shapeOf = (value: unknown): unknown =>
  typeof value === "string"
    ? "s"
    : Array.isArray(value)
      ? value.map(shapeOf)
      : value && typeof value === "object"
        ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shapeOf(v)]))
        : value;

describe("content pages", () => {
  it("every route has EN and PT copy, and nothing else does", () => {
    expect(Object.keys(enJson).sort()).toEqual([...SLUGS].sort());
    expect(Object.keys(ptJson).sort()).toEqual([...SLUGS].sort());
  });

  it("EN and PT twins have the same shape", () => {
    for (const slug of SLUGS) {
      const en = PAGES_EN[slug];
      const pt = PAGES_PT[slug];
      expect(pt.sections.length, `${slug} sections`).toBe(en.sections.length);
      expect(pt.faqs?.length ?? 0, `${slug} faqs`).toBe(en.faqs?.length ?? 0);
      expect(Boolean(pt.ctaAltLabel), `${slug} second button`).toBe(Boolean(en.ctaAltLabel));
      // v2.1.2 (#313): the career landing draws its blocks by section id, in both languages.
      expect(pt.sections.map((s) => s.id), `${slug} section ids`).toEqual(en.sections.map((s) => s.id));
      expect(shapeOf(pt.landing), `${slug} landing`).toEqual(shapeOf(en.landing));
      expect(shapeOf(pt.playerLanding), `${slug} player landing`).toEqual(shapeOf(en.playerLanding));
    }
  });

  it("routes are unique, PT routes are Portuguese URLs, none collides with the career app", () => {
    const all = SLUGS.flatMap((s) => [PAGE_ROUTES[s].en, PAGE_ROUTES[s].pt]);
    expect(new Set(all).size).toBe(all.length);
    for (const slug of SLUGS) {
      const { en, pt } = PAGE_ROUTES[slug];
      expect(localeOfPath(en), en).toBe("en");
      expect(localeOfPath(pt), pt).toBe("pt");
      expect(pt.startsWith("/pt/"), pt).toBe(true);
      expect(PT_PATHS.has(pt), pt).toBe(true);
      // scripts/postexport.mjs refuses a sitemap that contains "/career".
      expect(en.includes("/career") || pt.includes("/career"), slug).toBe(false);
    }
  });

  it("titles and descriptions fit a search result", () => {
    for (const [locale, pages] of [["en", PAGES_EN], ["pt", PAGES_PT]] as const) {
      for (const slug of SLUGS) {
        const { metaTitle, metaDescription } = pages[slug];
        // The <title> is the meta title plus the brand, where it is not in it already.
        expect(withBrand(metaTitle).length, `${locale} ${slug} title`).toBeLessThanOrEqual(66);
        expect(metaDescription.length, `${locale} ${slug} description`).toBeGreaterThanOrEqual(110);
        expect(metaDescription.length, `${locale} ${slug} description`).toBeLessThanOrEqual(170);
      }
    }
  });

  it("fills every token from the dataset and leaves none behind", () => {
    for (const text of [...strings(PAGES_EN), ...strings(PAGES_PT)]) {
      expect(text).not.toMatch(/\{\w+\}/);
    }
    // The special-card count in the prose is the dataset's (it once said 84).
    expect(PAGES_EN["special-cards"].metaDescription).toContain(String(COUNTS.specialCards));
    expect(PAGES_PT["special-cards"].metaDescription).toContain(String(COUNTS.specialCards));
  });

  it("career-only pages are a subset of the routes and live in a career build", () => {
    for (const slug of CAREER_ONLY_PAGES) expect(SLUGS).toContain(slug);
    // v2.4 (#451): the Player Career's pages need both flags.
    for (const slug of PLAYER_ONLY_PAGES) expect(CAREER_ONLY_PAGES).toContain(slug);
    // Tests run with FEATURES.careerMode on (NODE_ENV !== "production").
    expect([...LIVE_PAGE_SLUGS].sort()).toEqual([...SLUGS].sort());
  });
});

/**
 * v2.2 (#318): the French twin of the career landing. Its copy has the
 * English page's shape, fits a search result, carries no hand-typed no-break
 * space and no dash (pages.ts applies French spacing), and its metadata
 * points at the EN and PT twins, which point back at it.
 */
describe("the French career landing", () => {
  const FR_SLUGS = Object.keys(FR_ROUTES) as (keyof typeof FR_ROUTES)[];
  const NBSP = " ";
  const NNBSP = " ";

  it("has French copy for exactly its routes, and only career pages have one", () => {
    expect(Object.keys(frJson).sort()).toEqual([...FR_SLUGS].sort());
    for (const slug of FR_SLUGS) {
      expect(CAREER_ONLY_PAGES).toContain(slug);
      const fr = FR_ROUTES[slug];
      expect(fr.startsWith("/fr/"), fr).toBe(true);
      expect(FR_PATHS.has(fr), fr).toBe(true);
      expect(localeOfPath(fr), fr).toBe("fr");
      expect(fr.includes("/career"), fr).toBe(false);
      expect([PAGE_ROUTES[slug].en, PAGE_ROUTES[slug].pt]).not.toContain(fr);
    }
  });

  it("has the English page's shape", () => {
    for (const slug of FR_SLUGS) {
      const en = PAGES_EN[slug];
      const fr = PAGES_FR[slug];
      expect(fr.sections.map((s) => s.id), `${slug} section ids`).toEqual(en.sections.map((s) => s.id));
      expect(fr.faqs?.length ?? 0, `${slug} faqs`).toBe(en.faqs?.length ?? 0);
      expect(fr.badges?.length ?? 0, `${slug} badges`).toBe(en.badges?.length ?? 0);
      expect(Boolean(fr.ctaAltLabel), `${slug} second button`).toBe(Boolean(en.ctaAltLabel));
      expect(shapeOf(fr.landing), `${slug} landing`).toEqual(shapeOf(en.landing));
      expect(shapeOf(fr.playerLanding), `${slug} player landing`).toEqual(shapeOf(en.playerLanding));
    }
  });

  it("fits a search result and fills every token", () => {
    for (const slug of FR_SLUGS) {
      const { metaTitle, metaDescription } = PAGES_FR[slug];
      expect(withBrand(metaTitle).length, `fr ${slug} title`).toBeLessThanOrEqual(66);
      expect(metaDescription.length, `fr ${slug} description`).toBeGreaterThanOrEqual(110);
      expect(metaDescription.length, `fr ${slug} description`).toBeLessThanOrEqual(170);
      for (const text of strings(PAGES_FR[slug])) expect(text).not.toMatch(/\{\w+\}/);
    }
  });

  it("is typed with plain spaces and gets French spacing when loaded, with no dash", () => {
    for (const text of strings(frJson)) {
      expect(text, text).not.toMatch(/[  –—]/);
    }
    const page = PAGES_FR.manager;
    expect(page.title).toContain(`${NBSP}:`);
    expect(page.title).not.toMatch(/ :/);
    for (const text of strings(page)) {
      expect(text, text).not.toMatch(/ [:;!?%]/);
    }
    expect(page.faqs?.[0].q.endsWith(`${NNBSP}?`)).toBe(true);
  });

  it("joins the hreflang set of all three landings, with its own canonical", () => {
    for (const slug of FR_SLUGS) {
      const { en, pt } = PAGE_ROUTES[slug];
      const fr = FR_ROUTES[slug];
      const trio = { "en-US": en, "pt-BR": pt, "fr-FR": fr, "x-default": en };
      const frMeta = contentMetadata(PAGES_FR[slug], { enPath: en, ptPath: pt, frPath: fr, locale: "fr" });
      expect(frMeta.alternates?.canonical).toBe(fr);
      expect(frMeta.alternates?.languages).toEqual(trio);
      expect(frMeta.openGraph).toMatchObject({ locale: "fr_FR", alternateLocale: ["en_US", "pt_BR"] });
      for (const [locale, copy] of [["en", PAGES_EN[slug]], ["pt", PAGES_PT[slug]]] as const) {
        const meta = contentMetadata(copy, { enPath: en, ptPath: pt, frPath: fr, locale });
        expect(meta.alternates?.languages).toEqual(trio);
        expect(meta.alternates?.canonical).toBe(locale === "pt" ? pt : en);
      }
    }
  });

  // v2.4 (#451): two landings, two searches. "Career mode" belongs to the manager landing.
  it("the Player Career pages leave the exact career mode title to the manager landing", () => {
    for (const slug of PLAYER_ONLY_PAGES) {
      expect(PAGES_EN[slug].metaTitle).not.toMatch(/rocket league career mode/i);
      expect(PAGES_EN[slug].metaTitle).toMatch(/player career/i);
      expect(PAGES_PT[slug].metaTitle).toMatch(/carreira de jogador/i);
    }
    expect(new Set(SLUGS.map((s) => PAGES_EN[s].metaTitle)).size).toBe(SLUGS.length);
  });
});

describe("page metadata", () => {
  it("carries a self canonical, the share image and its own social card", () => {
    const meta = pageMetadata({ title: "T", description: "D", path: "/play" });
    expect(meta.alternates?.canonical).toBe("/play");
    expect(meta.openGraph).toMatchObject({ title: "T", description: "D", siteName: "Rocket Draft" });
    expect(JSON.stringify(meta.openGraph)).toContain("/opengraph-image.png");
    expect(meta.twitter).toMatchObject({ title: "T", description: "D" });
    expect(JSON.stringify(meta.twitter)).toContain("/opengraph-image.png");
    // No robots of its own: the staging build's blanket noindex must win.
    expect(meta.robots).toBeUndefined();
    expect(pageMetadata({ title: "T", description: "D", path: "/settings", index: false }).robots).toEqual({
      index: false,
      follow: true,
    });
  });

  it("a page with its own share image uses it in Open Graph and the X card", () => {
    // v2.0.33, the career landing (careerShareSrc).
    const image = { url: "/landing/career-share-en.jpg", alt: "A" };
    const meta = pageMetadata({ title: "T", description: "D", path: "/rocket-league-manager", image });
    expect(JSON.stringify(meta.openGraph)).toContain(image.url);
    expect(JSON.stringify(meta.openGraph)).not.toContain("/opengraph-image.png");
    expect(meta.openGraph).toMatchObject({ images: [{ url: image.url, alt: "A", width: 1200, height: 630 }] });
    expect(meta.twitter).toMatchObject({ images: [{ url: image.url, alt: "A" }] });
  });

  it("a content page points at its twin in the other language", () => {
    for (const slug of SLUGS) {
      const { en, pt } = PAGE_ROUTES[slug];
      const meta = contentMetadata(PAGES_PT[slug], { enPath: en, ptPath: pt, locale: "pt" });
      expect(meta.alternates?.canonical).toBe(pt);
      expect(meta.alternates?.languages).toMatchObject({ "en-US": en, "pt-BR": pt, "x-default": en });
      expect(meta.openGraph).toMatchObject({ locale: "pt_BR" });
    }
  });
});
