/** Player Career: a settled game as the 3D stage's script. The goals, their seconds and scorers are the game's own. Pure. */

import { MATCH_VIEWER } from "@/config/balance";
import { MECHS, PC_MATCH, PLAY_OF, STYLE_AXES } from "@/config/playerCareer";
import { tagOf, viewerSkill, type ViewerPlayer, type ViewerScript, type ViewerTeam, type ViewerTheme } from "@/engine/career/viewerScript";
import type { Watched } from "@/engine/player/preview";
import { paceOf } from "@/engine/player/match";
import { mechLevel } from "@/engine/player/programs";
import type { EventKind, GameLine, MatchPlayer, MatchSide, PlayerSave } from "@/engine/player/types";

export const REGULATION = 300;

export const tickOf = (g: GameLine) => paceOf(g.box[0].length).tickSeconds;
export const endOf = (g: GameLine) => Math.max(REGULATION, Math.ceil(((g.ev[g.ev.length - 1]?.t ?? 0) + 1) / tickOf(g)) * tickOf(g));
export const clockText = (now: number) => {
  const v = now >= REGULATION ? now - REGULATION : REGULATION - now;
  return `${now > REGULATION ? "+" : ""}${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}`;
};
export const scoreAt = (g: GameLine, now: number): [number, number] => [0, 1].map((k) => g.ev.filter((e) => e.k === "goal" && e.s === k && e.t <= now).length) as [number, number];

/**
 * The clock of the stage. While the next stretch is still being simulated its countdown reads 0:00: the script
 * says where the game really is (the last goal, or the kickoff of the overtime).
 */
export function stageClock(script: ViewerScript, vs: { clock: number; overtime: boolean; phase: number; score: readonly [number, number] }, last: number): { clock: number; overtime: boolean } {
  if (vs.phase !== 0 || vs.overtime || vs.clock > 0) return vs;
  const shown = vs.score[0] + vs.score[1];
  const regulation = script.goals.filter((g) => !g.overtime);
  if (regulation.length < script.goals.length && shown === regulation.length && last < 2) return { clock: 0, overtime: true };
  const goal = regulation[shown - 1];
  return { clock: goal ? REGULATION - goal.at : REGULATION, overtime: false };
}

export function hash(x: string): number {
  let h = 5381;
  for (let i = 0; i < x.length; i++) h = ((h * 33) ^ x.charCodeAt(i)) >>> 0;
  return h;
}

/** The side he plays a series on, the viewer's team: 0 blue, 1 orange. The same for every game of it. */
export const sideOf = (key: string): 0 | 1 => (Math.imul(hash(key), 2654435761) >>> 31) as 0 | 1; // multiplied: two rounds in a row differ only in the last bits
/** He is the first player of his side. */
export const carOf = (mine: 0 | 1): number => mine * 3;

const LOOK: Record<string, ViewerPlayer["style"]> = { mechanical: "mechanic", anchor: "anchor", playmaker: "playmaker", icecold: "striker", veteranmind: "allround", allround: "allround" };
const BODIES = ["fennec", "octane", "fennec", "octane", "dominus", "fennec"] as const;
const other = (p: MatchPlayer): ViewerPlayer => ({ name: p.n, skill: viewerSkill(p.o), style: LOOK[p.k], car: BODIES[hash(p.n) % BODIES.length] });

/** What his plan does to the way he plays, on the stage: who goes, never what happens. */
const STANCE = { defend: -0.7, balanced: 0, attack: 0.7 } as const;
const PRIO: Record<GameLine["prio"], NonNullable<ViewerPlayer["habits"]>> = {
  natural: {},
  passing: { passing: 0.8 },
  solo: { dribble: 0.8, air: 0.5 },
  finish: { forward: 0.5 },
  demos: { demos: 0.9 },
  boost: { forward: -0.1 },
  cover: { forward: -0.5 },
};

function him(s: PlayerSave, p: MatchPlayer, line: GameLine, car: ViewerPlayer["car"]): ViewerPlayer {
  const a = s.me.attrs;
  const habits = PRIO[line.prio];
  const forward = Math.max(-1, Math.min(1, STANCE[line.stance] + (habits.forward ?? 0)));
  return {
    name: p.n,
    skill: viewerSkill(p.o),
    attrs: { offense: viewerSkill(a.offense), defense: viewerSkill(a.defense), mechanics: viewerSkill(a.mechanics), reading: viewerSkill(a.experience) },
    style: LOOK[p.k],
    habits: { ...habits, ...(forward ? { forward } : {}) },
    // What he has not learned he does not do on the stage, so every mechanic goes, the level 0 ones too.
    mechs: Object.fromEntries(MECHS.map((m) => [m.id, mechLevel(s, m.id)])),
    car,
  };
}

/** The two axes in the stage's words. */
const GAME = { attack: "pressure", balanced: "balanced", defend: "counter" } as const;
const axes = (stance: GameLine["stance"], prio: GameLine["prio"]): Pick<ViewerTeam, "game" | "plays"> => ({ game: GAME[stance], ...(PLAY_OF[prio] ? { plays: PLAY_OF[prio]! } : {}) });

/** `line`: his own side, which plays the plan he picked. */
const team = (x: MatchSide, players: ViewerPlayer[], line?: GameLine): ViewerTeam => ({
  name: x.n || x.players[0].n,
  tag: tagOf(x.n || x.players[0].n),
  players,
  ...(line ? axes(line.stance, line.prio) : axes(STYLE_AXES[x.st].stance, STYLE_AXES[x.st].play)),
  fit: { game: PC_MATCH.styleFit, plays: PC_MATCH.styleFit },
});

/** The same game always gives the same script, or a game loaded ahead would not be found. */
export function scriptOf(s: PlayerSave, w: Watched, key: string, no: number, car: ViewerPlayer["car"] = "fennec"): ViewerScript {
  const [us, them] = w.sides;
  const size = us.players.length as 1 | 2 | 3;
  const mine = sideOf(key);
  const his = team(us, us.players.map((p, i) => (i === 0 ? him(s, p, w.line, car) : other(p))), w.line);
  const theirs = team(them, them.players.map(other));
  return {
    seed: (s.seed ^ (no * 7919) ^ hash(key)) >>> 0,
    teams: mine === 0 ? [his, theirs] : [theirs, his],
    goals: w.line.ev
      .filter((e) => e.k === "goal")
      .map((e) => ({ at: e.t >= REGULATION ? e.t - REGULATION : e.t, team: (e.s === 0 ? mine : 1 - mine) as 0 | 1, scorer: e.p, ...(e.t >= REGULATION ? { overtime: true } : {}) })),
    regulation: REGULATION,
    ...(size === 3 ? {} : { size }),
  };
}

const OFFICIAL: readonly EventKind[] = ["qualifier", "regional", "major", "worlds"];

/** The broadcast an event wears: the RLCS one of its season, or the plain one (MATCH_VIEWER.hudThemes). */
export function themeOf(season: number, kind: EventKind | null, split: number): ViewerTheme {
  const T = MATCH_VIEWER.hudThemes;
  if (!kind || !OFFICIAL.includes(kind)) return T.default;
  const worlds = kind === "worlds";
  if (season <= 1) return T.s21;
  if (season === 2) return T.s23;
  if (season === 3) return worlds ? T.s24w : T.s24;
  if (season === 4) return worlds ? T.s25w : split >= 2 ? T.s25m2 : T.s25m1;
  if (season === 5) return worlds ? T.s26w : split >= 2 ? T.s26m2 : T.s26m1;
  return T.k27;
}

/** The arena takes the broadcast's colours only at the events that do (2026 Worlds, the 2027 LANs). */
export const fieldOf = (theme: ViewerTheme, lan: boolean): readonly [string, string] => (theme.field && lan ? theme.teams : MATCH_VIEWER.hudThemes.default.teams);
