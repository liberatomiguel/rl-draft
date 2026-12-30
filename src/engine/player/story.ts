/**
 * Player Career: life between the games. Every scene is a choice with its
 * effects on the table; a risk shows its odds. The words are in the copy files
 * under the same ids. One waits at a time and nothing expires. Pure.
 */

import { GEAR, PC_FRIEND, PC_STORY as P, PC_TIME } from "@/config/playerCareer";
import type { Rng } from "@/lib/rng";
import type { Attrs, PlayerSave, StatKey, StoryFx, StoryGame } from "./types";
import { ageAt, weekInfo, worldsOff } from "./calendar";
import { isIn } from "./events";
import { overallOf } from "./growth";
import { addFans, addMood, pay } from "./life";
import { clampN, rngOf, round2 } from "./rand";
import { peakPos, topPos } from "./ranked";
import { orgStrength } from "./scene";
import { friendJoins } from "./early";
import { newSession, playOut } from "./session";
import { matesOf, rivalOn } from "./team";

/** An effect before it meets the save: money also in weeks of wage, fans also as a share. */
interface Raw extends StoryFx {
  moneyW?: number;
  fansPct?: number;
}
export interface StoryChoice {
  fx: Raw;
  risk?: { p: number; win: Raw; lose: Raw };
  /** It is a game (PC134): he watches it and picks the plan. `fx` whatever happens, then `win` or `lose`. */
  game?: StoryGame;
  win?: Raw;
  lose?: Raw;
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

const home = (s: PlayerSave) => age(s) <= 17 && !(s.team && s.team.wage > 0);
const early = (s: PlayerSave) => s.path.ch === 1;
/** The first of the weeks around his birthday, worked out from the seed: one a year. */
const birthday = (s: PlayerSave) => s.clock.w >= 6 + (s.seed % 24);

/** The league is on this week, at its biggest, with him in it or watching. */
const major = (s: PlayerSave) => weekInfo(s.clock.w, s.clock.s).official === "major";
const abroad = (s: PlayerSave) => major(s) && isIn(s, "major");
/** The first season is played from home: no LAN, no trips, classes on a screen. */
const lockdown = (s: PlayerSave) => worldsOff(s.clock.s);

/**
 * What happens to somebody trying to be a pro (PC82): the house, the ladder, the
 * scene, the club. Each scene has a reason in the save: tired, he is told to
 * sleep; a club short of a player calls who is at the top of the ladder; nobody
 * asks a stranger for an interview. MMR is never one of the effects: it is won
 * in the queue.
 */
export const STORIES: readonly StoryDef[] = [
  // At home, while his parents pay for everything.
  { id: "birthday", when: (s) => home(s) && birthday(s), weight: 6, choices: [{ fx: { gear: "controller" } }, { fx: { money: 90 } }] },
  { id: "onlineClass", when: (s) => lockdown(s) && age(s) <= 17, once: true, weight: 5, choices: [{ fx: { mood: 4, attr: up("experience", 0.3) } }, { fx: {}, risk: { p: 0.55, win: { mech: 1, form: 1 }, lose: { mood: -10, energy: -6 } } }] },
  { id: "oldParts", when: (s) => home(s) && s.me.money < 200, weight: 1.4, choices: [{ fx: { money: 60 } }, { fx: { form: 1.2, mood: 5 } }] },
  { id: "sellCoaching", when: (s) => home(s) && s.me.money < 300 && s.me.energy >= 45 && peakPos(s) >= 4, weight: 1.4, choices: [{ fx: { money: 45, energy: -10 } }, { fx: { mech: 1 } }] },
  { id: "schoolTest", when: (s) => age(s) <= 17, choices: [{ fx: { energy: -8, attr: up("experience", 0.3) } }, { fx: {}, risk: { p: 0.45, win: { form: 1.5, mood: 4 }, lose: { mood: -10, energy: -8 } } }] },
  { id: "curfew", when: (s) => age(s) <= 15 && s.me.energy < 65, weight: 2, choices: [{ fx: { energy: 18, mood: -2 } }, { fx: {}, risk: { p: 0.5, win: { mood: 8, form: 1 }, lose: { mood: -10, energy: 8 } } }] },
  { id: "netDown", when: (s) => home(s) && s.me.money >= 20, choices: [{ fx: { money: -20, form: 1.2 } }, { fx: { energy: -10, mech: 1 } }] },
  { id: "lanParty", when: (s) => age(s) <= 17 && !lockdown(s), choices: [{ fx: { energy: -10, mood: 5, attr: up("clutch", 0.25) }, game: { q: "3v3", vs: "older", bo: 1 }, win: { mood: 7, form: 1, money: 30 }, lose: { mood: 1 } }, { fx: { energy: 10 } }] },
  { id: "controllerDrift", when: (s) => s.gear.controller < 3 && s.me.money >= 35, choices: [{ fx: { money: -35, mech: 1 } }, { fx: { form: -1.4 } }] },
  { id: "fakeAgent", when: (s) => s.me.fans >= 300 && age(s) <= 18, once: true, choices: [{ fx: { attr: up("experience", 0.3) } }, { fx: {}, risk: { p: 0.25, win: { money: 400 }, lose: { money: -120, form: -1.5 } } }] },
  { id: "schoolOrPro", when: (s) => age(s) >= 16 && age(s) <= 17 && pro(s), once: true, weight: 4, choices: [{ fx: { energy: -10, attr: up("experience", 0.5) } }, { fx: { energy: 15, trust: 6 } }] },
  // The first months (PC84): nobody knows him, and everything is new.
  { id: "friendTip", when: (s) => early(s) && s.friend !== undefined && !s.friend.team, once: true, weight: 4, choices: [{ fx: { energy: -6, mech: 1 } }, { fx: { energy: -4, attr: up("experience", 0.35) } }] },
  { id: "friendTeam", when: () => false, once: true, choices: [{ fx: { mood: 6, form: 1 } }, { fx: { energy: -8, mech: 1, form: 1 } }] },
  { id: "pcFreeze", when: (s) => early(s) && s.me.money >= 15, once: true, weight: 2, choices: [{ fx: { money: -25, form: 1 } }, { fx: { energy: -6 }, risk: { p: 0.6, win: { form: 1.5, mood: 5 }, lose: { form: -1.2, mood: -6 } } }] },
  { id: "firstClip", when: (s) => early(s) && s.known.act.includes("ranked"), once: true, weight: 3, choices: [{ fx: { fans: 12, energy: -4 } }, { fx: { attr: up("mechanics", 0.35), energy: -4 } }] },
  { id: "gradesDeal", when: (s) => early(s) && home(s), once: true, weight: 2.4, choices: [{ fx: { gear: "net", energy: -16 } }, { fx: { energy: 8, mood: -4 } }] },
  { id: "sharePc", when: (s) => early(s) && home(s), once: true, weight: 2, choices: [{ fx: { energy: 12, mood: 2 } }, { fx: { money: -10, mech: 1 } }] },
  { id: "badMate", when: (s) => early(s) && s.known.act.includes("ranked"), once: true, weight: 2, choices: [{ fx: { attr: up("consistency", 0.3) } }, { fx: {}, risk: { p: 0.4, win: { mood: 8, form: 1 }, lose: { mood: -8, form: -1 } } }] },
  { id: "cupStaff", when: (s) => early(s) && s.bests.duel !== undefined, once: true, weight: 2.4, choices: [{ fx: { fans: 8, attr: up("experience", 0.25), energy: -8 } }, { fx: { energy: 6 } }] },
  { id: "friendAgain", when: (s) => (s.friend ? s.friend.w + s.friend.l : 0) >= 1, once: true, weight: 5, choices: [{ fx: { energy: -8, attr: { offense: 0.2, defense: 0.2 } }, game: { q: "1v1", vs: "friend", bo: 3 }, win: { mood: 8, form: 1 }, lose: { mood: 2 } }, { fx: { mood: 6, form: 1 } }] },
  // The ladder, and how he is playing.
  { id: "slump", when: (s) => s.me.form <= -3.5, weight: 4, choices: [{ fx: { energy: 20, form: 2, mood: 6 } }, { fx: { energy: -14 }, risk: { p: 0.5, win: { form: 5 }, lose: { form: -1.5 } } }, { fx: { form: 2.5, attr: up("experience", 0.2), energy: -4 } }] },
  { id: "hotStreak", when: (s) => s.me.form >= 4.5, weight: 2, choices: [{ fx: { form: 1.5 } }, { fx: { fans: 5, fansPct: 0.06, energy: -6 } }] },
  { id: "lateNights", when: (s) => s.me.energy < 40, weight: 2.4, choices: [{ fx: { energy: 22, mood: 4 } }, { fx: { energy: 9, form: -1.5 } }] },
  { id: "newMeta", when: (s) => peakPos(s) >= 7, weight: 0.6, choices: [{ fx: { mech: 1, energy: -8 } }, { fx: { attr: up("experience", 0.3), energy: -4 } }, { fx: { attr: up("consistency", 0.2) } }] },
  { id: "smurf", when: (s) => peakPos(s) >= 7 && !pro(s), choices: [{ fx: { fans: 12, fansPct: 0.04, energy: -5 } }, { fx: { form: 1.2 } }] },
  { id: "botLobby", when: (s) => s.clock.s >= 2 && topPos(s) >= 9, once: true, weight: 1.6, choices: [{ fx: { fans: 10, fansPct: 0.03, energy: -4 } }, { fx: { energy: -4 }, game: { q: "1v1", vs: "bot", bo: 1 }, win: { form: 2.5, attr: up("defense", 0.25), fansPct: 0.03 }, lose: { form: -1 } }] },
  { id: "wrist", when: (s) => age(s) >= 17 && s.me.energy < 60, choices: [{ fx: { money: -90, moneyW: -0.15, energy: 12 } }, { fx: {}, risk: { p: 0.45, win: { form: 1 }, lose: { energy: -20, form: -2 } } }] },
  { id: "proDuo", when: (s) => topPos(s) >= 11.5, choices: [{ fx: { energy: -14, attr: { offense: 0.2, experience: 0.24 } }, game: { q: "2v2", vs: "same", with: "pro", bo: 3 }, win: { form: 1, fansPct: 0.02 }, lose: {} }, { fx: { energy: -4, attr: up("experience", 0.14) } }] },
  { id: "scrimSub", when: (s) => topPos(s) >= 11 && !pro(s), weight: 1.6, choices: [{ fx: { energy: -12, attr: { experience: 0.35, consistency: 0.15 } }, game: { q: "3v3", vs: "club", with: "club", bo: 1 }, win: { form: 1.5 }, lose: {} }, { fx: { energy: 6, form: 1 } }] },
  { id: "watchMajor", when: (s) => major(s) && !abroad(s), weight: 3, choices: [{ fx: { energy: -4, attr: up("experience", 0.3) } }, { fx: { mech: 1 } }] },
  // People who watch him.
  { id: "firstFan", when: (s) => s.me.fans >= 60, once: true, weight: 3, choices: [{ fx: { fans: 6, energy: -3 }, game: { q: "1v1", vs: "fan", bo: 1 }, win: { fans: 4, form: 0.5 }, lose: { mood: 3 } }, { fx: { form: 1.5 } }] },
  { id: "clip", when: (s) => peakPos(s) >= 10, choices: [{ fx: { energy: -7, fans: 15, fansPct: 0.07 } }, { fx: { attr: up("mechanics", 0.3) } }] },
  { id: "comments", when: (s) => s.me.form < -0.5 && s.me.fans >= 700, weight: 2, choices: [{ fx: { energy: 9, mood: 5 } }, { fx: { mood: -6, attr: up("clutch", 0.4) } }] },
  { id: "fanLetter", when: (s) => s.me.fans >= 2500, choices: [{ fx: { form: 1.5, fansPct: 0.02 } }, { fx: { money: -40, fansPct: 0.045 } }] },
  { id: "smallSponsor", when: (s) => s.me.fans >= 700, weight: 0.6, choices: [{ fx: { money: 90, moneyW: 0.3, energy: -7 } }, { fx: { mech: 1 } }, { fx: { form: 1, trust: 2 } }] },
  { id: "interview", when: (s) => s.me.fans >= 1500 && team(s), choices: [{ fx: { trust: 3, chem: 3 } }, { fx: {}, risk: { p: 0.5, win: { fansPct: 0.09, form: 1.5 }, lose: { form: -2, trust: -4 } } }] },
  { id: "charity", when: (s) => s.me.fans >= 5000, choices: [{ fx: { energy: -10, fansPct: 0.06, form: 1.5 } }, { fx: { money: -150, moneyW: -0.3, form: 2 } }] },
  { id: "coStream", when: (s) => s.me.fans >= 5000 && major(s) && !abroad(s), weight: 4, choices: [{ fx: { fansPct: 0.08, energy: -12 } }, { fx: { attr: up("experience", 0.3) } }] },
  { id: "showmatch", when: (s) => overallOf(s.me.attrs) >= 78, choices: [{ fx: { energy: -9, fansPct: 0.03, money: 200, moneyW: 0.2 }, game: { q: "1v1", vs: "pro", bo: 3 }, win: { fansPct: 0.05, form: 1 }, lose: { fansPct: 0.01 } }, { fx: { energy: 8 } }] },
  // The team.
  { id: "argument", when: (s) => team(s) && s.team!.chem < 65, weight: 1.6, choices: [{ fx: { energy: -6, chem: 11 } }, { fx: { chem: 6, form: -1 } }, { fx: { chem: -5, form: 1.5 } }] },
  { id: "mateLate", when: team, choices: [{ fx: { energy: -6, attr: up("experience", 0.2) } }, { fx: {}, risk: { p: 0.6, win: { chem: 9 }, lose: { chem: -7 } } }] },
  { id: "bootcamp", when: (s) => team(s) && !lockdown(s), choices: [{ fx: { money: -80, moneyW: -0.2, energy: -10, chem: 14 } }, { fx: { chem: 5, energy: -4 } }] },
  { id: "mateRumour", when: pro, weight: 0.6, choices: [{ fx: { chem: 8, energy: -4 } }, { fx: { form: 1, chem: -3 } }] },
  { id: "myRumour", when: (s) => pro(s) && s.me.fans >= 1500, choices: [{ fx: { trust: 6 } }, { fx: { trust: -5, fans: 15, fansPct: 0.05 } }] },
  { id: "coachIdea", when: pro, weight: 0.7, choices: [{ fx: { trust: 6, attr: up("consistency", 0.3) } }, { fx: { trust: -5, attr: up("mechanics", 0.32) } }] },
  { id: "scrimLeak", when: pro, choices: [{ fx: { energy: -6, attr: up("consistency", 0.25) } }, { fx: {}, risk: { p: 0.5, win: { form: 2.5 }, lose: { form: -2, trust: -2 } } }] },
  { id: "streamHours", when: (s) => pro(s) && s.me.fans >= 3000, weight: 0.5, choices: [{ fx: { energy: -12, trust: 6, fansPct: 0.04 } }, { fx: { trust: -4, mech: 1 } }] },
  { id: "psychologist", when: pro, weight: 0.5, choices: [{ fx: { energy: -4, mood: 10, attr: up("clutch", 0.3) } }, { fx: { form: 1.2 } }] },
  { id: "jetLag", when: abroad, weight: 5, choices: [{ fx: { energy: -8, form: 2 } }, { fx: { energy: 14, form: -1 } }] },
  { id: "veteran", when: (s) => pro(s) && age(s) <= 19, weight: 1.4, choices: [{ fx: { attr: up("clutch", 0.36) } }, { fx: { attr: up("experience", 0.36) } }, { fx: { attr: up("defense", 0.3) } }] },
  // The rival, once they have played.
  { id: "rivalPost", when: (s) => rivalOn(s) && s.me.fans >= 150 && s.rival.w + s.rival.l >= 1, choices: [{ fx: { form: 1.6 } }, { fx: { fans: 15, fansPct: 0.05, trust: -4 } }, { fx: { energy: 5 } }] },
  { id: "rivalMessage", when: (s) => s.rival.w + s.rival.l >= 2, choices: [{ fx: { attr: { mechanics: 0.18, clutch: 0.14 }, energy: -8 }, game: { q: "1v1", vs: "rival", bo: 3 }, win: { form: 1.5, mood: 6 }, lose: { form: -0.5 } }, { fx: { form: 1.5 } }] },
  // Games that come to him (PC134): he plays them on the stage.
  { id: "friendDuel", when: (s) => s.friend !== undefined && weekNo(s) >= 2, weight: 3, choices: [{ fx: { energy: -4 }, game: { q: "1v1", vs: "friend", bo: 1 }, win: { mood: 8, form: 0.5 }, lose: { mood: 3, money: -8 } }, { fx: { energy: 5 } }] },
  { id: "cousin", when: home, once: true, weight: 2.4, choices: [{ fx: { energy: -3 }, game: { q: "1v1", vs: "cousin", bo: 1 }, win: { mood: 8, form: 0.5 }, lose: { mood: -8 } }, { fx: { mood: 3 } }] },
  { id: "schoolCup", when: (s) => age(s) >= 14 && age(s) <= 17 && s.friend !== undefined && !lockdown(s), once: true, weight: 4, choices: [{ fx: { energy: -7, attr: up("clutch", 0.2) }, game: { q: "2v2", vs: "older", with: "friend", bo: 3 }, win: { mood: 10, fans: 25 }, lose: { mood: -2 } }, { fx: { energy: 8 } }] },
  { id: "rematch", when: (s) => s.known.act.includes("ranked") && peakPos(s) >= 5, weight: 1.6, choices: [{ fx: { energy: -5 }, game: { q: "1v1", vs: "same", bo: 3 }, win: { form: 1.5 }, lose: { attr: up("defense", 0.2) } }, { fx: { form: 0.5 } }] },
  { id: "mateDuel", when: (s) => team(s), weight: 2, choices: [{ fx: { energy: -5, chem: 3 }, game: { q: "1v1", vs: "mate", bo: 1 }, win: { form: 1 }, lose: { chem: 3 } }, { fx: { chem: 2 } }] },
  { id: "kingOfHill", when: (s) => s.me.fans >= 300, weight: 1.6, choices: [{ fx: { energy: -7, fansPct: 0.02 }, game: { q: "1v1", vs: "older", bo: 3 }, win: { fans: 20, fansPct: 0.05, form: 0.5 }, lose: { fans: 6 } }, { fx: { mech: 1, energy: -4 } }] },
  { id: "rivalDuo", when: (s) => rivalOn(s) && s.rival.w + s.rival.l >= 1, once: true, weight: 4, choices: [{ fx: { energy: -6, attr: up("experience", 0.2) }, game: { q: "2v2", vs: "older", with: "rival", bo: 3 }, win: { mood: 6, fansPct: 0.03 }, lose: { mood: -2 } }, { fx: { form: 1 } }] },
  { id: "proDuel", when: (s) => peakPos(s) >= 9, weight: 1.6, choices: [{ fx: { energy: -7, attr: { mechanics: 0.15, defense: 0.15 } }, game: { q: "1v1", vs: "pro", bo: 1 }, win: { form: 2, fansPct: 0.04, mood: 6 }, lose: { mood: 1 } }, { fx: { attr: up("experience", 0.12) } }] },
  // Somebody the scene knows (PC153): what the last chapters have besides practice.
  { id: "exhibition", when: (s) => s.path.ch >= 5 && s.me.fans >= 3000 && !lockdown(s), weight: 2, choices: [{ fx: { energy: -8, fansPct: 0.02 }, game: { q: "2v2", vs: "older", with: "pro", bo: 3 }, win: { fansPct: 0.03, mood: 8 }, lose: { mood: 3 } }, { fx: { fansPct: 0.02, energy: -3 } }] },
  { id: "rivalSofa", when: (s) => s.path.ch >= 5 && rivalOn(s) && s.rival.w + s.rival.l >= 3, weight: 2.4, choices: [{ fx: { energy: -7, fansPct: 0.02 }, game: { q: "1v1", vs: "rival", bo: 3 }, win: { form: 1.5, fansPct: 0.03, mood: 6 }, lose: { mood: -3 } }, { fx: { fansPct: 0.02, energy: -4 } }] },
  { id: "rivalBet", when: (s) => s.path.ch >= 4 && rivalOn(s) && s.rival.w + s.rival.l >= 2, weight: 2.4, choices: [{ fx: { energy: -4 }, game: { q: "1v1", vs: "rival", bo: 1 }, win: { mood: 10, fansPct: 0.03 }, lose: { mood: -5, fansPct: 0.02 } }, { fx: { form: 0.5 } }] },
  { id: "secretScrim", when: (s) => s.path.ch >= 5 && pro(s), weight: 2.4, choices: [{ fx: { energy: -11, chem: 3, attr: up("experience", 0.25) }, game: { q: "3v3", vs: "top", with: "team", bo: 1 }, win: { form: 2, chem: 4 }, lose: { attr: up("defense", 0.2) } }, { fx: { energy: 6 } }] },
  { id: "swapRoles", when: (s) => s.path.ch >= 4 && team(s), weight: 1.8, choices: [{ fx: { energy: -9, chem: 4, mood: 4 }, game: { q: "3v3", vs: "same", with: "team", bo: 1 }, win: { chem: 4 }, lose: { chem: 2 } }, { fx: { chem: 1, form: 0.5 } }] },
  { id: "airport", when: abroad, weight: 5, choices: [{ fx: { energy: -6, mood: 5 }, game: { q: "1v1", vs: "pro", bo: 1 }, win: { form: 1.5, fansPct: 0.02 }, lose: { mood: 2 } }, { fx: { energy: 12 } }] },
  { id: "youBot", when: (s) => s.path.ch >= 6 && s.me.fans >= 5000, once: true, weight: 3, choices: [{ fx: { energy: -7, fansPct: 0.02 }, game: { q: "1v1", vs: "bot", bo: 3 }, win: { form: 2, fansPct: 0.03 }, lose: { attr: up("consistency", 0.35) } }, { fx: { attr: up("experience", 0.2) } }] },
  { id: "firstCup", when: (s) => s.path.ch >= 6 && s.friend !== undefined, once: true, weight: 4, choices: [{ fx: { energy: -8, mood: 8 }, game: { q: "2v2", vs: "older", with: "friend", bo: 3 }, win: { mood: 8, fansPct: 0.02 }, lose: { mood: 2 } }, { fx: { mood: 4, money: -50 } }] },
  { id: "clinic", when: (s) => s.path.ch >= 5 && s.me.fans >= 2000 && !lockdown(s), weight: 1.8, choices: [{ fx: { energy: -6, mood: 6, fansPct: 0.02 }, game: { q: "1v1", vs: "kid", bo: 1 }, win: { mood: 2 }, lose: { mood: 6, fansPct: 0.02 } }, { fx: { mood: 4, attr: up("experience", 0.15) } }] },
  { id: "uglyCar", when: (s) => s.me.fans >= 1200, weight: 1.6, choices: [{ fx: { energy: -6, fansPct: 0.03 }, game: { q: "1v1", vs: "same", bo: 3 }, win: { fansPct: 0.04, mood: 5 }, lose: { mood: 1 } }, { fx: { form: 0.8 } }] },
  { id: "sticker", when: (s) => s.me.fans >= 800, once: true, weight: 2.4, choices: [{ fx: { fansPct: 0.06, mood: 4 } }, { fx: { form: 1 } }] },
  { id: "luckySock", when: (s) => s.path.ch >= 3 && team(s), once: true, weight: 2.4, choices: [{ fx: { chem: 5, mood: 3 } }, { fx: {}, risk: { p: 0.5, win: { chem: 7, form: 1 }, lose: { chem: -4, mood: -3 } } }] },
  { id: "yourMove", when: (s) => s.path.ch >= 5 && s.me.fans >= 4000, once: true, weight: 2.4, choices: [{ fx: {}, risk: { p: 0.6, win: { fansPct: 0.08, form: 1.5 }, lose: { fansPct: 0.02, mood: -5 } } }, { fx: { mood: 6, fansPct: 0.03 } }] },
  { id: "mural", when: (s) => s.path.ch >= 6 && s.titles.length > 0 && !lockdown(s), once: true, weight: 3, choices: [{ fx: { mood: 10, fansPct: 0.05, energy: -4 } }, { fx: { mood: 7, fansPct: 0.03 } }] },
  // Grown up.
  { id: "familyDinner", when: (s) => (s.team?.wage ?? 0) > 0 && s.me.money >= 200, once: true, choices: [{ fx: { money: -60, moneyW: -0.1, energy: 14, mood: 8 } }, { fx: { energy: 4 } }] },
  { id: "tryoutDay", when: (s) => age(s) >= 20 && pro(s), weight: 0.6, choices: [{ fx: { energy: -8, trust: 4, attr: up("experience", 0.25), fansPct: 0.02 } }, { fx: { energy: 6 } }] },
  { id: "howLong", when: (s) => age(s) >= 24, once: true, weight: 3, choices: [{ fx: { attr: up("clutch", 0.6) } }, { fx: { form: 4, energy: 15 } }, { fx: { fansPct: 0.08 } }] },
  // The second half (PC107): somebody who has been here for years.
  { id: "academyKid", when: (s) => age(s) >= 21 && pro(s), choices: [{ fx: { energy: -8, trust: 4, attr: up("experience", 0.3) }, game: { q: "1v1", vs: "kid", bo: 1 }, win: { form: 0.5 }, lose: { mood: 3 } }, { fx: { energy: 6 } }] },
  { id: "documentary", when: (s) => age(s) >= 21 && s.me.fans >= 20000 && s.titles.length > 0, once: true, weight: 1.6, choices: [{ fx: { fansPct: 0.12, energy: -14, form: -1 } }, { fx: { fansPct: 0.05, energy: -4 } }, { fx: { form: 1.5, trust: 3 } }] },
  { id: "ownPlace", when: (s) => age(s) >= 20 && s.me.money >= 20000, once: true, weight: 1.6, choices: [{ fx: { moneyW: -0.5, mood: 8, attr: up("consistency", 0.3) } }, { fx: { energy: 10, mood: 3 } }] },
  { id: "fitness", when: (s) => age(s) >= 22, weight: 0.5, choices: [{ fx: { moneyW: -0.25, energy: 14, attr: up("consistency", 0.25) } }, { fx: { energy: 8 } }, { fx: { mech: 1, energy: -6 } }] },
  { id: "oldCrew", when: (s) => age(s) >= 20 && s.friend !== undefined, choices: [{ fx: { mood: 9, energy: -10 }, game: { q: "2v2", vs: "crew", with: "friend", bo: 3 }, win: { mood: 4 }, lose: { mood: 2 } }, { fx: { mood: 5, energy: 3 } }] },
  { id: "lostSeries", when: (s) => age(s) >= 20 && s.me.form < 0 && team(s), weight: 1.4, choices: [{ fx: { mood: -5, attr: up("clutch", 0.4) } }, { fx: { mood: 6, form: 1.5 } }] },
  { id: "roomLeader", when: (s) => age(s) >= 21 && pro(s), choices: [{ fx: {}, risk: { p: 0.65, win: { chem: 8, trust: 4 }, lose: { chem: -5, mood: -4 } } }, { fx: { chem: 3, energy: 8 } }, { fx: { trust: -2, form: 1 } }] },
  { id: "newMap", when: (s) => age(s) >= 20 && s.me.rep >= 50, choices: [{ fx: { energy: -6, attr: up("mechanics", 0.3) } }, { fx: { fansPct: 0.05, energy: -6 } }] },
  { id: "tiredOfIt", when: (s) => age(s) >= 22 && s.me.energy < 60, weight: 1.6, choices: [{ fx: { energy: 24, mood: 10, form: -1 } }, { fx: {}, risk: { p: 0.45, win: { form: 2.5, mech: 1 }, lose: { mood: -10, energy: -10 } } }] },
  { id: "oldSchool", when: (s) => age(s) >= 21 && s.titles.length > 0, once: true, weight: 1.6, choices: [{ fx: { energy: -6, mood: 8, fansPct: 0.03 } }, { fx: { money: -40, fansPct: 0.02 } }] },
  { id: "coachCourse", when: (s) => age(s) >= 26, once: true, weight: 1.6, choices: [{ fx: { energy: -12, attr: { experience: 0.6, consistency: 0.3 } } }, { fx: { form: 2, mood: 4 } }] },
  { id: "newStyle", when: (s) => age(s) >= 26, choices: [{ fx: { energy: -12, attr: up("mechanics", 0.4), mech: 1 } }, { fx: { energy: -4, attr: up("experience", 0.35) } }] },
];

/** Who is in the scene around him: a strong real club of the region and its best player. Never his own. */
function sceneCast(s: PlayerSave, rng: Rng): { club: string; pro: string } {
  const region = s.team?.region ?? s.me.region;
  const clubs = Object.values(s.scene.orgs)
    .filter((o) => o.real && o.r === region && o.ref !== s.team?.org && !o.ids.includes(s.rival.id))
    .sort((a, b) => orgStrength(s.scene, b) - orgStrength(s.scene, a) || a.ref.localeCompare(b.ref))
    .slice(0, P.cast);
  if (!clubs.length) return { club: "", pro: "" };
  const club = rng.pick(clubs);
  const best = club.ids.map((id) => s.scene.players[id]).filter(Boolean).sort((a, b) => b.o - a.o)[0];
  return { club: club.n, pro: best?.n ?? "" };
}

export const storyOf = (id: string): StoryDef | undefined => STORIES.find((x) => x.id === id);

const weekNo = (s: PlayerSave) => s.clock.s * PC_TIME.weeks + s.clock.w;
/** How often something happens, by how far he is (PC153): the last chapters have more of it. */
const paceOf = (s: PlayerSave) => (early(s) ? P.first : s.path.ch >= P.late.from ? P.late : P);

/** Once a week: something may happen. Nothing new comes while one waits. */
export function rollStory(s: PlayerSave): void {
  // The week his friend joins a team is the week he hears of it.
  if (s.friend && !s.friend.team && weekNo(s) >= PC_FRIEND.joins && !s.story.pending && !s.invite) {
    friendJoins(s);
    ask(s, "friendTeam", rngOf(s.seed, `story:${s.clock.s}:${s.clock.w}`));
    return;
  }
  if (s.story.cd > 0) {
    s.story.cd -= 1;
    return;
  }
  if (s.story.pending || s.invite) return;
  const rng = rngOf(s.seed, `story:${s.clock.s}:${s.clock.w}`);
  if (!rng.chance(paceOf(s).chance)) return;
  const now = weekNo(s);
  const list = STORIES.filter((d) => d.when(s) && (s.story.seen[d.id] === undefined || (!d.once && now - s.story.seen[d.id] >= P.again)));
  if (!list.length) return;
  ask(s, rng.weightedPick(list, (x) => x.weight ?? 1).id, rng);
}

/** Somebody he was talking to calls him to play (PC126): the event comes now, when nothing else waits. */
export function callStory(s: PlayerSave, id: string): boolean {
  if (s.story.pending || s.invite || s.phase !== "week" || !storyOf(id)) return false;
  ask(s, id, rngOf(s.seed, `call:${s.clock.s}:${s.clock.w}:${id}`));
  return true;
}

function ask(s: PlayerSave, id: string, rng: Rng): void {
  const mates = matesOf(s);
  s.story.pending = { id, p: { mate: mates.length ? rng.pick(mates).n : "", team: s.team?.name ?? "", rival: s.rival.name, friend: s.friend?.name ?? "", crew: s.friend?.team ?? "", ...sceneCast(s, rng) } };
  s.story.seen[id] = weekNo(s);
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
  // A present he already has is worth its price.
  if (fx.gear) {
    if (s.gear[fx.gear] === 0) s.gear[fx.gear] = 1;
    else pay(s, "story", GEAR[fx.gear].price[1]);
  }
  if (fx.mech) s.idle.boost += fx.mech;
  for (const [k, v] of Object.entries(fx.attr ?? {})) {
    const key = k as StatKey;
    // The same point is worth less the higher he already is.
    s.me.attrs[key] = round2(clampN(s.me.attrs[key] + (v ?? 0) * clampN((99 - s.me.attrs[key]) / 25, 0.12, 1), 30, 99));
  }
}

/** His game is over: what the event does, by how it went. */
export function settleStoryGame(s: PlayerSave, choice: number, won: boolean): void {
  const now = s.story.pending;
  const c = now ? storyOf(now.id)?.choices[choice] : undefined;
  if (!now || !c) return;
  for (const raw of [c.fx, won ? c.win : c.lose]) if (raw) applyFx(s, settleFx(s, raw));
  s.story.last = { id: now.id, choice, fx: gameFx(s, c, won), won };
  s.story.pending = null;
  s.story.cd = paceOf(s).gap;
}
/** Both halves of a game's effects as one. */
export function gameFx(s: PlayerSave, c: StoryChoice, won: boolean): StoryFx {
  const [a, b] = [settleFx(s, c.fx), settleFx(s, (won ? c.win : c.lose) ?? {})];
  const out: StoryFx = { ...a, ...b };
  for (const k of ["energy", "form", "mood", "chem", "trust", "fans", "money", "mech"] as const) {
    const v = round2((a[k] ?? 0) + (b[k] ?? 0));
    if (v) out[k] = v;
    else delete out[k];
  }
  const attr = { ...a.attr };
  for (const [k, v] of Object.entries(b.attr ?? {})) attr[k as StatKey] = round2((attr[k as StatKey] ?? 0) + (v ?? 0));
  if (Object.keys(attr).length) out.attr = attr;
  return out;
}

export function answerStory(s: PlayerSave, choice: number): void {
  const now = s.story.pending;
  const c = now ? storyOf(now.id)?.choices[choice] : undefined;
  if (!now || !c) return;
  // Nobody watching: the game is played all the same.
  if (c.game) {
    const x = newSession(s, "story", { story: { id: now.id, choice, g: c.game, p: { ...now.p } } });
    playOut(s, x);
    return settleStoryGame(s, choice, x.games.filter((g) => g.line.score[0] > g.line.score[1]).length * 2 > x.games.length);
  }
  let fx = settleFx(s, c.fx);
  let won: boolean | undefined;
  if (c.risk) {
    won = rngOf(s.seed, `risk:${now.id}:${s.story.seen[now.id]}`).chance(c.risk.p);
    fx = settleFx(s, won ? c.risk.win : c.risk.lose);
  }
  applyFx(s, fx);
  s.story.last = { id: now.id, choice, fx, ...(won === undefined ? {} : { won }) };
  s.story.pending = null;
  s.story.cd = paceOf(s).gap;
}
