/**
 * rc.36 (ROADMAP POL-02, Miguel's rc.35 playtest; R84): HQ's squad, finance
 * and progression blocks, rendered. The starters stay Draft cards while the
 * reserve and the coach are thin rows again (rc.33's shape); the finance
 * block prints only the balance, the weekly out, the chart, and the
 * next-payroll and runway lines (no debt, even with a loan); the progression
 * card shows the latest reached rung and its neighbors, shares one footer
 * row between "See more" and Finances, and keeps a three-rung track.
 */

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CAREER_CALENDAR } from "@/config/balance";
import { CAREER_EN } from "@/content/copy.career.en";
import { firstDayOfWeek } from "@/engine/career/calendar";
import type { CareerSave, CoachState } from "@/engine/career/types";
import { createCareerSave, type CreateCareerInput } from "@/store/careerFlow";
import { userTeamPreview } from "@/components/career/careerUi";
import { SquadBlock } from "./SquadBlock";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Polish Org",
    abbrev: "POL",
    managerName: "Bot",
    country: "BR",
    region: "SAM",
    crestId: "shield:wolf",
    colors: { primary: "#1d4ed8", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  style: "balanced",
  rosterKey: "balanced",
};

function fresh(seed = 36_202): CareerSave {
  const save = createCareerSave(INPUT, seed);
  for (let s = 0; s < 2; s++) for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) save.flags[`insertRolled:${s}:${w}`] = true;
  save.sponsorOffers = null;
  return save;
}

const COACH: CoachState = {
  id: "coach:polish",
  name: "Coach Polish",
  overall: 78,
  bonusType: "offense",
  bonusLevel: "B",
  salaryPerSplit: 2_000,
  source: "generated",
};

/** A save with a reserve (contract in its final stretch) and a coach. */
function withBench(): CareerSave {
  const save = fresh();
  save.clock = { seasonIndex: 0, day: firstDayOfWeek(26) };
  save.squad.push({ ...structuredClone(save.squad[0]), id: "fic:SAM:bench", name: "Benchwarmer", overall: 81.2, role: "sub", contractEndSeason: 0 });
  save.coach = COACH;
  return save;
}

const squadHtml = (save: CareerSave) =>
  renderToStaticMarkup(createElement(SquadBlock, { save, C: CAREER_EN, team: userTeamPreview(save), chemTiers: {} }));

describe("rc.36 POL-02 — HQ squad: the reserve and the coach thin again", () => {
  it("the starters stay Draft cards; the reserve is a row with his overall and role", () => {
    const save = withBench();
    const html = squadHtml(save);
    // Three cards only (the starters): the reserve is no longer a card.
    for (const p of save.squad.filter((p) => save.starterIds.includes(p.id))) {
      expect(html).toContain('aria-label="' + p.name + ", " + Math.round(p.overall) + '"');
    }
    expect(html.match(/card-frame/g)).toHaveLength(3);
    expect(html).toContain("Benchwarmer");
    expect(html).toContain(">81<");
    expect(html).toContain(CAREER_EN.hub.cardReserve);
  });

  it("the coach is a row: name and OVR, linking to Training", () => {
    const html = squadHtml(withBench());
    expect(html).toContain("Coach Polish");
    expect(html).toContain(">78<");
    expect(html).toContain('href="/career/training"');
  });

  it("an empty reserve or coach seat says how to fill it", () => {
    const save = fresh();
    save.coach = null;
    const html = squadHtml(save);
    expect(save.squad.filter((p) => !save.starterIds.includes(p.id))).toHaveLength(0);
    expect(html).toContain(CAREER_EN.hub.signReserve);
    expect(html).toContain(CAREER_EN.hub.hireCoach);
    expect(html).toContain('href="/career/market#coaches"');
  });
});
