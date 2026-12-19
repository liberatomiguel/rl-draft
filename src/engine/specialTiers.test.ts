/**
 * v2.4 special tiers (DESIGN-DECISIONS #379, #380): Hall of Fame / HoF
 * Contender player cards and Legacy Org cards.
 *
 * - They show up in free classic drafts and never in a daily or challenge.
 * - A drafted Legacy Org gives SPECIALS.legacyOrg.buffValue instead of +3.
 */
import { describe, expect, it } from "vitest";
import { BUFF_LEVEL_VALUE, SPECIALS } from "@/config/balance";
import { lineups, orgById, orgSpecialsByOrgId, specialCards } from "@/data";
import { createRng } from "@/lib/rng";
import { resolveSpecial } from "./cards";
import { createDraft, drawNextOffer, rollSpecial } from "./draft";
import type { DraftState, RunMode } from "./types";
import { buildUserTeam } from "./teams";

const NEW_TIERS = ["hall_of_fame", "hof_contender", "legacy"];

function offeredSpecials(mode: RunMode, seeds: number): Map<string, number> {
  const seen = new Map<string, number>();
  for (let seed = 1; seed <= seeds; seed++) {
    const rng = createRng(seed * 7919);
    let draft: DraftState = createDraft("normal", { mode, specialChanceMult: 4 });
    for (let i = 0; i < 6; i++) {
      draft = drawNextOffer(draft, rng);
      for (const card of draft.offer?.cards ?? []) {
        if (!card.specialId) continue;
        const sp = specialCards.find((s) => s.id === card.specialId)!;
        seen.set(sp.rarity, (seen.get(sp.rarity) ?? 0) + 1);
      }
    }
  }
  return seen;
}

describe("v2.4 special tiers", () => {
  it("every Legacy Org card belongs to a +3 org and resolves as that org", () => {
    const legacy = specialCards.filter((sp) => sp.rarity === "legacy");
    expect(legacy.length).toBeGreaterThan(0);
    for (const sp of legacy) {
      expect(sp.kind, sp.id).toBe("org");
      expect(orgById.get(sp.baseCardId)?.buffLevel, sp.id).toBe("+++");
      const card = resolveSpecial(sp);
      expect(card.kind).toBe("org");
      expect(card.special?.id).toBe(sp.id);
    }
  });

  it("free classic drafts offer the new tiers; seeded modes never do", () => {
    const classic = offeredSpecials("classic", 400);
    expect(classic.get("legacy") ?? 0, "legacy in classic").toBeGreaterThan(0);
    expect((classic.get("hall_of_fame") ?? 0) + (classic.get("hof_contender") ?? 0), "HoF in classic").toBeGreaterThan(0);
    const daily = offeredSpecials("daily", 200);
    for (const r of NEW_TIERS) expect(daily.get(r) ?? 0, `${r} in daily`).toBe(0);
  });

  it("a drafted Legacy Org lifts the org buff to its value", () => {
    const [orgId, [legacy]] = [...orgSpecialsByOrgId.entries()][0];
    const org = orgById.get(orgId)!;
    // A full roster from the first classic offer stream is overkill here: any
    // three players, a vacant coach and sub, and the org with / without its card.
    const rng = createRng(42);
    let draft = createDraft("normal", { mode: "classic" });
    const picks: string[] = [];
    while (picks.length < 3) {
      draft = drawNextOffer(draft, rng);
      for (const c of draft.offer!.cards) if (c.kind === "player" && picks.length < 3 && !picks.includes(c.refId)) picks.push(c.refId);
    }
    const base = {
      player1: { kind: "player" as const, refId: picks[0], fromLineupId: "" },
      player2: { kind: "player" as const, refId: picks[1], fromLineupId: "" },
      player3: { kind: "player" as const, refId: picks[2], fromLineupId: "" },
      coach: { kind: "coach" as const, refId: "vacant-coach", fromLineupId: "" },
      sub: { kind: "sub" as const, refId: "vacant-sub", fromLineupId: "" },
    };
    const plain = buildUserTeam({ ...base, org: { kind: "org", refId: orgId, fromLineupId: "" } } as never, "normal");
    const withCard = buildUserTeam(
      { ...base, org: { kind: "org", refId: orgId, fromLineupId: "", specialId: legacy.id } } as never,
      "normal",
    );
    expect(org.buffLevel).toBe("+++");
    expect(withCard.rating.total).toBeGreaterThan(plain.rating.total);
    expect(withCard.stats[org.buffType] - plain.stats[org.buffType]).toBeCloseTo(
      Math.min(99 - plain.stats[org.buffType], SPECIALS.legacyOrg.buffValue - BUFF_LEVEL_VALUE["+++"]),
      5,
    );
    expect(withCard.specialIds).toContain(legacy.id);
  });
});

describe("v2.3.1 free-only cards and subs (seeded drafts keep their offers)", () => {
  const freeOnly = specialCards.filter((sp) => sp.freeOnly);

  it("a freeOnly special never rolls outside a free draft", () => {
    expect(freeOnly.length).toBeGreaterThan(0);
    for (let seed = 1; seed <= 400; seed++) {
      const rng = createRng(seed);
      expect(rollSpecial(freeOnly, 50, rng, undefined, undefined, false)).toBeUndefined();
    }
  });

  it("a freeOnly special can roll on a free draft", () => {
    let hit = false;
    for (let seed = 1; seed <= 400 && !hit; seed++) {
      hit = rollSpecial(freeOnly, 50, createRng(seed), undefined, undefined, true) !== undefined;
    }
    expect(hit).toBe(true);
  });

  it("a lineup's freeSubId is never offered on a daily", () => {
    const freeSubs = new Set(lineups.flatMap((l) => (l.freeSubId ? [l.freeSubId] : [])));
    expect(freeSubs.size).toBeGreaterThan(0);
    for (let seed = 1; seed <= 60; seed++) {
      const rng = createRng(seed * 104729);
      let draft: DraftState = createDraft("normal", { mode: "daily" });
      for (let i = 0; i < 12; i++) {
        draft = drawNextOffer(draft, rng);
        for (const card of draft.offer?.cards ?? []) expect(freeSubs.has(card.refId)).toBe(false);
      }
    }
  });
});

describe("v2.3.2 a drafted Legacy Org card unlocks into the collection", () => {
  it("compileResults lists the org slot's special", async () => {
    const { applyFreeReroll, applyPick, openPlayerSlot } = await import("./draft");
    const { compileResults } = await import("./results");
    const { fastForward, initTournament } = await import("./tournament");
    const legacy = specialCards.find((sp) => sp.kind === "org")!;
    const rng = createRng(4242);
    let draft: DraftState = drawNextOffer(createDraft("normal"), rng);
    for (let guard = 0; !draft.complete && guard < 200; guard++) {
      const card = draft.offer!.cards.find((c) => c.availability === "available");
      if (!card) {
        draft = applyFreeReroll(draft, rng);
        continue;
      }
      const slot = card.kind === "player" ? openPlayerSlot(draft.roster) : card.kind;
      draft = applyPick(draft, card, slot!, rng);
    }
    draft = { ...draft, roster: { ...draft.roster, org: { slot: "org", kind: "org", refId: legacy.playerId, specialId: legacy.id, fromLineupId: draft.roster.org!.fromLineupId } } };
    const user = buildUserTeam(draft.roster, "normal");
    expect(user.specialIds).toContain(legacy.id);
    const tournament = fastForward(initTournament(user, "normal", rng), "normal", rng);
    const run = { runId: "legacy-unlock", mode: "classic", seed: 4242, rngState: rng.state, difficulty: "normal", showOverall: true, phase: "tournament", startedAt: new Date().toISOString(), draft, tournament: null, challenge: null, results: null } as const;
    const results = compileResults(run as never, tournament, { unlockedSpecialIds: [], achievementIds: [] }, rng);
    expect(results.unlockedSpecialIds).toContain(legacy.id);
  });
});

describe("v2.3.2 a national team's org card (FIFAe)", () => {
  it("shows as its national org special, gives the Legacy boost, never unlocks", async () => {
    const { lineups: all, nationalOrgSpecialByOrgId } = await import("@/data");
    const { orgBuffValueOf } = await import("./cards");
    const { unownedOfferSpecials } = await import("./collection");
    const nat = all.find((l) => l.national)!;
    const sp = nationalOrgSpecialByOrgId.get(nat.orgId)!;
    expect(sp.kind).toBe("org");
    expect(specialCards.some((s) => s.id === sp.id)).toBe(false); // no album slot
    expect(orgBuffValueOf(nat.orgId, sp.id)).toBe(SPECIALS.legacyOrg.buffValue);
    let checked = 0;
    for (let seed = 1; seed <= 3000 && checked < 3; seed++) {
      const draft = drawNextOffer(createDraft("normal", { nationalTeams: { complete: [] } }), createRng(seed));
      const lineup = all.find((l) => l.id === draft.offer!.lineupId)!;
      if (!lineup.national) continue;
      const org = draft.offer!.cards.find((c) => c.kind === "org")!;
      expect(org.specialId).toBe(nationalOrgSpecialByOrgId.get(lineup.orgId)!.id);
      expect(unownedOfferSpecials(draft.offer, {})).not.toContain(org.specialId);
      checked++;
    }
    expect(checked).toBeGreaterThan(0);
  });
});

describe("v2.3.8 Hall of Fame draws are independent per card of an offer", () => {
  it("one Hall of Fame hit does not pull the other owners' cards with it", () => {
    const owners = [...new Set(specialCards.filter((sp) => sp.rarity === "hall_of_fame" || sp.rarity === "hof_contender").map((sp) => sp.playerId))].slice(0, 2);
    const poolOf = (id: string) => specialCards.filter((sp) => sp.playerId === id && (sp.rarity === "hall_of_fame" || sp.rarity === "hof_contender"));
    let first = 0;
    let both = 0;
    for (let seed = 1; seed <= 20000; seed++) {
      // Same, unadvanced draft state for both cards: exactly the offer's case
      // after a hit (rollSpecial returns before the draft's stream moves).
      const a = rollSpecial(poolOf(owners[0]), 20, createRng(seed), undefined, undefined, true);
      if (!a) continue;
      first++;
      if (rollSpecial(poolOf(owners[1]), 20, createRng(seed), undefined, undefined, true)) both++;
    }
    expect(first).toBeGreaterThan(50);
    // Independent draws: the second card hits about as often as alone (~6-10 % at
    // this mult), never every time the first one does.
    expect(both / first).toBeLessThan(0.3);
  });
});
