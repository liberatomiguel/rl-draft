import { describe, expect, it } from "vitest";
import { contentMetadata, withBrand } from "@/lib/contentMeta";
import { HTML_LANG, landingLangOf, localeOfPath } from "@/lib/locale";
import { pageDate } from "@/lib/pageDates";
import { FR_ROUTES, LANDINGS, LANDING_ROUTES, PAGES_EN, PAGES_PT, PAGE_ROUTES } from "./pages";
import { landingTwins, type LandingLocale } from "./pageRoutes";

/** v2.4.10 (#454): the career landing in Spanish and German. */
const LOCALES = Object.keys(LANDING_ROUTES) as LandingLocale[];
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
const strings = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);

describe("the Spanish and German career landings", () => {
  it("own their language and nothing else", () => {
    for (const l of LOCALES) {
      const path = LANDING_ROUTES[l];
      expect(path.startsWith(`/${l}/`), path).toBe(true);
      expect(path.includes("/career"), path).toBe(false);
      expect(landingLangOf(path)).toBe(l);
      expect(landingLangOf(`${path}/`)).toBe(l);
      expect(localeOfPath(path)).toBe("en");
      expect(Object.values(HTML_LANG)).not.toContain(l);
    }
    for (const path of ["/", "/faq", PAGE_ROUTES.manager.en, FR_ROUTES.manager, null]) expect(landingLangOf(path)).toBeNull();
    expect(landingTwins("faq")).toEqual({});
  });

  it("have every block the landing draws, fit a search result and leave no token", () => {
    const en = PAGES_EN.manager;
    for (const l of LOCALES) {
      const { page } = LANDINGS[l];
      const { shots, ...blocks } = page.landing!;
      const { shots: enShots, ...enBlocks } = en.landing!;
      expect(shape(blocks), l).toEqual(shape(enBlocks));
      for (const id of Object.keys(shots)) expect(Object.keys(enShots), id).toContain(id);
      const ids = en.sections.map((s) => s.id);
      for (const s of page.sections) expect(ids).toContain(s.id);
      expect(withBrand(page.metaTitle).length, l).toBeLessThanOrEqual(66);
      expect(page.metaDescription.length, l).toBeGreaterThanOrEqual(110);
      expect(page.metaDescription.length, l).toBeLessThanOrEqual(170);
      for (const text of strings(page)) expect(text).not.toMatch(/\{\w+\}|[–—]/);
    }
  });

  it("are in the hreflang set of the landing, each with its own canonical", () => {
    const paths = { enPath: PAGE_ROUTES.manager.en, ptPath: PAGE_ROUTES.manager.pt, frPath: FR_ROUTES.manager, others: LANDING_ROUTES };
    const set = contentMetadata(PAGES_EN.manager, { ...paths, locale: "en" }).alternates?.languages;
    expect(set).toMatchObject({ "en-US": paths.enPath, "fr-FR": paths.frPath, ...LANDING_ROUTES });
    for (const l of LOCALES) {
      const meta = contentMetadata(LANDINGS[l].page, { ...paths, locale: l });
      expect(meta.alternates?.canonical).toBe(LANDING_ROUTES[l]);
      expect(meta.alternates?.languages).toEqual(set);
    }
  });
});

describe("one page for the career mode search", () => {
  // The manager landing owns "rocket league career mode"; a guide whose H1 leads with it splits the query (#454).
  it("the career guide leads with Road to Worlds, in English and Portuguese", () => {
    expect(PAGES_EN["career-guide"].title).toMatch(/^Road to Worlds Guide/);
    expect(PAGES_PT["career-guide"].title).toMatch(/^Guia do Road to Worlds/);
  });
});

describe("page dates", () => {
  it("give a day for a known page and for one the ledger has not seen", () => {
    for (const path of ["/", "/faq", "/no-such-page"]) expect(pageDate(path)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
