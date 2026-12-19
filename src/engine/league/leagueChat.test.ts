import { describe, expect, it } from "vitest";
import { LEAGUE } from "@/config/balance";
import { EN } from "@/content/copy.en";
import { PT } from "@/content/copy.pt";
import { chatLineOf, chatWaitMs, cleanChatText, mergeChat, QUICK_CHAT, type ChatLine } from "./leagueChat";

describe("league chat", () => {
  it("cleans what a screen sends: control characters and space runs folded, trimmed, capped", () => {
    expect(cleanChatText("  gl\u0007  \n hf  ")).toBe("gl hf");
    expect(cleanChatText("   ")).toBe("");
    expect(cleanChatText("x".repeat(500))).toHaveLength(LEAGUE.chat.maxLength);
  });

  it("reads the relay's lines and drops what it cannot show", () => {
    expect(chatLineOf({ t: "say", from: "pa", at: 5, text: " hi " })).toEqual({ from: "pa", at: 5, text: "hi" });
    expect(chatLineOf({ from: "pa", at: 5, q: "gg" })).toEqual({ from: "pa", at: 5, q: "gg" });
    expect(chatLineOf({ from: "pa", at: 5, q: "from-a-newer-build" })).toBeNull();
    expect(chatLineOf({ from: "pa", at: 5, text: "   " })).toBeNull();
    expect(chatLineOf({ from: 3, at: 5, text: "x" })).toBeNull();
    expect(chatLineOf(null)).toBeNull();
  });

  it("merges a backlog into the screen's lines once each, in the relay's order, the last few", () => {
    const a: ChatLine = { from: "pa", at: 1, text: "a" };
    const b: ChatLine = { from: "pb", at: 2, text: "b" };
    const c: ChatLine = { from: "pa", at: 3, q: "gg" };
    expect(mergeChat([a, c], [b, a, c])).toEqual([a, b, c]);
    const many = Array.from({ length: LEAGUE.chat.keep + 10 }, (_, i): ChatLine => ({ from: "pa", at: i, text: String(i) }));
    const kept = mergeChat([], many);
    expect(kept).toHaveLength(LEAGUE.chat.keep);
    expect(kept[0].at).toBe(10);
  });

  it("every quick-chat key has words in English and Portuguese", () => {
    for (const [locale, copy] of [["en", EN], ["pt", PT]] as const) {
      const quick = copy.LEAGUE_UI.chat.quick as Record<string, string>;
      for (const q of QUICK_CHAT) expect(quick[q], `${locale} ${q}`).toBeTruthy();
    }
  });
});

describe("league chat burst (v2.3.7)", () => {
  it("lets five lines go in a row, then waits until the window from the first has passed", () => {
    expect(chatWaitMs([], 0, 5, 6000)).toBe(0);
    expect(chatWaitMs([0, 100, 200, 300], 400, 5, 6000)).toBe(0);
    expect(chatWaitMs([0, 100, 200, 300, 400], 500, 5, 6000)).toBe(5500);
    expect(chatWaitMs([0, 100, 200, 300, 400], 6000, 5, 6000)).toBe(0);
  });
});
