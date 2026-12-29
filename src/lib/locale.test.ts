/**
 * rc.32 (DRAFT-11, #148): the URL decides the language of a page's static
 * HTML. These lock the decision itself and tie the PT list to the PT route
 * files, so a new page under src/app/pt cannot ship English chrome.
 * (`scripts/postexport.mjs` checks the exported HTML itself.)
 */

import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { FR_ROUTES, PAGE_ROUTES } from "@/content/pageRoutes";
import { FR_PATHS, HTML_LANG, PT_PATHS, UI_LOCALES, localeOfPath, pageLocaleOf } from "./locale";
import { localePath } from "@/content/pageRoutes";

/** Route paths of every page.tsx under a directory of src/app. */
function pageRoutes(appDir: string, sub: string): string[] {
  const root = join(appDir, sub);
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name === "page.tsx") {
        const rel = relative(appDir, dir).split(sep).join("/");
        out.push(`/${rel}`);
      }
    }
  };
  walk(root);
  return out.sort();
}

describe("localeOfPath", () => {
  it("answers PT for the PT landing page and every PT content page", () => {
    expect(localeOfPath("/pt")).toBe("pt");
    for (const { pt } of Object.values(PAGE_ROUTES)) expect(localeOfPath(pt)).toBe("pt");
  });

  it("answers EN for the EN twins, the game routes and the home", () => {
    for (const { en } of Object.values(PAGE_ROUTES)) expect(localeOfPath(en)).toBe("en");
    for (const p of ["/", "/play", "/collection", "/how-to-play", "/career", "/career/new", "/_not-found"]) {
      expect(localeOfPath(p)).toBe("en");
    }
  });

  it("ignores one trailing slash", () => {
    expect(localeOfPath("/pt/")).toBe("pt");
    expect(localeOfPath("/pt/faq/")).toBe("pt");
    expect(localeOfPath("/faq/")).toBe("en");
  });

  it("answers EN for unknown /pt URLs (the English 404 page is served there) and look-alikes", () => {
    expect(localeOfPath("/pt/nao-existe")).toBe("en");
    expect(localeOfPath("/ptx")).toBe("en");
    expect(localeOfPath("/about/pt")).toBe("en");
  });

  it("answers EN without a pathname (outside the router)", () => {
    expect(localeOfPath(null)).toBe("en");
    expect(localeOfPath(undefined)).toBe("en");
    expect(localeOfPath("")).toBe("en");
  });
});

describe("PT pages", () => {
  const APP = join(process.cwd(), "src", "app");

  it("every page under src/app/pt is a PT path, and every PT path has a page", () => {
    expect(pageRoutes(APP, "pt")).toEqual([...PT_PATHS].sort());
  });

  it("uses the hreflang tag of the sitemap and the content pages for <html lang>", () => {
    expect(HTML_LANG).toEqual({ en: "en", pt: "pt-BR", fr: "fr" });
  });

  it("v2.2 FRENCH: French is a UI language; its pages and links are the English ones but the career landing's", () => {
    expect(UI_LOCALES).toEqual(["en", "fr", "pt"]);
    expect(pageLocaleOf("fr")).toBe("en");
    expect(pageLocaleOf("pt")).toBe("pt");
    expect(localePath("ratings", "fr")).toBe(localePath("ratings", "en"));
    expect(localeOfPath("/fr")).toBe("en");
  });
});

describe("FR pages (v2.2, #318)", () => {
  const APP = join(process.cwd(), "src", "app");

  it("the two career landings are the French pages, and their URLs are French", () => {
    // v2.4 (#451): the Player Career landing joined the manager's.
    expect(Object.keys(FR_ROUTES)).toEqual(["manager", "player"]);
    expect([...FR_PATHS]).toEqual([FR_ROUTES.manager, FR_ROUTES.player]);
    expect(localeOfPath(FR_ROUTES.manager)).toBe("fr");
    expect(localeOfPath(FR_ROUTES.player)).toBe("fr");
    expect(localeOfPath(`${FR_ROUTES.manager}/`)).toBe("fr");
    expect(localeOfPath("/fr/n-existe-pas")).toBe("en");
  });

  it("a French player's links reach the French landing, and the English page everywhere else", () => {
    expect(localePath("manager", "fr")).toBe(FR_ROUTES.manager);
    expect(localePath("manager", "en")).toBe(PAGE_ROUTES.manager.en);
    expect(localePath("manager", "pt")).toBe(PAGE_ROUTES.manager.pt);
    expect(localePath("career-guide", "fr")).toBe(PAGE_ROUTES["career-guide"].en);
  });

  it("every page under src/app/fr is a French path, and every French path has a page", () => {
    expect(pageRoutes(APP, "fr")).toEqual([...FR_PATHS].sort());
  });
});
