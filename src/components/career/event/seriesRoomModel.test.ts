/**
 * rc4 F2 (R377–R379): the series room's moments. The room walks a series the
 * way SeriesRoom.tsx does (the save's games plus the viewer's whistles seen),
 * and a reload at any moment reopens it on the same moment or on the game that
 * was on screen; no path ever shows an earlier moment.
 */
import { describe, expect, it } from "vitest";
import { initialWatched, roomMomentOf, seriesCursorKey, whistlesSeen, type RoomMoment } from "./seriesRoomModel";

const RANK: Record<RoomMoment, number> = { plan: 0, live: 1, break: 1, end: 2 };

/** One series of `games` games watched through: the moments in order, with the game on screen. */
function walk(games: number, skipAt: number | null = null): { moment: RoomMoment; game: number; cursor: number; played: number }[] {
  const out: { moment: RoomMoment; game: number; cursor: number; played: number }[] = [];
  let played = 0;
  let watched = initialWatched(null, 0);
  const push = () => {
    const moment = roomMomentOf(played, played === games, watched);
    out.push({ moment, game: watched, cursor: whistlesSeen(watched, false, played), played });
    return moment;
  };
  push(); // the plan
  if (skipAt === 0) {
    played = games;
    watched = Number.MAX_SAFE_INTEGER;
    push();
    return out;
  }
  played = 1; // Play the series
  for (let guard = 0; guard < 20; guard++) {
    const m = push();
    if (m === "end") break;
    if (m === "live") {
      if (skipAt !== null && played >= skipAt) {
        played = games; // Skip series: the coach plays it out, the room jumps to the end
        watched = Number.MAX_SAFE_INTEGER;
      } else watched += 1; // the whistle
    } else if (m === "break") played += 1; // the next game, no stop
  }
  return out;
}

describe("rc4 F2: the series room's moments (R377)", () => {
  it("plan, then each game live, then the end; the moments only move forward", () => {
    for (const games of [1, 3, 4, 7]) {
      const path = walk(games);
      expect(path[0].moment).toBe("plan");
      expect(path[path.length - 1].moment).toBe("end");
      expect(path.filter((p) => p.moment === "live").map((p) => p.game)).toEqual(Array.from({ length: games }, (_, i) => i));
      for (let i = 1; i < path.length; i++) {
        expect(RANK[path[i].moment]).toBeGreaterThanOrEqual(RANK[path[i - 1].moment]);
        expect(path[i].game).toBeGreaterThanOrEqual(path[i - 1].game);
      }
    }
  });

  it("skip from any moment lands on that series' end, never on a game", () => {
    for (const games of [3, 4, 5]) {
      for (let k = 0; k < games; k++) {
        const path = walk(games, k);
        const last = path[path.length - 1];
        expect(last.moment).toBe("end");
        // Only the games before the skip were shown live.
        expect(path.filter((p) => p.moment === "live").length).toBeLessThanOrEqual(k);
      }
    }
  });

  it("a reload at any moment reopens on that moment, or on the game that was on screen from its kickoff", () => {
    for (const games of [3, 5]) {
      for (const p of walk(games)) {
        const reopened = initialWatched(p.cursor, p.played);
        const moment = roomMomentOf(p.played, p.played === games, reopened);
        expect(moment).toBe(p.moment);
        if (moment === "live") expect(reopened).toBe(p.game);
      }
    }
  });

  it("the coach's read lingering on a finished game counts that whistle (a reload goes on to the next game)", () => {
    expect(whistlesSeen(1, true, 2)).toBe(2);
    expect(roomMomentOf(2, false, initialWatched(2, 2))).toBe("break");
    expect(whistlesSeen(2, true, 2)).toBe(2);
  });

  it("a new tab counts every game played as seen; a cursor never runs past the games played", () => {
    expect(initialWatched(null, 0)).toBe(0);
    expect(initialWatched(null, 3)).toBe(3);
    expect(initialWatched(undefined, 2)).toBe(2);
    expect(initialWatched(Number.MAX_SAFE_INTEGER, 4)).toBe(4);
    expect(initialWatched(9, 2)).toBe(2);
    expect(initialWatched(-1, 2)).toBe(0);
    expect(roomMomentOf(4, true, initialWatched(Number.MAX_SAFE_INTEGER, 4))).toBe("end");
    expect(roomMomentOf(3, false, initialWatched(null, 3))).toBe("break");
  });

  it("the cursor key carries the event: one round key in two events is two series", () => {
    expect(seriesCursorKey(7, "6:club:cup:EU:r1", "po:0")).not.toBe(seriesCursorKey(7, "6:club:cup:EU:r2", "po:0"));
    expect(seriesCursorKey(7, "6:club:cup:EU:r1", "po:0")).not.toBe(seriesCursorKey(8, "6:club:cup:EU:r1", "po:0"));
  });
});
