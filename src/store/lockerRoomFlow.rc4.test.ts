/**
 * rc4 integration (R425): the club season's Cup and league titles reach the
 * locker room's title lift and success memory like any other regional title.
 */
import { describe, expect, it } from "vitest";
import { clubCupRoundsOf } from "@/engine/career/calendar";
import { clubTableKey } from "@/engine/career/clubEra";
import type { CareerSave, ClubTableRow } from "@/engine/career/types";
import { clubTitleWonAt } from "./lockerRoomFlow";

const row = (ref: string, seed: number, played: number, wins: number): ClubTableRow => ({
  ref,
  seed,
  played,
  wins,
  losses: played - wins,
  gameWins: wins * 4,
  gameLosses: (played - wins) * 4,
  goalsFor: 0,
  goalsAgainst: 0,
});

/** An 8-team table; `played` rounds each, the user on `userWins`, the best AI side on `bestAi`. */
function table(played: number, userWins: number, bestAi: number): ClubTableRow[] {
  return [row("user", 4, played, userWins), row("ai-1", 1, played, bestAi), ...[2, 3, 5, 6, 7, 8].map((s) => row(`ai-${s}`, s, played, 1))];
}

function saveWith(club: Record<string, unknown>): CareerSave {
  return { competition: { club: { tables: {}, ...club } } } as unknown as CareerSave;
}

describe("club titles in the locker room (R425)", () => {
  const final = clubCupRoundsOf("EU");

  it("the Cup final the user won is a title; an earlier round or a final lost is not", () => {
    const won = saveWith({ pyramid: true, cup: { EU: { entrants: [], rounds: [], winners: [], champion: "user" } } });
    const lost = saveWith({ pyramid: true, cup: { EU: { entrants: [], rounds: [], winners: [], champion: "ai-1" } } });
    const cup = (round: number) => ({ region: "EU" as const, club: { kind: "cup" as const, region: "EU" as const, round } });
    expect(clubTitleWonAt(won, cup(final))).toBe(true);
    expect(clubTitleWonAt(won, cup(final - 1))).toBe(false);
    expect(clubTitleWonAt(lost, cup(final))).toBe(false);
  });

  it("the league's last round is a title when the finished table has the user first", () => {
    const key = clubTableKey("league", "EU");
    const round = { region: "EU" as const, club: { kind: "league" as const, region: "EU" as const, round: 7 } };
    expect(clubTitleWonAt(saveWith({ tables: { [key]: table(7, 6, 5) } }), round)).toBe(true);
    // Not finished yet (a round to play), or finished second.
    expect(clubTitleWonAt(saveWith({ tables: { [key]: table(6, 6, 5) } }), round)).toBe(false);
    expect(clubTitleWonAt(saveWith({ tables: { [key]: table(7, 5, 6) } }), round)).toBe(false);
  });

  it("other club events and classic events are left to their own placement", () => {
    const key = clubTableKey("league", "EU");
    const s = saveWith({ pyramid: true, tables: { [key]: table(7, 6, 5) }, cup: { EU: { entrants: [], rounds: [], winners: [], champion: "user" } } });
    expect(clubTitleWonAt(s, { region: "EU", club: { kind: "chal", region: "EU", round: 7 } })).toBe(false);
    expect(clubTitleWonAt(s, { region: "EU", club: { kind: "series", region: "EU", stop: 1 } })).toBe(false);
    expect(clubTitleWonAt(s, { region: "EU" })).toBe(false);
    expect(clubTitleWonAt(s, null)).toBe(false);
    expect(clubTitleWonAt({ competition: {} } as unknown as CareerSave, { region: "EU", club: { kind: "cup", region: "EU", round: final } })).toBe(false);
  });
});
