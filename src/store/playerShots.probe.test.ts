/**
 * The saves behind the Player Career landing's captures (opt-in: PLAYER_SHOTS=<folder>).
 * The engine's own bot plays one career, and a copy is kept at each moment the
 * landing shows. scripts/capture-player-shots.mjs reads them.
 *
 *   PLAYER_SHOTS=/tmp/shots npx vitest run src/store/playerShots.probe.test.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { botSeason } from "@/engine/player/bot";
import { createSave } from "@/engine/player/create";
import { canRetire, retireNow } from "@/engine/player/flow";
import type { PlayerSave } from "@/engine/player/types";

const OUT = process.env.PLAYER_SHOTS;

describe.skipIf(!OUT)("player landing saves", () => {
  it("plays one career and keeps its moments", () => {
    const s = createSave({
      seed: 20261229,
      now: Date.now(),
      name: "Nova",
      country: "US",
      region: "NA",
      archetype: "mechanical",
      origin: "grinder",
      color: "#3b82f6",
      diff: "normal",
      mentor: null,
    });
    const kept: Record<string, PlayerSave> = { start: structuredClone(s) };
    const keep = (name: string, save: PlayerSave) => {
      kept[name] ??= structuredClone(save);
    };
    const each = (now: PlayerSave) => {
      if (now.team?.kind !== "org" && now.offers.some((o) => o.kind === "org")) keep("offer", now);
      if (now.path.ch === 3 && now.phase === "week" && now.clock.w > 8) keep("rising", now);
      if (now.path.ch === 5 && now.phase === "week" && now.clock.w > 14 && !now.report && !now.offers.length && !now.story.pending) keep("pro", now);
      if (now.phase === "event" && now.team?.kind === "org" && now.path.ch >= 5) keep("match", now);
    };
    for (let i = 0; i < 12 && s.phase !== "retired"; i++) botSeason(s, "good", (now) => {
      // Retirement is a choice of the season's review, from 24 on.
      if (!canRetire(now)) return;
      const last = structuredClone(now);
      retireNow(last);
      keep("retired", last);
    }, each);
    keep("late", s);
    mkdirSync(OUT!, { recursive: true });
    for (const [name, save] of Object.entries(kept))
      writeFileSync(join(OUT!, `${name}.json`), JSON.stringify({ state: { slots: [save, null, null], activeSlot: 0 }, version: 1 }));
    for (const [n, v] of Object.entries(kept)) console.log(n, v.phase, "ch", v.path.ch, "season", v.clock.s, "team", v.team?.name);
    expect(Object.keys(kept)).toEqual(expect.arrayContaining(["start", "offer", "pro", "match", "retired"]));
  }, 120_000);
});
