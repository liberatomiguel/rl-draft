/** Player Career: what he does himself ends the autopilot; looking around does not (PC76). */
import { beforeEach, describe, expect, it } from "vitest";
import { createSave } from "@/engine/player/create";
import { endTalk } from "@/engine/player/early";
import type { PlayerSave } from "@/engine/player/types";
import { activePlayer, playerActions, usePlayerStore } from "./playerStore";

function ready(): PlayerSave {
  const s = createSave({ seed: 42, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
  s.path.fresh = null;
  endTalk(s, 0);
  s.known.act = ["train", "ranked"];
  return s;
}
const now = () => activePlayer(usePlayerStore.getState())!;

describe("the autopilot", () => {
  beforeEach(() => usePlayerStore.setState({ slots: [ready(), null, null], activeSlot: 0, alone: null, aloneTold: null }));

  const left = () => {
    playerActions.leaveAlone("hand", "2v2");
    expect(usePlayerStore.getState().alone).toBe("hand");
    expect(now().idle.live?.now).toBeTruthy();
  };

  it.each([
    ["ranked", () => playerActions.sit("ranked", { q: "2v2" })],
    ["a block of the day", () => playerActions.play({ a: "rest" }, null)],
    ["his routine", () => playerActions.routine()],
    ["weeks skipped", () => playerActions.skip(1)],
  ])("stops for %s, without a report in the way", (_, does) => {
    left();
    does();
    expect(usePlayerStore.getState()).toMatchObject({ alone: null, aloneTold: null });
    expect(now().idle.live?.now ?? null).toBeNull();
  });

  it("does not start over the chat that opens the career (PC91)", () => {
    const s = ready();
    s.friend!.talk = "hello";
    usePlayerStore.setState({ slots: [s, null, null] });
    playerActions.leaveAlone("quiet");
    expect(usePlayerStore.getState().alone).toBeNull();
    playerActions.endTalk(1);
    left();
  });

  it("goes on while he only looks around or changes the queue", () => {
    left();
    playerActions.setView({});
    playerActions.aloneAt("3v3");
    playerActions.seeGarage();
    expect(usePlayerStore.getState().alone).toBe("hand");
  });
});
