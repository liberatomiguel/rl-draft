import { describe, expect, it } from "vitest";
import { noteClip } from "./clip";
import { draftOf, post, postsNow } from "./social";
import { createSave } from "./create";
import type { GameLine, MatchEvent } from "./types";

const make = () => createSave({ seed: 3, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
const line = (ev: MatchEvent[]): GameLine => ({ score: [0, 0], ot: false, rating: 1, box: [[], []], prio: "natural", stance: "balanced", ev });

describe("the goal he posts (PC149)", () => {
  it("is his own best one, with the score it made", () => {
    const s = make();
    noteClip(s, [
      { line: line([{ t: 20, k: "goal", s: 0, p: 0 }, { t: 90, k: "goal", s: 0, p: 1, m: "flipreset" }]), at: { q: "2v2" } },
      { line: line([{ t: 40, k: "goal", s: 1, p: 0 }, { t: 60, k: "goal", s: 0, p: 1 }, { t: 280, k: "goal", s: 0, p: 0, m: "aerial" }, { t: 290, k: "goal", s: 1, p: 0 }]), at: { q: "3v3" } },
    ]);
    expect(s.clip).toEqual({ t: 280, score: [2, 1], m: "aerial", q: "3v3" });
  });

  it("stays when he does not score", () => {
    const s = make();
    s.clip = { t: 10, score: [1, 0] };
    noteClip(s, [{ line: line([{ t: 5, k: "goal", s: 1, p: 0 }]), at: {} }]);
    expect(s.clip).toEqual({ t: 10, score: [1, 0] });
  });

  it("goes out as he saw it in the box, and stays as it was", () => {
    const s = make();
    s.clip = { t: 10, score: [1, 0], q: "1v1" };
    expect(draftOf(s, "clip").clip).toEqual(s.clip);
    const k = postsNow(s)[0];
    const seen = draftOf(s, k);
    post(s, k);
    expect(s.social!.posts[0]).toMatchObject(seen);
  });
});
