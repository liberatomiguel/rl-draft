import { describe, expect, it } from "vitest";
import { PC_SEASONS } from "@/config/playerCareer";
import { careerLineups, coachById, coaches } from "@/data";
import { clubCoach } from "./coaches";
import { buildScene } from "./scene";
import type { PlayerSave, SceneOrg } from "./types";

const world = (seed: number, s: number) => ({ seed, clock: { s }, scene: buildScene(seed), me: { name: "Nobody Else" } }) as unknown as PlayerSave;
const people = new Set(coaches.map((c) => c.personId));

describe("the coaches of the clubs (PC144)", () => {
  it("a club has the coach the dataset has beside it that season", () => {
    for (let s = 0; s < PC_SEASONS.length; s++) {
      const w = world(7, s);
      w.scene.players = {};
      const seen = new Set<string>();
      for (const l of careerLineups.filter((x) => x.seasonId === PC_SEASONS[s].id && !x.national)) {
        // The roster the world takes: the first of the club.
        if (seen.has(l.orgId)) continue;
        seen.add(l.orgId);
        if (!l.coachId) continue;
        const org = { ref: l.orgId, r: l.region, real: 1 } as SceneOrg;
        expect(clubCoach(w, org)?.id, l.id).toBe(coachById.get(l.coachId!)!.personId);
      }
    }
  });
  it("every club has a real one, who does not play in the world, the same each time it is asked", () => {
    for (const s of [0, 4, 6, 12]) {
      const w = world(11, s);
      const names = new Set(Object.values(w.scene.players).map((p) => p.n.toLowerCase()));
      for (const org of Object.values(w.scene.orgs)) {
        const c = clubCoach(w, org)!;
        expect(people.has(c.id), org.n).toBe(true);
        expect(names.has(c.n.toLowerCase()), c.n).toBe(false);
        expect(clubCoach(w, org)).toEqual(c);
      }
    }
  });
});
