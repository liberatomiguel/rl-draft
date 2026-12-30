/** Player Career: every page is reachable by name, and every link the screens write lands on one. */
import { describe, expect, it } from "vitest";
import type { PlayerSave } from "@/engine/player/types";
import { GROUPS, PAGES, pageAt, pagesOf, phonePages } from "./pages";

const at = (ch: number, studio = ch >= 5 ? 1 : 0) => ({ path: { ch }, team: null, gear: { studio } }) as unknown as PlayerSave;

describe("the player career's pages", () => {
  it("never gives one address to two pages", () => {
    const all = PAGES.flatMap((p) => p.views.map((v) => `${p.area}/${v}`));
    expect(new Set(all).size).toBe(all.length);
  });

  it("opens each page at its own address", () => {
    for (const p of PAGES) expect(pageAt(at(8), p.area, p.views[0]).page.key).toBe(p.key);
  });

  it("keeps the links the screens use", () => {
    const go = (area: Parameters<typeof pageAt>[1], view = "") => pageAt(at(5), area, view).page.key;
    expect([go("home"), go("player"), go("player", "mechanics"), go("player", "inspiration"), go("compete"), go("compete", "news"), go("team"), go("team", "interest"), go("life"), go("life", "home"), go("life", "business"), go("home", "chat-friend"), go("home", "mail"), go("player", "social"), go("life", "content")]).toEqual(["home", "profile", "training", "profile", "ranked", "news", "team", "clubs", "house", "house", "money", "home", "mail", "profile", "content"]);
  });

  it("goes home from a page the career does not have yet, or an address nobody wrote", () => {
    expect(pageAt(at(1), "team", "offers").page.key).toBe("home");
    expect(pageAt(at(2), "life", "people").page.key).toBe("home");
    expect(pageAt(at(8), "compete", "nothing").page.key).toBe("home");
  });

  it("has no house, money or studio until there is one", () => {
    const life = (s: PlayerSave) => pagesOf(s).filter((p) => p.group === "life" && p.key !== "garage" && p.key !== "people").map((p) => p.key);
    expect([life(at(1)), life(at(2)), life(at(3)), life(at(3, 1))]).toEqual([[], ["house"], ["house", "money"], ["house", "money", "content"]]);
    expect(pageAt(at(1), "life", "setup").page.key).toBe("home");
    expect(pageAt(at(2), "life", "home")).toMatchObject({ page: { key: "house" }, view: "setup" });
    expect(pageAt(at(3), "life", "home")).toMatchObject({ page: { key: "house" }, view: "home" });
  });

  it("grows with the chapters, with four pages on a phone that are always open", () => {
    expect(pagesOf(at(1)).length).toBeLessThan(pagesOf(at(2)).length);
    expect(pagesOf(at(8))).toHaveLength(PAGES.length);
    for (const ch of [1, 2, 8]) {
      const open = pagesOf(at(ch)).map((p) => p.key);
      expect(phonePages(at(ch))).toHaveLength(4);
      for (const k of phonePages(at(ch))) expect(open).toContain(k);
      for (const g of GROUPS.slice(0, ch < 2 ? 2 : 3)) expect(pagesOf(at(ch)).some((p) => p.group === g)).toBe(true);
    }
  });
});
