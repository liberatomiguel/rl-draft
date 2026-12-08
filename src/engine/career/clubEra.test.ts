/**
 * Club era (SPEC-ENGINE §5.2): the club calendar template and dates, the new
 * formats (London's 24-team double elimination per rulebook 2.2.3, the league
 * round robin and its tiebreaks, the Open pipeline, the Challenger playoffs),
 * Challenger promotion, the Finale slots with London's extra slot, and the
 * partners / invites (R271, R272).
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { createRng } from "@/lib/rng";
import { placementOf } from "./careerResults";
import {
  clubEventDef,
  clubEventIdFor,
  dateOfDay,
  isWindowWeek,
  officialEventDefsForWeek,
  qualifierDefsForWeek,
  seasonModelFor,
  splitOfWeek,
  splitStartWeeks,
  weekAt,
} from "./calendar";
import {
  clubEventPrize,
  clubLeaderboardPrize,
  clubFieldRefsFor,
  clubPointsOf,
  emptyTable,
  finaleRefsFor,
  foldMatchday,
  initClubSeason,
  leagueSeatsFor,
  londonSlotsFor,
  openEntrantsFor,
  roundRobinPairs,
  snakeGroups,
  sortTable,
  summarizeClubSeason,
  swapClubRefs,
  tableComplete,
} from "./clubEra";
import type { ClubSeasonState, ClubTableRow } from "./types";
import { fastForward, initFieldTournament } from "../tournament";
import type { Region, TournamentState, TournamentTeam } from "../types";

const REGIONS = Object.keys(CAREER_CLUB.leagueSize) as Region[];
const flags = FEATURES as { clubEra: boolean };
const before = flags.clubEra;
beforeAll(() => {
  flags.clubEra = true;
});
afterAll(() => {
  flags.clubEra = before;
});

function team(id: string, rating: number): TournamentTeam {
  const v = Math.min(99, Math.max(60, rating));
  return {
    id,
    name: id,
    isUser: id === "user",
    region: "EU",
    rating: { avgPlayerOverall: rating, coachMod: 0, subMod: 0, orgMod: 0, chemMod: 0, specialMod: 0, difficultyShift: 0, total: rating },
    chemistry: { raw: 0, max: 10, percent: 0, tier: "Poor", items: [] },
    stats: { offense: v, defense: v, mechanics: v, consistency: v, experience: v, clutch: v },
    specialIds: [],
    playerNames: [`${id}-a`, `${id}-b`, `${id}-c`],
    orgId: id,
  };
}

/** Every region's orgs: the real 2027 partners, the real Kick-Off champions, and `extra` more. */
function orgsByRegion(extra = 30): Partial<Record<Region, string[]>> {
  const out: Partial<Record<Region, string[]>> = {};
  for (const r of REGIONS) {
    out[r] = [
      ...(CAREER_CLUB.partners2027[r] ?? []),
      ...(CAREER_CLUB.realKickoffChampions[r] ? [CAREER_CLUB.realKickoffChampions[r]] : []),
      ...Array.from({ length: extra }, (_, i) => `${r.toLowerCase()}-org-${String(i).padStart(2, "0")}`),
    ];
  }
  return out;
}

/** Strength: the real partners strongest, then the rest by their number. */
const strength = (ref: string): number => {
  if (ref === "user") return 70;
  const m = ref.match(/-org-(\d+)$/);
  return m ? 60 - Number(m[1]) * 0.5 : 80 - ref.length * 0.1;
};

describe("club calendar (R269, R274)", () => {
  it("a season's model: club from clubEraFrom on, only with the flag", () => {
    expect(seasonModelFor(6, 5)).toBe("classic");
    expect(seasonModelFor(6, 6)).toBe("club");
    expect(seasonModelFor(7, 6)).toBe("classic");
    expect(seasonModelFor(undefined, 9)).toBe("classic");
    flags.clubEra = false;
    expect(seasonModelFor(6, 6)).toBe("classic");
    flags.clubEra = true;
  });

  it("the club week template", () => {
    const kind = (w: number) => weekAt(w, "club").kind;
    expect([1, 2, 3].map(kind)).toEqual(["preseason", "preseason", "preseason"]);
    expect(kind(4)).toBe("clubOpen");
    expect(kind(9)).toBe("london");
    expect(kind(13)).toBe("clubOpen");
    expect(kind(15)).toBe("league");
    expect(kind(25)).toBe("league");
    expect(kind(26)).toBe("clubPlayoffs");
    expect(kind(32)).toBe("finale");
    const windows = Array.from({ length: 32 }, (_, i) => i + 1).filter((w) => isWindowWeek(w, "club"));
    expect(windows).toEqual([1, 2, 3, 10, 11, 12, 20, 21, 31]);
    expect(splitStartWeeks("club")).toEqual([4, 13, 23]);
    expect(splitOfWeek(5, "club")).toBe(1);
    expect(splitOfWeek(16, "club")).toBe(2);
    expect(splitOfWeek(28, "club")).toBe(3);
  });

  it("dates: W1 of 2027 is Monday 12/10/2026, each later club season starts 364 days on", () => {
    expect(dateOfDay(6, 1, "club")).toMatchObject({ y: 2026, m: 10, d: 12 });
    expect(dateOfDay(7, 1, "club")).toMatchObject({ y: 2027, m: 10, d: 11 });
    // London: W9 Saturday.
    expect(dateOfDay(6, clubEventDef(6, { kind: "london" }).day, "club")).toMatchObject({ y: 2026, m: 12, d: 12 });
  });

  it("event ids are additive grammar, the defs sit in their weeks", () => {
    expect(clubEventIdFor(6, { kind: "kopen", region: "EU", phase: "swiss", group: 2 })).toBe("6:club:kopen:EU:sw2");
    expect(clubEventIdFor(6, { kind: "league", region: "NA", round: 3 })).toBe("6:club:league:NA:r3");
    expect(clubEventIdFor(6, { kind: "finale" })).toBe("6:club:finale");
    expect(qualifierDefsForWeek(6, 4, "club")).toEqual([]);
    const w15 = officialEventDefsForWeek(6, 15, "club").map((d) => d.id);
    expect(w15).toHaveLength(14);
    // rc.2's template (an rc.2 save until its next season turn, R317): the 8-team leagues play 7 rounds (W15–21),
    // the 12-team ones 11 (W15–25).
    const w22 = officialEventDefsForWeek(6, 22, "club", false).map((d) => d.id);
    expect(w22.sort()).toEqual(["6:club:chal:EU:r8", "6:club:chal:NA:r8", "6:club:league:EU:r8", "6:club:league:NA:r8"]);
    // rc.3's pyramid (R318, R322): every league is still playing in W22 (8-team round 5), and W22 holds Series stop 8.
    const p22 = officialEventDefsForWeek(6, 22, "club").map((d) => d.id);
    expect(p22).toHaveLength(21);
    expect(p22).toContain("6:club:league:SAM:r5");
    expect(p22).toContain("6:club:series:SAM:8");
    expect(officialEventDefsForWeek(6, 6, "club").map((d) => d.id)).toContain("6:club:cup:EU:r1");
    expect(officialEventDefsForWeek(6, 4, "club").map((d) => d.id).sort()).toEqual([
      "6:club:kopen:MENA:sw1", "6:club:kopen:MENA:sw2", "6:club:kopen:NA:sw1", "6:club:kopen:NA:sw2", "6:club:kopen:SAM:sw1", "6:club:kopen:SAM:sw2",
    ]);
    expect(officialEventDefsForWeek(6, 9, "club").map((d) => d.id)).toEqual(["6:club:london"]);
    expect(officialEventDefsForWeek(6, 32, "club").map((d) => d.id)).toEqual(["6:club:finale"]);
  });
});

describe("London: 24-team double elimination (rulebook 2.2.3)", () => {
  const slots = Array.from({ length: 24 }, (_, i) => `s${String(i).padStart(2, "0")}`);
  const field = slots.map((id, i) => team(id, 90 - i * 0.6));
  const run = (seed: number): TournamentState => {
    const rng = createRng(seed);
    const t = initFieldTournament(field, "swiss", rng, { stage: "none", bracket: "double24" });
    return fastForward(t, "normal", rng);
  };

  it("round 1 is slots 8–23 in pairs; seeds 1–8 enter in round 2 against pair k's winner; the lower bracket crosses", () => {
    const t = run(11);
    const rounds = t.playoffs!.rounds;
    expect(rounds.map((r) => r.name)).toEqual([
      "ub_round1", "ub_round2", "lb_round1", "ub_quarterfinal", "lb_round2", "lb_round3", "ub_semifinal",
      "lb_round4", "lb_round5", "ub_final", "lb_semifinal", "lb_final", "grand_final",
    ]);
    const r1 = rounds[0].series;
    expect(r1.map((s) => [s.teamAId, s.teamBId])).toEqual(Array.from({ length: 8 }, (_, k) => [slots[8 + 2 * k], slots[9 + 2 * k]]));
    const r2 = rounds[1].series;
    r2.forEach((s, k) => {
      expect(s.teamAId).toBe(slots[k]);
      expect(s.teamBId).toBe(r1[k].winnerTeamId);
    });
    const loser = (s: { teamAId: string; teamBId: string; winnerTeamId: string }) => (s.winnerTeamId === s.teamAId ? s.teamBId : s.teamAId);
    rounds[2].series.forEach((s, k) => {
      expect(s.teamAId).toBe(loser(r2[k]));
      expect(s.teamBId).toBe(loser(r1[7 - k]));
    });
  });

  it("two losses and out, no reset; Bo5 early, Bo7 from the upper semifinals; placements add up", () => {
    for (const seed of [1, 2, 3]) {
      const t = run(seed);
      const losses = new Map<string, number>();
      for (const r of t.playoffs!.rounds) {
        for (const s of r.series) {
          const l = s.winnerTeamId === s.teamAId ? s.teamBId : s.teamAId;
          losses.set(l, (losses.get(l) ?? 0) + 1);
          const most = Math.max(...s.score);
          expect(most).toBe(CAREER_CLUB.londonBo7Rounds.includes(r.name) ? 4 : 3);
        }
      }
      expect(Math.max(...losses.values())).toBeLessThanOrEqual(2);
      expect(losses.get(t.playoffs!.championTeamId!) ?? 0).toBeLessThanOrEqual(1);
      const counts: Record<string, number> = {};
      for (const id of slots) counts[placementOf(t, id)] = (counts[placementOf(t, id)] ?? 0) + 1;
      expect(counts).toEqual({ champion: 1, runner_up: 1, third: 1, fourth: 1, top6: 2, top8: 2, top12: 4, swiss_exit: 12 });
    }
  });

  it("2027 slots: the real bracket, Kick-Off champions by region; 2028+: seeds by last Finale, league, strength", () => {
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "EU", takenRef: null, lastRegionRank: null }, previous: null });
    club.kickoffChampions = { NA: "na-org-00", EU: "eu-org-00", SAM: "sam-org-00", MENA: "mena-org-00" };
    const s = londonSlotsFor(club, strength);
    expect(s.slice(0, 8)).toEqual([...CAREER_CLUB.london2027.waiting]);
    expect(s.slice(8, 10)).toEqual(["wolves-esports", "pioneers-ssa"]);
    expect(s.slice(10, 12)).toEqual(["spacestation-gaming", "eu-org-00"]);
    expect(new Set(s).size).toBe(24);
    const later: ClubSeasonState = { ...club, seasonIndex: 7, previous: summarizeClubSeason(club) };
    later.previous!.finalePlacements = { "team-vitality": "champion", furia: "runner_up" };
    const s2 = londonSlotsFor(later, strength);
    expect(s2[0]).toBe("team-vitality"); // seed 1 waits in slot 0
    expect(s2[4]).toBe("furia"); // seed 2 waits in slot 4 (the other half)
    expect(new Set(s2).size).toBe(24);
  });
});

describe("league: single round robin, the table and its tiebreaks", () => {
  it("every pair meets exactly once; everyone plays every round", () => {
    for (const n of [8, 12]) {
      const seats = Array.from({ length: n }, (_, i) => `t${i}`);
      const met = new Set<string>();
      for (let r = 1; r <= n - 1; r++) {
        const pairs = roundRobinPairs(seats, r);
        expect(pairs).toHaveLength(n / 2);
        expect(new Set(pairs.flat()).size).toBe(n);
        for (const [a, b] of pairs) met.add([a, b].sort().join("-"));
      }
      expect(met.size).toBe((n * (n - 1)) / 2);
    }
  });

  it("match record, then game difference, then goal difference, then the initial seed", () => {
    const row = (ref: string, seed: number, wins: number, gw: number, gl: number, gf: number, ga: number): ClubTableRow => ({
      ref, seed, played: 3, wins, losses: 3 - wins, gameWins: gw, gameLosses: gl, goalsFor: gf, goalsAgainst: ga,
    });
    const table = [
      row("d", 1, 1, 5, 7, 10, 12),
      row("c", 4, 2, 7, 5, 12, 10),
      row("b", 3, 2, 7, 5, 14, 10),
      row("a", 2, 2, 8, 5, 10, 10),
      row("e", 5, 1, 5, 7, 10, 12),
    ];
    expect(sortTable(table).map((r) => r.ref)).toEqual(["a", "b", "c", "d", "e"]);
  });

  it("a matchday folds series, games and goals into the table", () => {
    const seats = ["a", "b", "c", "d"];
    const rng = createRng(5);
    const pairs = roundRobinPairs(seats, 1).flat();
    let t = initFieldTournament(pairs.map((id, i) => team(id, 80 - i)), "swiss", rng, { stage: "none", bracket: "round" });
    t = fastForward(t, "normal", rng);
    const table = foldMatchday(emptyTable(seats), t);
    expect(table.every((r) => r.played === 1)).toBe(true);
    expect(table.reduce((n, r) => n + r.wins, 0)).toBe(2);
    for (const r of table) expect(r.wins === 1 ? r.gameWins : r.gameLosses).toBe(3);
    expect(table.reduce((n, r) => n + r.goalsFor - r.goalsAgainst, 0)).toBe(0);
    expect(tableComplete(table)).toBe(false);
  });
});

describe("Opens, seats, promotion, the Finale", () => {
  const base = (): ClubSeasonState =>
    initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "EU", takenRef: null, lastRegionRank: null }, previous: null });

  it("an Open's 32: free orgs strongest first (2027 Kick-Off: the real champion first), the user, local sides filling a short region", () => {
    const club = base();
    const orgs = orgsByRegion()["NA"]!;
    const entrants = openEntrantsFor(club, "kopen", "NA", { orgs, strength, userIn: true, seasonIndex: 6 });
    expect(entrants).toHaveLength(32);
    expect(entrants[0]).toBe("m80");
    expect(entrants).toContain("user");
    for (const p of CAREER_CLUB.partners2027.NA) expect(entrants).not.toContain(p);
    const short = openEntrantsFor(club, "lopen", "APAC", { orgs: orgs.slice(0, 10), strength, userIn: false, seasonIndex: 6 });
    expect(short).toHaveLength(32);
    expect(short.filter((r) => r.startsWith("local:")).length).toBeGreaterThan(0);
    const groups = snakeGroups(entrants);
    expect(groups.map((g) => g.length)).toEqual([16, 16]);
    expect([groups[0][0], groups[1][0], groups[1][1], groups[0][1]]).toEqual(entrants.slice(0, 4));
  });

  it("league seats: partners, the Kick-Off champion, the promoted side, then the Open; the Challenger League next", () => {
    const club = base();
    club.kickoffChampions = { NA: "m80" };
    club.promoted = { NA: "na-org-05" };
    const order = ["na-org-00", "na-org-05", "na-org-01", ...Array.from({ length: 29 }, (_, i) => `na-org-${String(i + 6).padStart(2, "0")}`)];
    const { league, challenger } = leagueSeatsFor(club, "NA", order, strength);
    expect(league).toHaveLength(12);
    expect(league.slice(5, 7)).toEqual(["m80", "na-org-05"]);
    expect(league.slice(7)).toEqual(["na-org-00", "na-org-01", "na-org-06", "na-org-07", "na-org-08"]);
    expect(challenger).toHaveLength(12);
    expect(challenger[0]).toBe("na-org-09");
  });

  it("the Finale: each region's league top N, one more for London's winning region; 16 in all", () => {
    const club = base();
    for (const r of REGIONS) {
      const seats = Array.from({ length: CAREER_CLUB.leagueSize[r] }, (_, i) => `${r}-${i}`);
      club.league[r] = seats;
      club.tables[`league:${r}`] = emptyTable(seats);
    }
    club.londonWinnerRegion = "OCE";
    const refs = finaleRefsFor(club);
    expect(refs).toHaveLength(16);
    expect(refs.filter((r) => r.startsWith("OCE-"))).toEqual(["OCE-0", "OCE-1"]);
    expect(refs.filter((r) => r.startsWith("EU-"))).toHaveLength(4);
    club.finaleRefs = refs;
    expect(clubFieldRefsFor(clubEventDef(6, { kind: "finale" }), club)).toEqual(refs);
  });
});

describe("partners and invites (R271, R272)", () => {
  it("2027: the real 20; a takeover's org is the user's seat; a missing org gives its seat to the strongest free one", () => {
    const orgs = orgsByRegion();
    orgs.OCE = orgs.OCE!.filter((r) => r !== "wildcard");
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgs, strength, user: { region: "EU", takenRef: "team-heretics", lastRegionRank: null }, previous: null });
    expect(Object.values(club.partners).flat()).toHaveLength(20);
    expect(club.partners.EU).toContain("user");
    expect(club.partners.EU).not.toContain("team-heretics");
    expect(club.partners.OCE).toEqual(["pwr", "oce-org-00"]);
    expect(club.replaced).toMatchObject({ "team-heretics": "user", wildcard: "oce-org-00" });
  });

  it("R271: a founded club inside its region's quota replaces the weakest real invitee; outside it, nothing changes", () => {
    const inQuota = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "SAM", takenRef: null, lastRegionRank: 2 }, previous: null });
    expect(inQuota.partners.SAM).toContain("user");
    expect(inQuota.partners.SAM).toHaveLength(2);
    const out = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "SAM", takenRef: null, lastRegionRank: 3 }, previous: null });
    expect(out.partners.SAM).not.toContain("user");
  });

  it("R272: the four Kick-Off champions replace the four lowest on Club Points; the Challenger champion is promoted", () => {
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "EU", takenRef: null, lastRegionRank: null }, previous: null });
    const all = Object.values(club.partners).flat();
    const prev = summarizeClubSeason(club);
    prev.clubPoints = Object.fromEntries(all.map((r, i) => [r, 100 - i]));
    prev.kickoffChampions = { NA: "na-org-03", EU: "eu-org-04", SAM: "sam-org-01", MENA: "mena-org-02" };
    prev.challengerChampions = { OCE: "oce-org-07" };
    const next = initClubSeason({ seasonIndex: 7, orgsByRegion: orgsByRegion(), strength, user: { region: "EU", takenRef: null, lastRegionRank: null }, previous: prev });
    const partners = Object.values(next.partners).flat();
    expect(partners).toHaveLength(20);
    for (const gone of all.slice(-4)) expect(partners).not.toContain(gone);
    for (const ko of Object.values(prev.kickoffChampions)) expect(partners).toContain(ko);
    expect(next.promoted).toEqual({ OCE: "oce-org-07" });
  });

  it("v2.3.0: a missing partner's substitute is never a Kick-Off champion (no org holds two seats)", () => {
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "NA", takenRef: null, lastRegionRank: null }, previous: null });
    const all = Object.values(club.partners).flat();
    const prev = summarizeClubSeason(club);
    prev.clubPoints = Object.fromEntries(all.map((r, i) => [r, 100 - i]));
    // EU's champion is the strongest EU org outside the partners: the substitute bestFree would pick.
    const orgs = orgsByRegion();
    const champ = orgs.EU!.filter((r) => !all.includes(r)).sort((a, b) => strength(b) - strength(a) || a.localeCompare(b))[0];
    prev.kickoffChampions = { EU: champ };
    const missing = club.partners.EU!.find((r) => r !== "user")!;
    orgs.EU = orgs.EU!.filter((r) => r !== missing);
    const next = initClubSeason({ seasonIndex: 7, orgsByRegion: orgs, strength, user: { region: "NA", takenRef: null, lastRegionRank: null }, previous: prev });
    const partners = Object.values(next.partners).flat();
    expect(new Set(partners).size).toBe(partners.length);
    expect(partners.filter((r) => r === champ)).toHaveLength(1);
    expect(partners).not.toContain(missing);
    expect(partners).toHaveLength(20);
  });

  it("v2.3.0: a job change swaps the refs: the club left behind keeps its seat, the new org's record is the user's", () => {
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "EU", takenRef: "team-heretics", lastRegionRank: null }, previous: null });
    const prev = summarizeClubSeason(club);
    const taken = prev.partners.NA![0];
    prev.clubPoints = { user: 50, [taken]: 70 };
    prev.kickoffChampions = { EU: "user", NA: taken };
    prev.leagueRank = { user: 2, [taken]: 1 };
    const swapped = swapClubRefs(prev, "team-heretics", taken);
    expect(swapped.partners.EU).toContain("team-heretics");
    expect(swapped.partners.EU).not.toContain("user");
    expect(swapped.partners.NA).toContain("user");
    expect(swapped.partners.NA).not.toContain(taken);
    expect(swapped.clubPoints).toEqual({ "team-heretics": 50, user: 70 });
    expect(swapped.kickoffChampions).toEqual({ EU: "team-heretics", NA: "user" });
    expect(swapped.leagueRank).toEqual({ "team-heretics": 2, user: 1 });
    // Nothing left behind (an empty squad): the old seat is gone, and next season seats someone else.
    const gone = swapClubRefs(prev, null, null);
    expect(Object.values(gone.partners).flat()).not.toContain("user");
    expect(gone.kickoffChampions).toEqual({ NA: taken });
    const next = initClubSeason({ seasonIndex: 7, orgsByRegion: orgsByRegion(), strength, user: { region: "NA", takenRef: null, lastRegionRank: null }, previous: swapped });
    expect(next.partners.NA).toContain("user");
    expect(next.partners.EU).not.toContain("user");
  });
});

describe("Club Points and prize money", () => {
  it("points add London, the league rank and the Finale; prizes follow the placement order", () => {
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "EU", takenRef: null, lastRegionRank: null }, previous: null });
    club.londonPlacements = { "team-vitality": "champion" };
    club.finalePlacements = { "team-vitality": "runner_up" };
    const seats = [...club.partners.EU!, ...Array.from({ length: 5 }, (_, i) => `eu-org-${i}`)];
    const table = emptyTable(seats);
    table.find((r) => r.ref === "team-vitality")!.wins = 9;
    club.tables["league:EU"] = table;
    expect(clubPointsOf(club)["team-vitality"]).toBe(80 + 25 + 96);
    const p = (pl: Parameters<typeof clubEventPrize>[1]) => clubEventPrize({ kind: "london" }, pl, 6, "normal");
    expect(p("champion")).toBeGreaterThan(p("runner_up"));
    expect(p("runner_up")).toBeGreaterThan(p("top12"));
    expect(clubEventPrize({ kind: "league", region: "EU", round: 1 }, "top8", 6, "normal")).toBe(0);
    expect(clubLeaderboardPrize(1, 6, "normal")).toBeGreaterThan(clubLeaderboardPrize(24, 6, "normal"));
    expect(clubLeaderboardPrize(25, 6, "normal")).toBe(0);
  });
});
