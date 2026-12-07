/**
 * rc4 F3 (R392, DESIGN-DECISIONS #341): the inbox's one category map. No two
 * categories look alike (icon and tone), every category has its words in both
 * languages, and the mail the game writes lands where a manager would look.
 */

import { describe, expect, it } from "vitest";
import { CAREER_INSERTS_CATALOG } from "@/data/career/inserts";
import { CAREER_EN } from "@/content/copy.career.en";
import { CAREER_PT } from "@/content/copy.career.pt";
import type { MailItem } from "@/engine/career/types";
import { INSERT_CATEGORY, MAIL_CATEGORIES, MAIL_CATEGORY_STYLE, decisionCategoryOf, mailCategoryOf, type MailCategory } from "./mailCategory";

const mail = (titleKey: string, kind: MailItem["kind"] = "club", fromKey = "staff", params?: MailItem["params"]): Pick<MailItem, "titleKey" | "kind" | "fromKey" | "params"> => ({ titleKey, kind, fromKey, params });

describe("rc4 F3: the inbox categories", () => {
  it("no two categories share their icon and their colour (and none shares either)", () => {
    const pairs = MAIL_CATEGORIES.map((c) => `${MAIL_CATEGORY_STYLE[c].icon}|${MAIL_CATEGORY_STYLE[c].tone}`);
    expect(new Set(pairs).size).toBe(MAIL_CATEGORIES.length);
    expect(new Set(MAIL_CATEGORIES.map((c) => MAIL_CATEGORY_STYLE[c].icon)).size).toBe(MAIL_CATEGORIES.length);
    expect(new Set(MAIL_CATEGORIES.map((c) => MAIL_CATEGORY_STYLE[c].tone)).size).toBe(MAIL_CATEGORIES.length);
  });

  it("the list and the map hold the same categories, each with a label in English and Portuguese", () => {
    expect([...MAIL_CATEGORIES].sort()).toEqual(Object.keys(MAIL_CATEGORY_STYLE).sort());
    for (const c of MAIL_CATEGORIES) {
      expect(CAREER_EN.rc4Decisions.category[c], c).toBeTruthy();
      expect(CAREER_PT.rc4Decisions.category[c], c).toBeTruthy();
    }
  });

  it("every weekly insert has a category", () => {
    for (const def of CAREER_INSERTS_CATALOG) expect(INSERT_CATEGORY[def.id], def.id).toBeDefined();
  });

  it("the mail the game writes reads as what it is about", () => {
    const cases: [Pick<MailItem, "titleKey" | "kind" | "fromKey" | "params">, MailCategory][] = [
      [mail("lockerTalk_load"), "player"],
      [mail("lockerMood"), "player"],
      [mail("lockerPromiseBroken"), "player"],
      [mail("unavailable"), "player"],
      [mail("mediaOffer", "club", "sponsor"), "media"],
      [mail("incomingBid", "offer"), "transfer"],
      [mail("tradeAgreed", "offer"), "transfer"],
      [mail("sponsorOffers", "sponsor", "sponsor"), "sponsor"],
      [mail("contractExpiring", "contract"), "contract"],
      [mail("bankLoan", "finance", "bank"), "finance"],
      [mail("cashWarning", "finance", "accountant"), "finance"],
      [mail("boardPackage", "club", "board"), "board"],
      [mail("ownerTierUp", "club", "owner"), "board"],
      [mail("coachHired"), "staff"],
      [mail("coachContractExpiring", "contract"), "staff"],
      [mail("qualifiedRegional", "club", "league"), "event"],
      [mail("clubCupWon", "club", "league"), "event"],
      [mail("clubTableFinal", "club", "league"), "league"],
      [mail("clubPromoted", "club", "league"), "league"],
      [mail("unlock", "unlock"), "unlock"],
      [mail("decision_insert", "sponsor", "sponsor", { insert: "ins-sponsor-content" }), "sponsor"],
      [mail("decision_insert", "club", "staff", { insert: "ins-lan-bootcamp" }), "staff"],
      [mail("decision_invite"), "event"],
      [mail("decision_training"), "staff"],
      [mail("decision_post"), "media"],
      [mail("decision_contractReview", "contract"), "contract"],
    ];
    for (const [item, want] of cases) expect(mailCategoryOf(item), item.titleKey).toBe(want);
  });

  it("a decision's category is its subject's (a talk the locker room's, a bid a transfer's, an insert its own)", () => {
    expect(decisionCategoryOf("talk")).toBe("player");
    expect(decisionCategoryOf("media")).toBe("media");
    expect(decisionCategoryOf("bid")).toBe("transfer");
    expect(decisionCategoryOf("invite")).toBe("event");
    expect(decisionCategoryOf("insert", "ins-coach-clinic")).toBe("staff");
    expect(decisionCategoryOf("insert", "ins-charity-cup")).toBe("event");
  });
});
