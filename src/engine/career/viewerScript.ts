/**
 * v2.2.16 (FEATURES.matchViewer): a settled career game as the match viewer's script. Pure TS.
 *
 * The viewer (public/match-viewer, built from the rocket-draft-match-viewer repo) plays out a result it is
 * GIVEN: the goals, their seconds and scorers come from the same timeline the match center shows
 * (matchTimeline.ts), so the picture and the story agree, and nothing here can move a winner or a score.
 * What the career knows about the sides goes in as the players' habits: overalls and attributes (how well
 * and how fast they play), archetypes and traits (what they do more of), the series plan (the style played,
 * the kickoff risk, the player marked). Each is read by the viewer's players, never by its director.
 *
 * The user's side is always the viewer's team 1 (orange, as the career draws it); `flipped` says whether
 * that swapped the series' A and B.
 */

import type { GameResult, PlayStyleId, SeriesPlan, SeriesResult, StarterLine, TournamentTeam, TraitId } from "@/engine/types";
import { buildGameTimeline, timelineSeed } from "./matchTimeline";

/** The viewer's script (mirror of its sim/types.ts MatchScript; the bundle's contract). */
export interface ViewerScript {
  seed: number;
  teams: [ViewerTeam, ViewerTeam];
  goals: ViewerGoal[];
  regulation: number;
}

export interface ViewerGoal {
  /** Seconds of regulation PLAYED (0..300), or seconds of overtime played. */
  at: number;
  team: 0 | 1;
  scorer: number;
  overtime?: boolean;
}

export type ViewerPlayerStyle = "allround" | "striker" | "playmaker" | "anchor" | "demolisher" | "mechanic";

export interface ViewerPlayer {
  name: string;
  skill: number;
  attrs?: { offense?: number; defense?: number; mechanics?: number; shooting?: number };
  style?: ViewerPlayerStyle;
  habits?: { demos?: number };
  car?: "fennec" | "octane" | "dominus";
}

export interface ViewerTeam {
  name: string;
  tag: string;
  players: [ViewerPlayer, ViewerPlayer, ViewerPlayer];
  style?: PlayStyleId;
  risk?: number;
  mark?: number;
}

export interface ViewerScriptInput {
  series: SeriesResult;
  game: GameResult;
  roundKey: string;
  teamA: TournamentTeam;
  teamB: TournamentTeam;
  planA?: SeriesPlan;
  planB?: SeriesPlan;
  /** The user's side of the series. */
  userSide: "a" | "b";
  /** Short tags (3 or 4 letters); absent: drawn from the names. */
  tagA?: string;
  tagB?: string;
}

/** The career's overall scale onto the viewer's skill (its skillFromOverall: 60 to 98 over 0 to 1). */
export function viewerSkill(overall: number): number {
  return Math.min(1, Math.max(0, (overall - 60) / 38));
}

const ARCHETYPE_STYLE: Record<string, ViewerPlayerStyle> = {
  mechanical: "mechanic",
  anchor: "anchor",
  playmaker: "playmaker",
  icecold: "striker",
  veteranmind: "allround",
  allround: "allround",
};

const KICKOFF_RISK = { safe: -1, standard: 0, aggressive: 1 } as const;

/** A short tag from a name: its capitals or initials, else its first letters. */
export function tagOf(name: string): string {
  const words = name.replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean);
  const first = words[0] ?? "";
  if (words.length === 1 && first.length <= 4) return first.toUpperCase();
  if (words.length >= 2) {
    const caps = words.map((w) => w[0]).join("").slice(0, 4);
    if (caps.length >= 2) return caps.toUpperCase();
  }
  return first.slice(0, 3).toUpperCase();
}

function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/** A player's car, the same every time he is drawn (half on the Fennec, a third on the Octane). */
function carOf(name: string): ViewerPlayer["car"] {
  const r = (hash(`car:${name}`) % 100) / 100;
  return r < 0.5 ? "fennec" : r < 0.85 ? "octane" : "dominus";
}

function playerOf(team: TournamentTeam, idx: number): ViewerPlayer {
  const name = team.playerNames[idx] ?? `${team.name} ${idx + 1}`;
  const line: StarterLine = team.starters?.[idx] ?? {
    ovr: team.rating.avgPlayerOverall,
    off: team.stats.offense,
    def: team.stats.defense,
    mech: team.stats.mechanics,
  };
  const traits: readonly TraitId[] = team.traits?.[idx] ?? [];
  const p: ViewerPlayer = {
    name,
    skill: viewerSkill(line.ovr),
    attrs: {
      offense: viewerSkill(line.off),
      defense: viewerSkill(line.def),
      mechanics: viewerSkill(line.mech),
      ...(traits.includes("decisive") || traits.includes("iceCold") ? { shooting: Math.min(1, viewerSkill(line.off) + 0.06) } : {}),
    },
    style: line.arch ? (ARCHETYPE_STYLE[line.arch] ?? "allround") : "allround",
    car: carOf(name),
  };
  // A hot head goes through people (the viewer's demolition runs).
  if (traits.includes("hotHeaded")) p.habits = { demos: 0.6 };
  return p;
}

function teamOf(team: TournamentTeam, plan: SeriesPlan | undefined, tag: string | undefined): ViewerTeam {
  const style = plan?.style ?? team.style?.played ?? team.style?.natural;
  return {
    name: team.name,
    tag: (tag ?? tagOf(team.name)).slice(0, 4),
    players: [playerOf(team, 0), playerOf(team, 1), playerOf(team, 2)],
    ...(style ? { style } : {}),
    ...(plan ? { risk: KICKOFF_RISK[plan.kickoff] } : {}),
    ...(plan?.mark !== undefined ? { mark: plan.mark } : {}),
  };
}

export function buildViewerScript(input: ViewerScriptInput): { script: ViewerScript; flipped: boolean } {
  const { series, game, roundKey, teamA, teamB } = input;
  const timeline = buildGameTimeline(series, game, roundKey);
  // The user's side is the viewer's team 1 (orange).
  const flipped = input.userSide === "a";
  const a = teamOf(teamA, input.planA, input.tagA);
  const b = teamOf(teamB, input.planB, input.tagB);
  const viewerTeam = (side: "a" | "b"): 0 | 1 => ((side === "a") === flipped ? 1 : 0);
  const goals: ViewerGoal[] = [];
  for (const beat of timeline.beats) {
    if (beat.kind !== "goal") continue;
    goals.push({
      at: beat.period === "overtime" ? beat.clock : 300 - beat.clock,
      team: viewerTeam(beat.side),
      scorer: beat.playerIdx ?? 0,
      ...(beat.period === "overtime" ? { overtime: true } : {}),
    });
  }
  return {
    script: { seed: timelineSeed(roundKey, series, game), teams: flipped ? [b, a] : [a, b], goals, regulation: 300 },
    flipped,
  };
}

/**
 * The arenas of a series, game by game, as indices into the viewer's ARENA_THEMES: Night Stadium,
 * Temple, Arc Dome, Park, Downtown, Neon District, Grand Stadium. One order for every series length:
 * a Bo3 plays the first three of a Bo7, a Bo5 the first five.
 */
export const VIEWER_MAP_ORDER: readonly number[] = [0, 4, 1, 3, 2, 5, 6];

/** The arena of a series game (0-based), the last one past the end of the order. */
export function viewerArenaOf(gameIdx: number): number {
  return VIEWER_MAP_ORDER[Math.min(Math.max(0, gameIdx), VIEWER_MAP_ORDER.length - 1)];
}
