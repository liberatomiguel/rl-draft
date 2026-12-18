/**
 * v2.3.5 friends league: boards of the same level per seat (`DuelRules.matched`, `LEAGUE.matchedBoards`).
 *
 * The default run checks the rule. `LEAGUE_BOARDS_SIM=1` measures it: rooms of twelve greedy drafters (the
 * best card on each board, a reroll while the best is under a bar), on the shared boards, on matched boards
 * at a few windows, and on a whole-pool window (each seat on its own seed, the level ignored). It prints the
 * spread of team overalls in a room and how many players the teams share.
 */

import { describe, expect, it } from "vitest";
import { LEAGUE } from "@/config/balance";
import { createRng } from "@/lib/rng";
import { duelBoardLineup, duelPick, duelReroll, duelTeamFromRoster, startDuelDraft } from "../duelDraft";
import { buildDuelTeam } from "../duelMatch";
import { makeDuelRules, type DuelRules, type DuelTeamCards } from "../duelRules";
import { displayTeamOverall } from "../rating";
import { bestPick, valueOf } from "./leagueBot";
import { encodeInvite, parseInvite } from "./leagueCode";
import { makeLeagueSetup } from "./leagueRules";

const matchedRules = (seed: number): DuelRules => ({ ...makeLeagueSetup({}, seed, "room001").rules });

describe("league boards of the same level", () => {
  it("a new league drafts matched boards; an L3 invite keeps the shared boards", () => {
    const setup = makeLeagueSetup({}, 7, "room001");
    expect(setup.rules.matched).toBe(true);
    const code = encodeInvite(setup);
    expect(code.startsWith("L4.")).toBe(true);
    const back = parseInvite(code);
    expect(back.ok && back.value.rules.matched).toBe(true);
    const shared = encodeInvite({ ...setup, rules: { ...setup.rules, matched: undefined } });
    expect(shared.startsWith("L3.")).toBe(true);
    const old = parseInvite(shared);
    expect(old.ok && old.value.rules.matched).toBeFalsy();
  });

  it("two seats meet different lineups on the same board, each a function of the rules and the seat", () => {
    let differ = 0;
    for (let seed = 1; seed <= 20; seed++) {
      const rules = matchedRules(seed);
      const a = duelBoardLineup({ ...rules, order: "seat-a" }, 0, 0);
      const b = duelBoardLineup({ ...rules, order: "seat-b" }, 0, 0);
      expect(duelBoardLineup({ ...rules, order: "seat-a" }, 0, 0)).toBe(a);
      if (a !== b) differ++;
    }
    expect(differ).toBeGreaterThan(14);
  });

  it("a duel (no order) and an unmatched league keep the seed's own lineups", () => {
    const rules = makeDuelRules({}, 11);
    expect(duelBoardLineup({ ...rules, matched: true }, 2, 1)).toBe(duelBoardLineup(rules, 2, 1));
    const shared = { ...rules, order: "seat-a" };
    const sharedB = { ...rules, order: "seat-b" };
    // Same streams, met in another order: the set of first boards is the same for both seats.
    const firsts = (r: DuelRules) => Array.from({ length: 6 }, (_, s) => duelBoardLineup(r, s, 0)).sort();
    expect(firsts(shared)).toEqual(firsts(sharedB));
  });
});

// ---------------------------------------------------------------------------------------------------------------
// The measurement (LEAGUE_BOARDS_SIM=1)
// ---------------------------------------------------------------------------------------------------------------

/** A greedy friend: the best card on each board, a reroll while that card is under `bar` and rerolls remain. */
function greedyTeam(rules: DuelRules, bar: number): DuelTeamCards {
  let d = startDuelDraft(rules);
  for (let guard = 0; !d.draft.complete && guard < 40; guard++) {
    const p = bestPick(d.draft);
    if (!p) break;
    if (valueOf(p.card) < bar && d.draft.rerollsLeft > 0 && p.card.kind === "player") {
      d = duelReroll(d);
      continue;
    }
    d = duelPick(d, p.card, p.slot);
  }
  return duelTeamFromRoster(d.draft.roster, rules.mode);
}

interface Arm {
  label: string;
  matched: boolean;
  window: number;
}

const ARMS: Arm[] = [
  { label: "shared (today)", matched: false, window: 0.1 },
  { label: "matched 5%", matched: true, window: 0.05 },
  { label: "matched 10%", matched: true, window: 0.1 },
  { label: "matched 20%", matched: true, window: 0.2 },
  { label: "own seed, any level", matched: true, window: 1 },
];

const sd = (xs: number[]) => {
  const m = xs.reduce((a, b) => a + b, 0) / xs.length;
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length);
};
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe.runIf(process.env.LEAGUE_BOARDS_SIM === "1")("league boards measurement", () => {
  it("prints spread and overlap per arm", () => {
    const rooms = Number(process.env.LEAGUE_BOARDS_ROOMS ?? 16);
    const bar = Number(process.env.LEAGUE_BOARDS_BAR ?? 86);
    const cfg = LEAGUE.matchedBoards as { window: number };
    const keep = cfg.window;
    const lines: string[] = [];
    for (const region of [null, "EU", "NA", "SAM"] as const) {
      for (const arm of ARMS) {
        cfg.window = arm.window;
        const spreads: number[] = [];
        const sds: number[] = [];
        const means: number[] = [];
        const sharePairs: number[] = [];
        const distinct: number[] = [];
        const rng = createRng(4242);
        for (let r = 0; r < rooms; r++) {
          const base = makeDuelRules({ region, rerolls: LEAGUE.defaultRerolls, mode: "classic" }, Math.floor(rng.next() * 0xffffffff));
          const teams = Array.from({ length: 12 }, (_, s) => greedyTeam({ ...base, order: `seat-${s}`, matched: arm.matched }, bar));
          const ovr = teams.map((t, s) => displayTeamOverall(buildDuelTeam(t, "classic", `s${s}`).rating));
          spreads.push(Math.max(...ovr) - Math.min(...ovr));
          sds.push(sd(ovr));
          means.push(mean(ovr));
          const sets = teams.map((t) => new Set(t.players.map((p) => p.id)));
          let pairs = 0;
          let sharing = 0;
          for (let i = 0; i < 12; i++)
            for (let j = i + 1; j < 12; j++) {
              pairs++;
              if ([...sets[i]].some((id) => sets[j].has(id))) sharing++;
            }
          sharePairs.push(sharing / pairs);
          distinct.push(new Set(teams.flatMap((t) => t.players.map((p) => p.id))).size / 36);
        }
        lines.push(
          `${(region ?? "world").padEnd(5)} ${arm.label.padEnd(20)} mean ovr ${mean(means).toFixed(1)}  spread ${mean(spreads).toFixed(1)}  sd ${mean(sds).toFixed(2)}  pairs sharing a player ${(mean(sharePairs) * 100).toFixed(0)}%  distinct players ${(mean(distinct) * 100).toFixed(0)}%`,
        );
      }
      lines.push("");
    }
    cfg.window = keep;
    console.log(`rooms ${rooms} x 12 seats, reroll bar ${bar}\n${lines.join("\n")}`);
    expect(lines.length).toBeGreaterThan(0);
  }, 900_000);
});
