/**
 * rc.54 (Miguel): Road to Worlds has NO guided tour on Calendar, Market,
 * Standings, Inbox and Club. The HQ, Squad, Training and Finances keep theirs.
 * Also: the copy carries exactly the chapters that exist, in EN and PT, and the
 * tour component offers nothing else.
 */
import { playedAnEvent } from "@/components/career/careerUi";
import type { CareerSave } from "@/engine/career/types";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { CAREER_EN } from "@/content/copy.career.en";
import { CAREER_PT } from "@/content/copy.career.pt";
import { CAREER_TOUR_CHAPTERS, careerTourChapter, hqAutoChapter } from "./careerTourChapters";

/** v2.1.3 (R263): "intro" reads the HQ chapter's words (welcome, first); it has no copy object of its own. */
const COPY_CHAPTERS = CAREER_TOUR_CHAPTERS.filter((c) => c !== "intro");

const REMOVED = ["calendar", "market", "standings", "news", "inbox", "club"] as const;

/** Keys of `tour` that are a chapter (an object of steps), not a label or a formatter. */
const chapterKeys = (tour: Record<string, unknown>): string[] =>
  Object.keys(tour)
    // `beta` (2.0.0) is the one-time beta notice shown after the HQ chapter, not a chapter.
    .filter((key) => key !== "beta" && key !== "update" && typeof tour[key] === "object" && tour[key] !== null)
    .sort();

describe("career tour chapters", () => {
  it.each(REMOVED)("no tour on /career/%s", (tab) => {
    expect(careerTourChapter(`/career/${tab}`)).toBeNull();
    expect(careerTourChapter(`/career/${tab}/`)).toBeNull();
  });

  it("the HQ, Squad, Training and Finances keep their chapter", () => {
    expect(careerTourChapter("/career")).toBe("hub");
    expect(careerTourChapter("/career/")).toBe("hub");
    expect(careerTourChapter("/career/squad")).toBe("squad");
    expect(careerTourChapter("/career/training")).toBe("training");
    expect(careerTourChapter("/career/finances/")).toBe("finances");
    expect([...CAREER_TOUR_CHAPTERS].sort()).toStrictEqual(["finances", "hub", "intro", "squad", "training"]);
  });

  it("v2.1.3 (R263): the HQ opens the short intro on day one, its full chapter only after an event", () => {
    expect(hqAutoChapter({ intro: false, hub: false }, false)).toBe("intro");
    expect(hqAutoChapter({ intro: true, hub: false }, false)).toBeNull();
    expect(hqAutoChapter({ intro: true, hub: false }, true)).toBe("hub");
    // A player who saw the HQ chapter before 2.1.3 gets neither.
    expect(hqAutoChapter({ intro: false, hub: true }, false)).toBeNull();
    expect(hqAutoChapter({ intro: false, hub: true }, true)).toBeNull();
    // The intro is no route's chapter: the help button on the HQ reopens the full one.
    expect(careerTourChapter("/career")).toBe("hub");
  });

  it("no tour anywhere else (the event, follow, saves and review screens, odd paths)", () => {
    for (const path of ["/career/event", "/career/follow", "/career/saves", "/career/review", "/career/new", "/", "", null, undefined, "/career/constructor", "/play"]) {
      expect(careerTourChapter(path)).toBeNull();
    }
  });

  it("the copy has exactly the chapters that exist, keyed the same in EN and PT", () => {
    const expected = [...COPY_CHAPTERS].sort();
    expect(chapterKeys(CAREER_EN.tour)).toStrictEqual(expected);
    expect(chapterKeys(CAREER_PT.tour)).toStrictEqual(expected);
    for (const chapter of COPY_CHAPTERS) {
      const en = CAREER_EN.tour[chapter] as Record<string, unknown>;
      const pt = CAREER_PT.tour[chapter] as Record<string, unknown>;
      expect(Object.keys(pt).sort()).toStrictEqual(Object.keys(en).sort());
    }
  });

  it("the tour component builds no step for a removed tab", () => {
    const source = readFileSync(resolve(__dirname, "CareerTour.tsx"), "utf8");
    for (const token of ["calendar-month", "calendar-next", "market-tabs", "market-search", "standings-tabs", "standings-table", "club-progress", "club-trophies"]) {
      expect(source).not.toContain(token);
    }
    for (const chapter of ["market", "calendar", "standings", "club"]) {
      expect(source).not.toContain(`case "${chapter}"`);
    }
  });
});

describe("the first event is the player's own (v2.3.13)", () => {
  const save = (over: object) => ({ eventResults: [], history: [], ...over }) as unknown as CareerSave;
  it("does not count the events other clubs played", () => {
    expect(playedAnEvent(save({}))).toBe(false);
    expect(playedAnEvent(save({ eventResults: [{ eventId: "cup" }] }))).toBe(false);
    expect(playedAnEvent(save({ eventResults: [{ eventId: "cup" }, { eventId: "mine", userPlacement: "top8" }] }))).toBe(true);
    expect(playedAnEvent(save({ history: [{}] }))).toBe(true);
  });
});
