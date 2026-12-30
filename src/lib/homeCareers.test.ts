import { afterEach, describe, expect, it, vi } from "vitest";
import { rankEmblem } from "@/config/playerCareer";
import { createSave } from "@/engine/player/create";
import { carOn } from "@/engine/player/garage";
import { newQueue, rankView } from "@/engine/player/ranked";
import { readAllCareers, readHomeCareers } from "./homeCareers";
import { PLAYER_KEY } from "./homeCareerKeys";

const save = () => createSave({ seed: 7, now: 1000, name: "Miggy", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#3b82f6", diff: "normal", mentor: null });
const store = (slots: unknown[]) => vi.stubGlobal("window", { localStorage: { getItem: (k: string) => (k === PLAYER_KEY ? JSON.stringify({ state: { slots }, version: 1 }) : null) } });

describe("the Home reads a player's career", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("with the rank of his best queue", () => {
    const s = save();
    s.me.q["2v2"] = newQueue(1650);
    store([null, s, null]);
    expect(readHomeCareers()).toMatchObject([{ kind: "player", slot: 1, name: "Miggy", team: null, org: null, rank: { mmr: 1650, id: rankEmblem(rankView("2v2", 1650)) } }]);
  });

  it("from a save of before the queues", () => {
    const s = save();
    const { q: _q, ...me } = s.me;
    store([{ ...s, me: { ...me, mmr: 1200 } }, null, null]);
    expect(readHomeCareers()).toMatchObject([{ slot: 0, rank: { mmr: 1200 } }]);
  });

  it("and leaves a retired one or a broken one out", () => {
    store([{ ...save(), phase: "retired" }, { junk: "x".repeat(3000) }, null]);
    expect(readHomeCareers()).toEqual([]);
    expect(readAllCareers()).toMatchObject([{ kind: "player", over: true }]); // the list of saves still shows the retired one
  });

  it("with his car, and every save in the list, the last played first", () => {
    const [a, b] = [save(), save()];
    b.idle.anchor = a.idle.anchor + 5;
    store([a, b, null]);
    expect(readHomeCareers()).toMatchObject([{ slot: 1, over: false, car: { car: carOn(a.garage, "blue").car, team: "blue" } }]);
    expect(readAllCareers().map((c) => c.slot)).toEqual([1, 0]);
  });

  it("the one played last leads, not the one looked at last", () => {
    const [played, seen] = [save(), save()];
    played.savedAt = 5000;
    seen.savedAt = 2000;
    seen.idle.anchor = 9000; // opened since: only the clock of the time away moved
    store([seen, played, null]);
    expect(readAllCareers().map((c) => c.slot)).toEqual([1, 0]);
  });
});
