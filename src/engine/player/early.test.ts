import { describe, expect, it } from "vitest";
import { PC_DUEL, PC_RANKED, PC_TRIAL } from "@/config/playerCareer";
import { botSeason } from "./bot";
import { createSave } from "./create";
import { FRIEND_TEAM, answerTrials, callTrial, waitingTeam } from "./early";
import { mailOf } from "./mail";
import { cupsOpen, fieldOf } from "./events";
import { canPlayFriend, endSession, openChapter, openSession, playBlock, sessionGame, simSession, stopAt, takeStage } from "./flow";
import { heal } from "./heal";
import { formTrio } from "./offers";
import { peakPos, rankIndexOf } from "./ranked";
import { bigGame } from "./session";
import type { PlayerSave } from "./types";

const fresh = (seed = 7): PlayerSave => createSave({ seed, now: 0, name: "Tester", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#1f52e0", diff: "normal", mentor: null });
const ready = (seed = 7): PlayerSave => {
  const s = fresh(seed);
  openChapter(s);
  return s;
};

describe("the first chapter (PC84 to PC87)", () => {
  it("opens with one 2v2 beside a better friend, and costs nothing", () => {
    for (const seed of [1, 7, 42, 900]) {
      const s = ready(seed);
      expect(s.friend).toBeDefined();
      expect(canPlayFriend(s)).toBe(true);
      const [step, energy, mmr] = [s.clock.step, s.me.energy, s.me.q["2v2"].mmr];
      expect(openSession(s, "friend", {})).toBe(true);
      expect(s.session!.total).toBe(1);
      sessionGame(s);
      expect(s.session!.games[0].sides[0].players.map((p) => p.n)).toEqual([s.me.name, s.friend!.name]);
      endSession(s);
      expect(s.phase).toBe("week");
      expect(s.done).toMatchObject({ kind: "friend", won: true });
      expect([s.clock.step, s.me.energy, s.me.q["2v2"].mmr]).toEqual([step, energy, mmr]);
      expect(canPlayFriend(s)).toBe(false);
    }
  });

  it("stops the night at the game that gives a rank he never had, once", () => {
    let seen = 0;
    for (let seed = 1; seed < 12; seed++) {
      const s = ready(seed);
      openSession(s, "ranked", { q: "3v3" });
      while (s.session!.games.length < s.session!.total) {
        const big = bigGame(s);
        if (big) {
          seen++;
          expect(big.rank).toBeGreaterThan(rankIndexOf(big.q, s.me.q[big.q].mmr));
          takeStage(s, true);
          expect(s.session!.stage).toBe(s.session!.games.length + 1);
          expect(bigGame(s)).toBeNull();
          sessionGame(s);
          takeStage(s, false);
          expect(s.session!.stage).toBeUndefined();
        } else sessionGame(s);
      }
      endSession(s);
      expect(s.phase).toBe("week");
    }
    expect(seen).toBeGreaterThan(0);
  });

  it("holds a 1v1 cup every other week for a player with no team, with nobody in it twice", () => {
    const s = ready();
    const weeks = Array.from({ length: 12 }, (_, w) => {
      s.clock.w = w;
      const open = cupsOpen(s).includes("duel");
      if (open) {
        const names = fieldOf(s, "duel").map((t) => t.n);
        expect(names).toContain(s.me.name);
        expect(new Set(names).size).toBe(names.length);
      }
      return open;
    });
    for (let w = PC_DUEL.every; w < weeks.length; w++) expect(weeks[w] && weeks[w - 1]).toBe(false);
    expect(weeks.filter(Boolean).length).toBeGreaterThanOrEqual(4);
  });

  it("opens the first 1v1 cup in the week a career starts", () => {
    const s = ready();
    expect(s.clock.w).toBe(PC_DUEL.first);
    expect(cupsOpen(s)).toEqual(["duel"]);
    expect(cupsOpen(s, s.clock.w + 1)).toEqual([]);
  });

  it("lets a team try him out, and keeps the seat for the day he is Champion", () => {
    let liked = 0;
    for (let seed = 1; seed <= 24; seed++) {
      const s = ready(seed);
      s.clock.w = PC_TRIAL.weeks[0];
      callTrial(s);
      expect(s.invite).toBeTruthy();
      const team = s.invite!.team;
      if (!s.story.pending) expect(stopAt(s)).toBe("story");
      s.story.pending = null;
      expect(openSession(s, "trial", {})).toBe(true);
      simSession(s);
      expect(s.invite).toBeNull();
      expect(s.team).toBeNull();
      expect(s.done).toMatchObject({ kind: "trial", team });
      // They say nothing yet: the answer comes by email the week after (PC99).
      const mails = () => mailOf(s).filter((m) => m.k === "trialYes" || m.k === "trialNo");
      expect(s.done!.won).toBeUndefined();
      expect(waitingTeam(s)).toBeNull();
      answerTrials(s);
      expect(mails()).toHaveLength(0);
      s.clock.w += PC_TRIAL.answer;
      answerTrials(s);
      answerTrials(s);
      expect(mails()).toHaveLength(1);
      expect(mails()[0].k).toBe(s.trials![0].liked ? "trialYes" : "trialNo");
      if (!s.trials![0].liked) continue;
      liked++;
      expect(waitingTeam(s)!.team).toBe(team);
    }
    expect(liked).toBeGreaterThan(0);
    expect(liked).toBeLessThan(24);
  });

  it("forms the first team only once he is Champion, and his friend turns up on the other side", { timeout: 60_000 }, () => {
    let met = 0;
    for (const seed of [3, 11, 29, 71]) {
      const s = ready(seed);
      botSeason(s, "good", undefined, (x) => {
        if (x.meet) expect(peakPos(x)).toBeGreaterThanOrEqual(PC_RANKED.partner.rank);
        if (x.series?.sides[1].id === FRIEND_TEAM) met++;
      });
      expect(s.team).not.toBeNull();
    }
    expect(met).toBeGreaterThan(0);
  });

  it("goes on with a career from before the friend", () => {
    const old = structuredClone(fresh());
    delete old.friend;
    const s = heal(old) as PlayerSave;
    openChapter(s);
    expect(canPlayFriend(s)).toBe(false);
    for (let i = 0; i < 12; i++) if (s.phase === "week" && !s.meet) playBlock(s, { a: "train" }, 0.8);
    if (s.meet) formTrio(s, 1, s.meet.names[0]);
    expect(s.clock.w).toBeGreaterThan(0);
  });
});
