/**
 * v2.3.0-rc.3 club era (front C): the screens' reads of the regional pyramid.
 * One EU partner takeover is played to week 18 (three Cup rounds, six Series
 * stops and three league rounds behind it); the Cup bracket, the Series table, the club income and
 * the ledger's club lines are checked against the save they read.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { CAREER_EN } from "@/content/copy.career.en";
import { clubCupRoundsOf, clubCupSizeOf, clubEventDef, weekOfDay } from "@/engine/career/calendar";
import { cupBigSideOf } from "@/engine/career/clubPyramid";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { playArcCareer } from "@/store/careerArcBot";
import { createCareerSave } from "@/store/careerFlow";
import {
  clubIncomeOf,
  clubLedgerKindOf,
  clubShortNameOf,
  cupBracketViewOf,
  cupRoundNameOf,
  seriesTableViewOf,
} from "./clubPyramidView";

const flags = FEATURES as unknown as Record<string, boolean>;
const KEYS = ["clubEra", "realOrgStart", "matchdayStyles", "matchdayDecisions"];
const before: Record<string, boolean> = {};
const AT_WEEK = 18;
let save: CareerSave;

class Captured extends Error {}

beforeAll(() => {
  for (const k of KEYS) {
    before[k] = flags[k];
    flags[k] = true;
  }
  const seed = 4242;
  const era = CAREER_CLUB.fromSeasonIndex;
  const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty: "normal" });
  const pick = realOrgChoicesFor("EU", { careerSeed: seed, seasonIndex: era, difficulty: "normal", world }).find((o) => o.ref === "team-heretics")!;
  const start = createCareerSave(
    {
      identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region: "EU", crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty: "normal",
      rosterKey: "balanced",
      realOrgRef: pick.ref,
      startSeasonIndex: era,
    },
    seed,
  );
  try {
    playArcCareer({
      region: "EU", difficulty: "normal", policy: "tuned", seed, seasons: 1, startFrom: start, budgetMs: 600_000,
      onDay: (s) => {
        if (s.activeEvent || !s.competition.club?.pyramid) return;
        if (weekOfDay(s.clock.day) >= AT_WEEK) {
          save = structuredClone(s);
          throw new Captured();
        }
      },
    });
  } catch (e) {
    if (!(e instanceof Captured)) throw e;
  }
}, 600_000);

afterAll(() => {
  for (const k of KEYS) flags[k] = before[k];
});

describe("club pyramid views (front C)", () => {
  it("captured a pyramid season at week 18", () => {
    expect(save).toBeDefined();
    expect(save.competition.club?.pyramid).toBe(true);
  });

  it("the Cup bracket: every round, its ties, winners from the tie, upsets by the shared rule", () => {
    const club = save.competition.club!;
    const view = cupBracketViewOf(save, club, "EU")!;
    expect(view.size).toBe(clubCupSizeOf("EU"));
    expect(view.rounds).toHaveLength(clubCupRoundsOf("EU"));
    expect(view.rounds[0].ties).toHaveLength(view.size / 2);
    expect(view.rounds[view.rounds.length - 1].final).toBe(true);
    const big = cupBigSideOf(club, "EU");
    let played = 0;
    for (const r of view.rounds) {
      for (const t of r.ties) {
        if (!t.winner) continue;
        played += 1;
        expect([t.a, t.b]).toContain(t.winner);
        const loser = t.winner === t.a ? t.b : t.a;
        expect(t.upset).toBe(Boolean(loser && big(loser) && !big(t.winner)));
      }
    }
    expect(played).toBeGreaterThan(0);
    expect(["notIn", "alive", "out", "champion"]).toContain(view.user.status);
    if (view.user.status === "out") {
      const lost = view.rounds[view.user.round! - 1].ties.find((t) => t.user)!;
      expect(lost.winner).not.toBe("user");
    }
  });

  it("rc.5 (R438): the fixed bracket — each round's pairs are the round before's winners in order, an unknown side names its tie", () => {
    const club = save.competition.club!;
    const cup = club.cup!.EU!;
    for (let r = 2; r <= cup.rounds.length; r++) expect(cup.rounds[r - 1]).toEqual(cup.winners[r - 2]);
    const view = cupBracketViewOf(save, club, "EU")!;
    for (let r = 1; r < view.rounds.length; r++) {
      const prev = view.rounds[r - 1];
      view.rounds[r].ties.forEach((t, i) => {
        for (const [side, from, feed] of [[t.a, t.fromA, prev.ties[2 * i]], [t.b, t.fromB, prev.ties[2 * i + 1]]] as const) {
          if (feed.winner) expect(side).toBe(feed.winner);
          else if (feed.a && feed.b) expect(from).toEqual([feed.a, feed.b]);
          else expect(side ?? null).toBeNull();
        }
      });
    }
  });

  it("the Series table: ranks in order, points never rising down the table, a partner has no row", () => {
    const club = save.competition.club!;
    const view = seriesTableViewOf(save, club, "EU")!;
    expect(view.stopsTotal).toBe(CAREER_CLUB.pyramid.series.stopWeeks.length);
    // Every stop before this week is played, the user's or not (a partner played only its invitations).
    expect(view.stopsPlayed).toBe(CAREER_CLUB.pyramid.series.stopWeeks.filter((w) => w < weekOfDay(save.clock.day)).length);
    expect(view.next?.week).toBe(CAREER_CLUB.pyramid.series.stopWeeks.find((w) => w >= weekOfDay(save.clock.day)));
    view.rows.forEach((r, i) => expect(r.rank).toBe(i + 1));
    for (let i = 1; i < view.rows.length; i++) expect(view.rows[i].points).toBeLessThanOrEqual(view.rows[i - 1].points);
    expect(view.partner).toBe(true);
    expect(view.rows.some((r) => r.user)).toBe(false);
    // The Cup's seats were taken after stop 2: that line is a tag now, not a projection.
    expect(view.lines.cup).toBeNull();
    expect(view.rows.some((r) => r.cup)).toBe(true);
  });

  it("the club income adds up its parts, and a partner's share installments are counted", () => {
    const v = clubIncomeOf(save)!;
    expect(v.total).toBe(v.parts.reduce((t, p) => t + p.amount, 0));
    for (const p of v.parts) expect(p.amount).toBeGreaterThan(0);
    expect(v.share).not.toBeNull();
    expect(v.share!.paid).toBeLessThanOrEqual(v.share!.of);
    const fees = save.finances.ledger.filter((e) => e.seasonIndex === save.clock.seasonIndex && clubLedgerKindOf(e) === "matchFee");
    expect(fees.length).toBeGreaterThan(0);
    expect(v.parts.find((p) => p.key === "matchFee")?.count).toBe(fees.length);
  });

  it("short names for the week strip, and the Cup's round names", () => {
    const s = save.clock.seasonIndex;
    expect(clubShortNameOf(CAREER_EN, clubEventDef(s, { kind: "cup", region: "EU", round: 1 }))).toBe(`Cup · R${clubCupSizeOf("EU")}`);
    expect(clubShortNameOf(CAREER_EN, clubEventDef(s, { kind: "series", region: "EU", stop: 3 }))).toBe("Series · Stop 3");
    expect(clubShortNameOf(CAREER_EN, clubEventDef(s, { kind: "league", region: "EU", round: 4 }))).toBe("League · R4");
    expect(clubShortNameOf(CAREER_EN, { club: undefined })).toBeNull();
    expect(cupRoundNameOf(CAREER_EN, "qf")).toBe("Quarterfinal");
    expect(cupRoundNameOf(CAREER_EN, "r32")).toBe("Round of 32");
  });
});
