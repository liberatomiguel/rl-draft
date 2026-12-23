/** Player Career: the save and its parts (docs/PLAYER-CAREER.md). Plain JSON, no classes. */

import type { ArchetypeId } from "@/engine/career/types";
import type { Region, StatKey } from "@/engine/types";
import type {
  ActivityId,
  CupId,
  GearId,
  MechId,
  OfficialId,
  OriginId,
  PriorityId,
  StaffId,
  StanceId,
  StyleId,
  TraitId,
} from "@/config/playerCareer";

import type { AskKind, HowId, PersonaId, PlayLose, PlayWin, PressId, SituationId } from "@/config/playerPlays";

export type { ArchetypeId, Region, StatKey };
export type PcDifficulty = "easy" | "normal" | "hard";
export type Attrs = Record<StatKey, number>;

/** The user's id inside rosters, and his independent team's id inside fields and tables. */
export const ME = "me";
export const MY_TEAM = "mine";

// ---- the world --------------------------------------------------------------

export interface ScenePlayer {
  id: string;
  n: string;
  c?: string;
  r: Region;
  /** Birth year. */
  b: number;
  o: number;
  k: ArchetypeId;
  /** Ceiling (generated growth stops there). */
  p: number;
}

export interface SceneOrg {
  ref: string;
  n: string;
  r: Region;
  ids: string[];
  st: StyleId;
  /** A dataset org (it has a logo). */
  real?: 1;
}

export interface Scene {
  players: Record<string, ScenePlayer>;
  orgs: Record<string, SceneOrg>;
  /** Next generated player / org number. */
  next: number;
}

// ---- the player -------------------------------------------------------------

export interface PcPlayer {
  name: string;
  country: string;
  region: Region;
  archetype: ArchetypeId;
  origin: OriginId;
  color: string;
  attrs: Attrs;
  energy: number;
  form: number;
  fans: number;
  money: number;
  mmr: number;
  peakMmr: number;
  peakOvr: number;
  traits: TraitId[];
  /** Lab points in each mechanic; a level every `cost` points. */
  mechs: Partial<Record<MechId, number>>;
  loadout: MechId[];
  /** Weeks out of action left. */
  out: number;
  peakAge: number;
}

export interface WeekPlan {
  blocks: [ActivityId, ActivityId, ActivityId];
  /** The attribute training works on, or "auto" (the coach picks). */
  focus: StatKey | "auto";
  lab: MechId | null;
  /** "auto": the best cup open; "rest": none. */
  weekend: "auto" | "rest" | CupId;
  /** Rest by itself when tired. */
  autoRest: boolean;
}

// ---- teams ------------------------------------------------------------------

export type TeamKind = "trio" | "academy" | "org";

export interface PcTeam {
  kind: TeamKind;
  /** The org (academy and org); a trio has none. */
  org: string | null;
  name: string;
  region: Region;
  /** Teammates of a trio or academy (an org's come from the scene). */
  mates: ScenePlayer[];
  chem: number;
  trust: number;
  role: "starter" | "sub";
  wage: number;
  /** Last season under contract; a trio has none. */
  endSeason: number | null;
  since: { s: number; w: number };
}

export interface Offer {
  id: string;
  kind: TeamKind;
  org: string | null;
  name: string;
  region: Region;
  mates: ScenePlayer[];
  role: "starter" | "sub";
  wage: number;
  seasons: number;
  strength: number;
  st: StyleId;
  why: "level" | "form" | "youth" | "fans" | "need" | "renewal";
  /** Last week it stands. */
  s: number;
  w: number;
  countered?: "won" | "lost";
}

// ---- events -----------------------------------------------------------------

export interface Side {
  id: string;
  n: string;
  r: Region;
  /** Strength. */
  s: number;
  st: StyleId;
  real?: 1;
}

export interface Pair {
  a: number;
  b: number;
  /** Games won by each once played. */
  w?: [number, number];
}

export interface EventRound {
  k: "swiss" | "qf" | "sf" | "final" | "r16";
  n: number;
  bo: number;
  pairs: Pair[];
}

export type EventKind = CupId | OfficialId;

export interface EventState {
  key: string;
  kind: EventKind;
  split: number;
  lan: boolean;
  format: "single" | "swiss" | "swissOnly";
  bo: [number, number];
  teams: Side[];
  /** Index of the user's team in `teams`; -1 when he is not in it. */
  mine: number;
  rec: [number, number][];
  /** Knockout order (team indexes), once the bracket is drawn. */
  alive: number[];
  rounds: EventRound[];
  /** Final place by team index (0 = still in). */
  place: number[];
  done: boolean;
}

export interface MatchPlayer {
  n: string;
  o: number;
  off: number;
  def: number;
  mech: number;
  con: number;
  exp: number;
  clu: number;
  k: ArchetypeId;
}

export interface MatchSide {
  id: string;
  n: string;
  s: number;
  st: StyleId;
  real?: 1;
  players: [MatchPlayer, MatchPlayer, MatchPlayer];
}

export type MatchEventKind = "goal" | "save" | "shot" | "stop" | "demo" | "steal" | "mid" | "take";

export interface MatchEvent {
  /** Seconds played (regulation), or 300 + overtime seconds. */
  t: number;
  k: MatchEventKind;
  s: 0 | 1;
  p: number;
  /** Assist (goal), or the player denied / demolished. */
  a?: number;
  m?: MechId;
}

/** goals, assists, saves, shots, demos, stops, steals */
export type BoxRow = [number, number, number, number, number, number, number];

export interface LiveGame {
  no: number;
  tick: number;
  score: [number, number];
  mom: number;
  focus: number;
  take: number;
  taken: boolean;
  ot: boolean;
  over: boolean;
  /** Ticks where a key play comes, and the one waiting for his answer. */
  keys: number[];
  key: KeyPlay | null;
  plays: PlayDone[];
  events: MatchEvent[];
  box: [BoxRow[], BoxRow[]];
}

export interface KeyPlay {
  id: SituationId;
  /** He asked for it. */
  called?: true;
}
export interface PlayDone {
  id: SituationId;
  o: number;
  won: boolean;
  out: PlayWin | PlayLose;
  /** Nobody chose: instinct did. */
  auto?: true;
  /** The goal it led to: his side's or theirs. */
  goal?: 0 | 1;
}

export interface GameLine {
  score: [number, number];
  ot: boolean;
  rating: number;
  box: [BoxRow[], BoxRow[]];
  prio: PriorityId;
  stance: StanceId;
}

export interface SeriesState {
  key: string;
  bo: number;
  round: EventRound["k"];
  roundNo: number;
  sides: [MatchSide, MatchSide];
  wins: [number, number];
  games: GameLine[];
  focus: number;
  plan: { stance: StanceId; prio: PriorityId };
  /** The opponent's style is known (the analyst, replays, or a game played). */
  read: boolean;
  /** What the coach would play. */
  tip: { stance: StanceId; prio: PriorityId };
  /** What the coach asks of him in this series. */
  ask?: { k: "rating" | "goals" | "saves" | "assists"; to: number };
}

export interface SeriesLine {
  key: string;
  round: EventRound["k"];
  roundNo: number;
  opp: string;
  oppId: string;
  oppStrength: number;
  w: [number, number];
  rating: number;
  /** The two teammates' mean ratings. */
  mr: [number, number];
  box: BoxRow;
  mvps: number;
  /** The coach's ask of the series, met or not. */
  ask?: boolean;
  rival?: true;
}

export interface EventReport {
  key: string;
  kind: EventKind;
  split: number;
  s: number;
  w: number;
  team: string;
  place: number;
  teams: number;
  /** The user played it (a reserve only watches). */
  played: boolean;
  rating: number;
  mvp: boolean;
  prize: number;
  points: number;
  fans: number;
  growth: Partial<Attrs>;
  series: SeriesLine[];
  champion: string;
  qualified?: boolean;
}

// ---- the week ---------------------------------------------------------------

export interface BlockLog {
  a: ActivityId;
  /** Points by attribute. */
  g: Partial<Attrs>;
  energy: number;
  mmr?: number;
  wins?: number;
  games?: number;
  /** Rank index before and after, when it changed. */
  rank?: [number, number];
  mech?: MechId;
  /** New level of the mechanic, when it went up. */
  level?: number;
  mechPts?: number;
  money?: number;
  fans?: number;
  chem?: number;
  /** The routine rested instead of the planned block. */
  auto?: boolean;
  /** Played by hand: the score, 0 to 1. */
  perf?: number;
  grade?: number;
  how?: HowId;
  form?: number;
  met?: string;
  out?: boolean;
}

export type NewsKind =
  | "start"
  | "rank"
  | "birthday"
  | "trio"
  | "offers"
  | "signed"
  | "left"
  | "benched"
  | "promoted"
  | "cup"
  | "official"
  | "champion"
  | "scene"
  | "rival"
  | "mech"
  | "goal"
  | "sponsor"
  | "season"
  | "matePoached"
  | "burnout"
  | "board"
  | "card"
  | "eligible"
  | "asks"
  | "ask"
  | "tryout"
  | "duel"
  | "dream"
  | "persona";

export interface NewsItem {
  id: number;
  k: NewsKind;
  s: number;
  w: number;
  p: Record<string, string | number>;
}

export interface MoneyLine {
  s: number;
  w: number;
  k: "wage" | "prize" | "stream" | "sponsor" | "staff" | "gear" | "trip" | "story" | "goal" | "allowance" | "signing";
  /** What was bought or won. */
  ref?: string;
  v: number;
}

// ---- records ----------------------------------------------------------------

export interface StatLine {
  series: number;
  seriesWon: number;
  games: number;
  gamesWon: number;
  goals: number;
  assists: number;
  saves: number;
  shots: number;
  demos: number;
  ratingSum: number;
  mvps: number;
  earned: number;
}

export interface Title {
  kind: EventKind;
  s: number;
  split: number;
  team: string;
  mvp: boolean;
}

export interface SeasonLine {
  s: number;
  age: number;
  team: string;
  org: string | null;
  ovr: number;
  attrs: Attrs;
  mmr: number;
  rating: number;
  stats: StatLine;
  titles: number;
  best: { kind: EventKind; place: number } | null;
  awards: AwardId[];
}

export type AwardId = "rookie" | "mvp" | "dream" | "regionalMvp" | "prospect";

export type CardKind = "debut" | "breakout" | "regional" | "major" | "worlds" | "mvp" | "legend" | "final";

export interface CareerCard {
  k: CardKind;
  s: number;
  age: number;
  ovr: number;
  attrs: Attrs;
  team: string;
  org: string | null;
}

export interface SeasonReview {
  line: SeasonLine;
  delta: number;
  worlds: string;
  worldsRegion: Region;
  traits: TraitId[];
  fromOvr: number;
}

// ---- story ------------------------------------------------------------------

export interface StoryPending {
  id: string;
  p: Record<string, string | number>;
}

export interface StoryResult {
  /** A risk, and how it went. */
  won?: boolean;
  id: string;
  choice: number;
  fx: StoryFx;
}

export interface StoryFx {
  energy?: number;
  form?: number;
  chem?: number;
  trust?: number;
  fans?: number;
  money?: number;
  mmr?: number;
  attr?: Partial<Attrs>;
  lab?: number;
}

// ---- idle -------------------------------------------------------------------

export type FindId = "sleep" | "clip" | "notes" | "queue" | "friend" | "idea" | "hustle" | "calm";
export type IdleStop = "official" | "cup" | "offer" | "season" | "contract" | "limit" | "story" | "end" | "time";

export interface IdleReport {
  ms: number;
  steps: number;
  weeks: number;
  blocks: BlockLog[];
  cups: { kind: EventKind; place: number; teams: number; prize: number }[];
  before: { ovr: number; attrs: Attrs; mmr: number; fans: number; money: number; energy: number; chem: number | null };
  after: { ovr: number; attrs: Attrs; mmr: number; fans: number; money: number; energy: number; chem: number | null };
  stop: IdleStop;
  news: number[];
  finds: FindId[] | null;
}

// ---- the save ---------------------------------------------------------------

export type PcPhase = "week" | "event" | "review" | "retired";

export interface PlayerSave {
  v: 1;
  seed: number;
  createdAt: number;
  /** Overall on the first day. */
  startOvr: number;
  diff: PcDifficulty;
  phase: PcPhase;
  me: PcPlayer;
  clock: { s: number; w: number; step: number };
  plan: WeekPlan;
  team: PcTeam | null;
  offers: Offer[];
  /** The next window's calls are warmer (he asked to leave). */
  wantsOut: boolean;
  scene: Scene;
  /** RLCS points of every team, this split and this season. */
  table: { split: Record<string, number>; season: Record<string, number> };
  /** Teams through the last Open Qualifier, by region. */
  quali: Partial<Record<Region, string[]>>;
  /** Prospect points of the amateur scene. */
  prospect: number;
  event: EventState | null;
  series: SeriesState | null;
  seriesLog: SeriesLine[];
  report: EventReport | null;
  /** What the event under way has taught so far. */
  eventGrowth: Partial<Attrs>;
  /** This week's blocks so far, and the last whole week's. */
  log: BlockLog[];
  lastLog: BlockLog[];
  news: NewsItem[];
  nextNews: number;
  readNews: number;
  ledger: MoneyLine[];
  story: { pending: StoryPending | null; seen: Record<string, number>; cd: number; last: StoryResult | null };
  rival: { id: string; name: string; w: number; l: number };
  gear: Record<GearId, number>;
  staff: StaffId[];
  mentor: string | null;
  /** Goals reached, chapters closed, and what is still to be shown. */
  road: { done: string[]; chapters: number; fresh: string[] };
  season: StatLine;
  career: StatLine;
  titles: Title[];
  best: { kind: EventKind; place: number } | null;
  seasonBest: { kind: EventKind; place: number } | null;
  /** Best place ever by kind of event. */
  bests: Partial<Record<EventKind, number>>;
  history: SeasonLine[];
  cards: CareerCard[];
  review: SeasonReview | null;
  /** Champions of the season so far (key → team). */
  champions: { k: EventKind; split: number; r: Region | null; n: string; ref: string }[];
  worldsWinners: { s: number; n: string; ref: string }[];
  idle: { on: boolean; anchor: number; findDay: string | null; report: IdleReport | null; boost: { train: number; lab: number } };
  retired: { s: number; w: number; age: number } | null;

  // Since rc.2 (`heal` fills them in an older save).
  /** Best grade of each drill this season. */
  drills: Partial<Record<StatKey, number>>;
  persona: Record<PersonaId, number>;
  tally: Tally;
  asks: Asks | null;
  scouts: { dream: string | null; tryAt: number };
  press: { id: PressId; p: Record<string, string | number> } | null;
  duel: { at: string; w: number; l: number };
}

export type TallyId = "scrim" | "train" | "seriesWon" | "series" | "ratingSum" | "games" | "mech" | "grade" | "top4" | "goals" | "saves" | "assists";
export type Tally = Partial<Record<TallyId, number>>;

export interface Ask {
  k: AskKind;
  to: number;
  done?: true;
}
/** What is asked of him in a stretch of the season. */
export interface Asks {
  key: string;
  by: "coach" | "captain" | "self";
  list: Ask[];
  base: Tally;
  all?: true;
}
