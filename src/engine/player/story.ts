/**
 * Player Career: life between the games. Every scene is a choice with its
 * effects on the table; a risk shows its odds. The words are in the copy files
 * under the same ids. One waits at a time and nothing expires. Pure.
 */

import { PC_STORY as P, PC_TIME } from "@/config/playerCareer";
import type { Attrs, PlayerSave, StatKey, StoryFx } from "./types";
import { ageAt } from "./calendar";
import { overallOf } from "./growth";
import { addFans, addMood, pay } from "./life";
import { clampN, rngOf, round2 } from "./rand";
import { topMmr, topPeak } from "./ranked";
import { matesOf } from "./team";

/** An effect before it meets the save: money also in weeks of wage, fans also as a share. */
interface Raw extends StoryFx {
  moneyW?: number;
  fansPct?: number;
}
export interface StoryChoice {
  fx: Raw;
  risk?: { p: number; win: Raw; lose: Raw };
}
export interface StoryDef {
  id: string;
  when: (s: PlayerSave) => boolean;
  weight?: number;
  once?: true;
  choices: readonly StoryChoice[];
}

const up = (k: StatKey, v: number): Partial<Attrs> => ({ [k]: v });
const age = (s: PlayerSave) => ageAt(s.clock.s);
const team = (s: PlayerSave) => s.team !== null;
const pro = (s: PlayerSave) => s.team?.kind === "org";

export const STORIES: readonly StoryDef[] = [
  { id: "schoolTest", when: (s) => age(s) <= 17, choices: [{ fx: { energy: -8, attr: up("experience", 0.3) } }, { fx: { mmr: 18, form: -1 } }] },
  { id: "curfew", when: (s) => age(s) <= 15, choices: [{ fx: { energy: 16, mmr: -10, mood: 2 } }, { fx: {}, risk: { p: 0.55, win: { form: 2, energy: 4 }, lose: { energy: -6, form: -1 } } }] },
  { id: "firstFan", when: (s) => s.me.fans >= 60, once: true, weight: 3, choices: [{ fx: { fans: 30 } }, { fx: { form: 1.5 } }] },
  { id: "clip", when: (s) => topPeak(s) >= 1230, choices: [{ fx: { energy: -7, fans: 25, fansPct: 0.07 } }, { fx: { attr: up("mechanics", 0.3) } }] },
  { id: "argument", when: (s) => team(s) && s.team!.chem < 65, weight: 1.6, choices: [{ fx: { energy: -6, chem: 11 } }, { fx: { chem: 6, form: -1 } }, { fx: { chem: -5, form: 1.5 } }] },
  { id: "mateBirthday", when: team, choices: [{ fx: { money: -25, moneyW: -0.03, chem: 8, energy: 5 } }, { fx: { chem: 2, mmr: 12 } }] },
  { id: "rivalPost", when: (s) => s.me.fans >= 150, choices: [{ fx: { form: 1.6 } }, { fx: { fans: 40, fansPct: 0.05, trust: -4 } }, { fx: { energy: 5 } }] },
  { id: "controllerDrift", when: (s) => s.gear.controller < 3, choices: [{ fx: { money: -35, mech: 1 } }, { fx: { form: -1.4, money: 0 } }] },
  { id: "lanParty", when: (s) => age(s) <= 17, choices: [{ fx: { energy: -8, chem: 6, fans: 18, attr: up("clutch", 0.25) } }, { fx: { energy: 10 } }] },
  { id: "coachIdea", when: pro, choices: [{ fx: { trust: 6, attr: up("consistency", 0.3) } }, { fx: { trust: -5, attr: up("mechanics", 0.32) } }] },
  { id: "slump", when: (s) => s.me.form <= -3.5, weight: 4, choices: [{ fx: { energy: 20, form: 2, mmr: -12, mood: 6 } }, { fx: { energy: -14 }, risk: { p: 0.5, win: { form: 5 }, lose: { form: -1.5 } } }, { fx: { form: 2.5, attr: up("experience", 0.2), energy: -4 } }] },
  { id: "hotStreak", when: (s) => s.me.form >= 4.5, weight: 2, choices: [{ fx: { form: 1.5 } }, { fx: { fans: 40, fansPct: 0.06, energy: -6 } }] },
  { id: "smallSponsor", when: (s) => s.me.fans >= 700, choices: [{ fx: { money: 90, moneyW: 0.3, energy: -7 } }, { fx: { mech: 1 } }, { fx: { form: 1, trust: 2 } }] },
  { id: "lateNights", when: (s) => s.me.energy < 40, weight: 2.4, choices: [{ fx: { energy: 22, mmr: -8, mood: 4 } }, { fx: { energy: 9, form: -1.5 } }] },
  { id: "newMeta", when: () => true, choices: [{ fx: { mech: 1, energy: -8 } }, { fx: { attr: up("experience", 0.3), energy: -4 } }, { fx: { attr: up("consistency", 0.2) } }] },
  { id: "interview", when: (s) => s.me.fans >= 1500, choices: [{ fx: { trust: 3, chem: 3 } }, { fx: {}, risk: { p: 0.5, win: { fansPct: 0.09, form: 1.5 }, lose: { form: -2, trust: -4 } } }] },
  { id: "charity", when: (s) => s.me.fans >= 5000, choices: [{ fx: { energy: -10, fansPct: 0.06, form: 1.5 } }, { fx: { money: -150, moneyW: -0.3, form: 2 } }] },
  { id: "familyDinner", when: (s) => s.me.money >= 200 && age(s) >= 14, choices: [{ fx: { money: -60, moneyW: -0.1, energy: 14, mood: 8 } }, { fx: { energy: 4 } }] },
  { id: "fakeAgent", when: (s) => s.me.fans >= 300 && age(s) <= 18, once: true, choices: [{ fx: { attr: up("experience", 0.3) } }, { fx: {}, risk: { p: 0.25, win: { money: 400 }, lose: { money: -120, form: -1.5 } } }] },
  { id: "proDuo", when: (s) => topMmr(s) >= 1650, choices: [{ fx: { energy: -14, mmr: 24, attr: up("offense", 0.28) } }, { fx: { energy: -4, attr: up("experience", 0.14) } }] },
  { id: "bootcamp", when: team, choices: [{ fx: { money: -80, moneyW: -0.2, energy: -10, chem: 14 } }, { fx: { chem: 5, energy: -4 } }] },
  { id: "wrist", when: (s) => age(s) >= 17, choices: [{ fx: { money: -90, moneyW: -0.15, energy: 12 } }, { fx: {}, risk: { p: 0.45, win: { form: 1 }, lose: { energy: -20, form: -2 } } }] },
  { id: "fanLetter", when: (s) => s.me.fans >= 2500, choices: [{ fx: { form: 1.5, fansPct: 0.02 } }, { fx: { money: -40, fansPct: 0.045 } }] },
  { id: "comments", when: (s) => s.me.form < -0.5 && s.me.fans >= 700, weight: 2, choices: [{ fx: { energy: 9, mood: 5 } }, { fx: { mood: -6, attr: up("clutch", 0.4) } }] },
  { id: "mateRumour", when: pro, choices: [{ fx: { chem: 8, energy: -4 } }, { fx: { form: 1, chem: -3 } }] },
  { id: "showmatch", when: (s) => overallOf(s.me.attrs) >= 78, choices: [{ fx: { energy: -9, fansPct: 0.05, money: 200, moneyW: 0.2 } }, { fx: { energy: 8 } }] },
  { id: "documentary", when: (s) => s.me.fans >= 20000, choices: [{ fx: { fansPct: 0.08, chem: -5 } }, { fx: { trust: 4, chem: 4 } }] },
  { id: "veteran", when: (s) => pro(s) && age(s) <= 19, weight: 1.4, choices: [{ fx: { attr: up("clutch", 0.36) } }, { fx: { attr: up("experience", 0.36) } }, { fx: { attr: up("defense", 0.3) } }] },
  { id: "kidAsks", when: (s) => age(s) >= 21, choices: [{ fx: { energy: -5, attr: up("experience", 0.2), fansPct: 0.02 } }, { fx: { energy: 6 } }] },
  { id: "whyPlay", when: (s) => age(s) >= 24, once: true, weight: 3, choices: [{ fx: { attr: up("clutch", 0.6) } }, { fx: { form: 4, energy: 15 } }, { fx: { fansPct: 0.08 } }] },
  { id: "schoolOrPro", when: (s) => age(s) >= 16 && age(s) <= 17 && pro(s), once: true, weight: 4, choices: [{ fx: { energy: -10, attr: up("experience", 0.5) } }, { fx: { energy: 15, trust: 6 } }] },
  { id: "rivalMessage", when: (s) => s.rival.w + s.rival.l >= 2, choices: [{ fx: { attr: { mechanics: 0.18, clutch: 0.14 }, energy: -8 } }, { fx: { form: 1.5 } }] },
];

export const storyOf = (id: string): StoryDef | undefined => STORIES.find((x) => x.id === id);

const weekNo = (s: PlayerSave) => s.clock.s * PC_TIME.weeks + s.clock.w;

/** Once a week: something may happen. Nothing new comes while one waits. */
export function rollStory(s: PlayerSave): void {
  if (s.story.cd > 0) {
    s.story.cd -= 1;
    return;
  }
  if (s.story.pending) return;
  const rng = rngOf(s.seed, `story:${s.clock.s}:${s.clock.w}`);
  if (!rng.chance(P.chance)) return;
  const now = weekNo(s);
  const list = STORIES.filter((d) => d.when(s) && (s.story.seen[d.id] === undefined || (!d.once && now - s.story.seen[d.id] >= P.again)));
  if (!list.length) return;
  const d = rng.weightedPick(list, (x) => x.weight ?? 1);
  const mates = matesOf(s);
  s.story.pending = { id: d.id, p: { mate: mates.length ? rng.pick(mates).n : "", team: s.team?.name ?? "", rival: s.rival.name } };
  s.story.seen[d.id] = now;
}

/** The effect as this save would feel it. */
export function settleFx(s: PlayerSave, raw: Raw): StoryFx {
  const { moneyW, fansPct, ...fx } = raw;
  const out: StoryFx = { ...fx };
  const money = Math.round((fx.money ?? 0) + (moneyW ?? 0) * (s.team?.wage ?? 0));
  if (money) out.money = money < 0 ? -Math.min(-money, Math.max(0, s.me.money)) : money;
  else delete out.money;
  const fans = Math.round((fx.fans ?? 0) + (fansPct ?? 0) * s.me.fans);
  if (fans) out.fans = fans;
  return out;
}

export function applyFx(s: PlayerSave, fx: StoryFx): void {
  if (fx.energy) s.me.energy = round2(clampN(s.me.energy + fx.energy, 0, 100));
  if (fx.mood) addMood(s, fx.mood);
  if (fx.form) s.me.form = round2(clampN(s.me.form + fx.form, -10, 10));
  if (fx.chem && s.team) s.team.chem = clampN(s.team.chem + fx.chem, 0, 100);
  if (fx.trust && s.team) s.team.trust = clampN(s.team.trust + fx.trust, 0, 100);
  if (fx.fans) addFans(s, fx.fans);
  if (fx.money) pay(s, "story", fx.money);
  if (fx.mmr) {
    const q = s.me.q["3v3"];
    q.mmr = Math.max(600, q.mmr + fx.mmr);
    q.peak = Math.max(q.peak, q.mmr);
  }
  if (fx.mech) s.idle.boost += fx.mech;
  for (const [k, v] of Object.entries(fx.attr ?? {})) {
    const key = k as StatKey;
    // The same point is worth less the higher he already is.
    s.me.attrs[key] = round2(clampN(s.me.attrs[key] + (v ?? 0) * clampN((99 - s.me.attrs[key]) / 25, 0.12, 1), 30, 99));
  }
}

export function answerStory(s: PlayerSave, choice: number): void {
  const now = s.story.pending;
  const c = now ? storyOf(now.id)?.choices[choice] : undefined;
  if (!now || !c) return;
  let fx = settleFx(s, c.fx);
  let won: boolean | undefined;
  if (c.risk) {
    won = rngOf(s.seed, `risk:${now.id}:${s.story.seen[now.id]}`).chance(c.risk.p);
    fx = settleFx(s, won ? c.risk.win : c.risk.lose);
  }
  applyFx(s, fx);
  s.story.last = { id: now.id, choice, fx, ...(won === undefined ? {} : { won }) };
  s.story.pending = null;
  s.story.cd = P.gap;
}
