import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUFF_LEVEL_VALUE, TEAM_RATING } from "@/config/balance";
import { lineups, orgById, orgs } from "@/data";
import { orgBuffForLineup, resolveOfferCard, resolveOrg, resolvePick } from "./cards";
import { assembleTournamentTeam, buildLineupTeam, buildUserTeam } from "./teams";
import type { BuffLevel, Roster, Stats, StatKey } from "./types";

const catalog = JSON.parse(readFileSync(new URL("../../data-sources/org-buffs.json", import.meta.url), "utf8")) as {
  aliases: Record<string, string>;
  profiles: Record<string, { buffLevel: BuffLevel; buffType: StatKey }>;
};

describe("organization buffs belong to identity, across eras and saved provenance", () => {
  it("covers every org and every lineup with the reviewed canonical profile", () => {
    for (const org of orgs) {
      const profile = catalog.profiles[catalog.aliases[org.id] ?? org.id];
      expect(profile, org.id).toBeDefined();
      expect(org.buffLevel, org.id).toBe(profile.buffLevel);
      expect(org.buffType, org.id).toBe(profile.buffType);
    }
    for (const lineup of lineups) {
      expect(lineup.orgBuffLevel, lineup.id).toBe(orgById.get(lineup.orgId)!.buffLevel);
    }
  });

  it("gives sponsor and regional aliases the same level and attribute", () => {
    for (const [id, canonical] of Object.entries(catalog.aliases)) {
      const a = orgById.get(id)!;
      const b = orgById.get(canonical)!;
      expect([a.buffLevel, a.buffType], id).toEqual([b.buffLevel, b.buffType]);
    }
  });

  it("ignores a stale lineup buff in cards, picks, user teams and opponents", () => {
    const lineup = lineups.find(l => !l.national && l.coachId && l.subId && orgById.get(l.orgId)!.buffLevel === "+++")!;
    const org = orgById.get(lineup.orgId)!;
    const roster: Roster = {
      player1: { slot: "player1", kind: "player", refId: lineup.playerCardIds[0], fromLineupId: lineup.id },
      player2: { slot: "player2", kind: "player", refId: lineup.playerCardIds[1], fromLineupId: lineup.id },
      player3: { slot: "player3", kind: "player", refId: lineup.playerCardIds[2], fromLineupId: lineup.id },
      coach: { slot: "coach", kind: "coach", refId: lineup.coachId!, fromLineupId: lineup.id },
      sub: { slot: "sub", kind: "sub", refId: lineup.subId!, fromLineupId: lineup.id },
      org: { slot: "org", kind: "org", refId: org.id, fromLineupId: lineup.id },
    };
    const before = { user: buildUserTeam(roster, "normal"), ai: buildLineupTeam(lineup.id, "normal") };
    const original = lineup.orgBuffLevel;
    try {
      lineup.orgBuffLevel = "~";
      expect(orgBuffForLineup(org.id, lineup.id)).toBe(org.buffLevel);
      expect(resolveOrg(org.id, "~").buffLevel).toBe(org.buffLevel);
      expect(resolveOfferCard({ kind: "org", refId: org.id, availability: "available" }, lineup.id).buffLevel).toBe(org.buffLevel);
      expect(resolvePick(roster.org!).buffLevel).toBe(org.buffLevel);
      expect(buildUserTeam(roster, "normal")).toEqual(before.user);
      expect(buildLineupTeam(lineup.id, "normal")).toEqual(before.ai);
      expect(before.user.rating.orgMod).toBeCloseTo(BUFF_LEVEL_VALUE[org.buffLevel] * TEAM_RATING.org.perBuffLevel);
    } finally {
      lineup.orgBuffLevel = original;
    }
  });

  it("preserves the career's custom org and rival project kit overrides", () => {
    const stats: Stats = { offense: 85, defense: 85, mechanics: 85, consistency: 85, experience: 85, clutch: 85 };
    const input = {
      id: "career-test", name: "Career", isUser: false,
      region: "NA" as const, players: [1, 2, 3].map(n => ({ name: String(n), overall: 85, stats, lineupId: "career", orgId: "career" })),
      specialIds: [], difficulty: "normal" as const, difficultyShift: 0,
    };
    const custom = assembleTournamentTeam({ ...input, orgOverride: { name: "My club", buffType: "defense", buffLevel: "+" } });
    expect(custom.rating.orgMod).toBe(0.6);
    const real = orgs.find(o => o.buffLevel === "+++")!;
    const kit = assembleTournamentTeam({ ...input, orgId: real.id, orgBuffLevel: "++" });
    expect(kit.rating.orgMod).toBe(1.2);
  });
});
