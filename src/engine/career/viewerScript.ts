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

import type { GameResult, SeriesPlan, SeriesResult, StarterLine, StylePick, TournamentTeam, TraitId } from "@/engine/types";
import { MATCH_VIEWER } from "@/config/balance";
import { buildGameTimeline, timelineSeed } from "./matchTimeline";
import { shownStyle } from "./matchday";
import { seasonYear } from "./development";
import type { CareerEventDef, ClubEventKind, EventTier } from "./types";

/** The viewer's script (mirror of its sim/types.ts MatchScript; the bundle's contract). */
export interface ViewerScript {
  seed: number;
  teams: [ViewerTeam, ViewerTeam];
  goals: ViewerGoal[];
  regulation: number;
  /** Players a side (bundles from 0.11); left out: 3. The rosters hold that many. */
  size?: 1 | 2 | 3;
}

export interface ViewerGoal {
  /** Seconds of regulation PLAYED (0..300), or seconds of overtime played. */
  at: number;
  team: 0 | 1;
  scorer: number;
  overtime?: boolean;
}

export type ViewerPlayerStyle = "allround" | "striker" | "playmaker" | "anchor" | "demolisher" | "mechanic";

/** What a player does more (or less) of than a typical pro, -1 to 1 each. */
export interface ViewerHabits {
  demos?: number;
  forward?: number;
  dribble?: number;
  air?: number;
  passing?: number;
}

/** The viewer's own team styles (its bundle's contract, five ids). */
export type ViewerTeamStyle = "pressure" | "possession" | "counter" | "individual" | "teamplay";

export interface ViewerPlayer {
  name: string;
  skill: number;
  attrs?: { offense?: number; defense?: number; mechanics?: number; shooting?: number; passing?: number; reading?: number };
  style?: ViewerPlayerStyle;
  habits?: ViewerHabits;
  car?: "fennec" | "octane" | "dominus";
}

export interface ViewerTeam {
  name: string;
  tag: string;
  /** Three, or as many as the script's `size`. */
  players: ViewerPlayer[];
  style?: ViewerTeamStyle;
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

/**
 * R470: the two axes in the viewer's terms. Its five team styles hold where a side stands (press, sit
 * deep) and, for a balanced side, what it does with the ball; the plays a pressing or countering side
 * looks for go in as its players' habits.
 */
function viewerStyleOf(pick: StylePick): { style?: ViewerTeamStyle; habits?: ViewerHabits } {
  const habits: ViewerHabits =
    pick.plays === "demos" ? { demos: 0.9, forward: 0.3 } : pick.plays === "solo" ? { dribble: 0.9, air: 0.6, passing: -0.5 } : { passing: 0.8 };
  if (pick.game !== "balanced") return { style: pick.game, habits };
  if (pick.plays === "passing") return { style: "teamplay" };
  if (pick.plays === "solo") return { style: "individual" };
  return { habits };
}

function teamOf(team: TournamentTeam, plan: SeriesPlan | undefined, tag: string | undefined): ViewerTeam {
  const pick = shownStyle(team, { game: plan?.game ?? team.style?.game.played, plays: plan?.plays ?? team.style?.plays.played });
  const { style, habits } = pick ? viewerStyleOf(pick) : {};
  const drawn = (idx: number): ViewerPlayer => {
    const p = playerOf(team, idx);
    // A hot head's demo runs stay when the plan asks for fewer.
    return habits ? { ...p, habits: { ...habits, ...(p.habits?.demos ? { demos: Math.max(p.habits.demos, habits.demos ?? 0) } : {}) } } : p;
  };
  return {
    name: team.name,
    tag: (tag ?? tagOf(team.name)).slice(0, 4),
    players: [drawn(0), drawn(1), drawn(2)],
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

/** v2.2.4: the side colours a series is shown in. */
export type ViewerThemeId = keyof typeof MATCH_VIEWER.hudThemes;
export type ViewerTheme = (typeof MATCH_VIEWER.hudThemes)[ViewerThemeId];

const OFFICIAL_TIERS: ReadonlySet<EventTier> = new Set(["qualifier", "regional", "major", "worlds"]);
/** The club era's regional pyramid: community circuits, not the league's (they wear the default look). */
const CLUB_UNOFFICIAL: ReadonlySet<ClubEventKind> = new Set(["cup", "series", "seriesfin"]);

/**
 * v2.2.4 (Miguel, 11/12): which broadcast HUD an event wears (MATCH_VIEWER.hudThemes).
 *  - The unofficial cups, the community side events (1v1, 2v2), the invitationals and the club era's
 *    Regional Cup and Regional Series (played before and around the Kick-Off): `default`.
 *  - The official events of the dataset seasons: that season's look, by split for the two-look seasons
 *    (split 1, then split 2 on) and the World Championship's own where it had one.
 *  - From 2027, the Kick-Off and every league event: `k27`, turquoise and orange.
 */
export function viewerThemeOf(
  def: Pick<CareerEventDef, "seasonIndex" | "tier" | "club" | "endless" | "teamSize" | "split"> | null | undefined,
): ViewerThemeId {
  if (!def || def.endless || def.teamSize) return "default";
  if (def.club) return CLUB_UNOFFICIAL.has(def.club.kind) ? "default" : "k27";
  if (!OFFICIAL_TIERS.has(def.tier)) return "default";
  const year = seasonYear(def.seasonIndex);
  if (year >= MATCH_VIEWER.leagueColoursFrom) return "k27";
  const worlds = def.tier === "worlds";
  const later = (def.split ?? 1) >= 2;
  if (year <= 2022) return "s21";
  if (year === 2023) return "s23";
  if (year === 2024) return worlds ? "s24w" : "s24";
  if (year === 2025) return worlds ? "s25w" : later ? "s25m2" : "s25m1";
  return worlds ? "s26w" : later ? "s26m2" : "s26m1";
}

/** The club era's events played in person (the Kick-Off in London, the Club Finale); the rest are online regionals. */
const CLUB_LAN: ReadonlySet<ClubEventKind> = new Set(["london", "finale"]);

/**
 * The arena's side colours, [blue side, orange side] as #rrggbb: the classic pair unless the theme's
 * `field`. v2.2.4 (Miguel, 14/12): the 2027 turquoise reaches the arena only at the events played in
 * person (the club era's London Kick-Off and Club Finale, a classic Major or Worlds); the regional
 * qualifiers wear it on the HUD and play on the classic blue and orange.
 */
export function viewerFieldColors(
  id: ViewerThemeId,
  def?: Pick<CareerEventDef, "tier" | "club"> | null,
): readonly [string, string] {
  const theme: ViewerTheme = MATCH_VIEWER.hudThemes[id];
  const classic = MATCH_VIEWER.hudThemes.default.teams;
  if (!theme.field) return classic;
  if (id === "k27" && def && !(def.club ? CLUB_LAN.has(def.club.kind) : def.tier === "major" || def.tier === "worlds")) return classic;
  return theme.teams;
}
