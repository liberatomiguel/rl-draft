import { describe, expect, it } from "vitest";
import {
  CAREER_FOUND_HREF,
  CAREER_QUICK_START_HREF,
  careerDoorOf,
  careerTakeoverHref,
  linkedOrgOf,
  newCareerHref,
  wantsQuickStart,
} from "./careerEntry";

describe("career entry from the search pages", () => {
  it("reads the quick-start flag from a query string", () => {
    expect(wantsQuickStart("?start=quick")).toBe(true);
    expect(wantsQuickStart("?utm_source=x&start=quick")).toBe(true);
    expect(wantsQuickStart("")).toBe(false);
    expect(wantsQuickStart("?start=custom")).toBe(false);
    expect(wantsQuickStart("?quick")).toBe(false);
  });

  it("keeps the flag on the way to the founding wizard", () => {
    expect(newCareerHref("?start=quick")).toBe("/career/new?start=quick");
    expect(newCareerHref("")).toBe("/career/new");
  });

  it("v2.1.2: the landing's two buttons open the wizard's two doors (#313)", () => {
    const at = (href: string) => new URL(href, "https://rocketdraft.app");
    expect(at(CAREER_FOUND_HREF).pathname).toBe("/career/new");
    expect(careerDoorOf(at(CAREER_FOUND_HREF).search)).toBe("found");
    expect(careerDoorOf(at(careerTakeoverHref()).search)).toBe("takeover");
    expect(careerDoorOf(at(careerTakeoverHref("team-vitality")).search)).toBe("takeover");
    expect(linkedOrgOf(at(careerTakeoverHref("team-vitality")).search)).toBe("team-vitality");
    expect(careerDoorOf("?start=quick")).toBeNull();
    expect(careerDoorOf("")).toBeNull();
    // A hand-edited link never reaches the pick with markup in it.
    expect(linkedOrgOf("?org=%3Cscript%3E")).toBeNull();
    expect(linkedOrgOf("?start=takeover")).toBeNull();
  });

  it("the landing link carries the flag", () => {
    expect(wantsQuickStart(new URL(CAREER_QUICK_START_HREF, "https://rocketdraft.app").search)).toBe(true);
    expect(new URL(CAREER_QUICK_START_HREF, "https://rocketdraft.app").pathname).toBe("/career");
  });
});
