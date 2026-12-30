/** Player Career: the save and its parts (docs/PLAYER-CAREER.md). Plain JSON, no classes. */

import type { Milestone } from "@/config/playerGarage";
import type { ArchetypeId } from "@/engine/career/types";
import type { Region, StatKey } from "@/engine/types";
import type {
  ActivityId,
  AmbitionId,
  AskKind,
  BizId,
  BrandId,
  CupId,
  DealGoal,
  GearId,
  Gameplan,
  LuxId,
  MechId,
  ObjectiveId,
  OfficialId,
  OriginId,
  PaceId,
  PriorityId,
  ProgramId,
  QueueId,
  StaffId,
  StanceId,
  StyleId,
  TeamFocus,
  TraitId,
  WatchId, PostId, ContentKind, ContentTopic } from "@/config/playerCareer";
import type { CarConfig } from "@/lib/garage/config";

export type { ArchetypeId, PaceId, Region, StatKey };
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

/** One ranked queue: its own MMR, record and history. */
export interface QueueLine {
  mmr: number;
  peak: number;
  w: number;
  l: number;
  /** Games won in a row (negative: lost). */
  streak: number;
  /** The MMR after each session, oldest first. */
  trail: number[];
}

export interface PcPlayer {
  name: string;
  country: string;
  region: Region;
  archetype: ArchetypeId;
  origin: OriginId;
  color: string;
  attrs: Attrs;
  energy: number;
  /** Recent performance, -10 to 10. */
  form: number;
  /** How he feels, 0 to 100. */
  mood: number;
  /** Competitive reputation, 0 to 100. */
  rep: number;
  fans: number;
  money: number;
  q: Record<QueueId, QueueLine>;
  peakOvr: number;
  traits: TraitId[];
  /** Practice points in each mechanic; a level every `cost` points. */
  mechs: Partial<Record<MechId, number>>;
  /** His signature move. */
  sign: MechId | null;
  /** Weeks out of action left. */
  out: number;
  peakAge: number;
}

/** A block of the calendar: what, and in which queue or programme (absent: the coach picks). */
export interface Block {
  a: ActivityId;
  q?: QueueId;
  p?: ProgramId;
  /** Scrims against stronger teams. */
  up?: true;
  /** A team session with one mate alone: his id. */
  m?: string;
  /** What he records, and about what (PC139, PC145). */
  c?: ContentKind;
  t?: ContentTopic;
}

export interface WeekPlan {
  blocks: [Block, Block, Block];
  /** He set the week himself: nobody changes it (PC125). False: a new one comes every Monday. */
  own?: boolean;
  /** The mechanic he is practising. */
  mech: MechId | null;
  /** What the team works on, or "auto" (the last scrims' worst). */
  focus: TeamFocus | "auto";
  /** "auto": the best cup open; "rest": none. */
  weekend: "auto" | "rest" | CupId;
  /** Rest by itself when tired. */
  autoRest: boolean;
  /** How he plays when nobody says otherwise. */
  call: Gameplan;
}

// ---- teams ------------------------------------------------------------------

/** Friends, a lineup of established players without a club, a club. */
export type TeamKind = "trio" | "indie" | "org";

export interface PcTeam {
  kind: TeamKind;
  /** The club; an independent team has none. */
  org: string | null;
  name: string;
  region: Region;
  /** Teammates of an independent team (a club's come from the scene). */
  mates: ScenePlayer[];
  chem: number;
  trust: number;
  /** Attack, defence and rotation, 0 to 100: what the team has worked on. */
  prep: Record<TeamFocus, number>;
  role: "starter" | "sub";
  wage: number;
  /** Last season under contract; an independent team has none. */
  endSeason: number | null;
  since: { s: number; w: number };
  /** The club's goal for the season, and whether it was met. */
  goal: { id: ObjectiveId; done?: true } | null;
  /** Season goals missed in a row. */
  missed?: number;
  /** What the last scrims showed: how each part went, 0 to 100, and the one to work on. */
  report: { v: Record<TeamFocus, number>; worst: TeamFocus; used?: true } | null;
  /** The week a mate last left for another player. */
  /** The crest he drew for it; absent, one drawn from the name. A club has its own. */
  crest?: TeamCrest;
}

/** A crest of the manager mode's creator (`UserCrest`). */
export interface TeamCrest {
  id: string;
  colors: { primary: string; secondary: string; tertiary?: string };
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
  why: "star" | "level" | "form" | "youth" | "results" | "need" | "renewal" | "lineup" | "tryout";
  /** The season it starts in, when that is not this one: signed at fourteen. */
  from?: number;
  /** The club takes his teammates too. */
  whole?: true;
  goal?: ObjectiveId;
  tier?: number;
  /** Last week it stands. */
  s: number;
  w: number;
  countered?: "won" | "lost";
}

/** Somebody he met in ranked. */
export interface Contact {
  p: ScenePlayer;
  q: QueueId;
}

/** The first partner calls: he has a team in mind. */
export interface Meet {
  partner: ScenePlayer;
  q: QueueId;
  thirds: ScenePlayer[];
  names: string[];
  /** They tried him out before (PC84). */
  trial?: true;
  /** The teams that call, whole (PC123). `partner`, `thirds` and `names` say the first of them to versions up to 2.4.13. */
  calls?: MeetCall[];
}
/** A team that wants him: its two players, and what he averaged when they tried him out. */
export interface MeetCall {
  team: string;
  mates: ScenePlayer[];
  rating?: number;
}

/** A team one short: who they are, and how the trial went. */
export interface TrialTeam {
  team: string;
  mates: ScenePlayer[];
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
  /** On a weeknight, in the place of a block: the week goes on after it (PC127). */
  side?: true;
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
  /** A real player: his id. */
  real?: string;
}

export interface MatchSide {
  id: string;
  n: string;
  s: number;
  st: StyleId;
  real?: 1;
  /** One, two or three; the user is the first of side 0. */
  players: MatchPlayer[];
}

export type MatchEventKind = "goal" | "save" | "shot" | "stop" | "demo" | "steal" | "mid";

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

/** A game, resolved whole before anybody watches it. */
export interface GameLine {
  score: [number, number];
  ot: boolean;
  rating: number;
  box: [BoxRow[], BoxRow[]];
  prio: PriorityId;
  stance: StanceId;
  /** The story of the game, for the pitch and the 3D stage. */
  ev: MatchEvent[];
}

export interface SeriesState {
  key: string;
  bo: number;
  round: EventRound["k"];
  roundNo: number;
  sides: [MatchSide, MatchSide];
  wins: [number, number];
  games: GameLine[];
  /** His plan for the next game not played yet. */
  plan: Gameplan;
  /** The opponent's style is known (the analyst, replays, or a game played). */
  read: boolean;
  /** What the coach would play. */
  tip: Gameplan;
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
  /** The teammates' mean ratings. */
  mr: number[];
  box: BoxRow;
  mvps: number;
  rival?: true;
}

/** A name in the race for an event's MVP, with why. */
export interface MvpRow {
  n: string;
  team: string;
  /** The org, for its logo; null when it has none. */
  id: string | null;
  rating: number;
  place: number;
  me?: true;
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
  rep: number;
  growth: Partial<Attrs>;
  series: SeriesLine[];
  champion: string;
  /** The race for the event's MVP, best first (none in an Open Qualifier; absent in older saves). */
  mvpRace?: MvpRow[];
  qualified?: boolean;
  /** What to train next, from how he played. */
  next: StatKey;
}

// ---- sessions ---------------------------------------------------------------

/** The chats with his friend: before their first game, and after it. */
export type TalkId = "hello" | "after";
export type SessionKind = "ranked" | "scrim" | "tryout" | "friend" | "trial" | "story";

/** A game inside one of the week's events (PC134): who is on the other side, and beside him in twos and threes. */
export interface StoryGame {
  q: QueueId;
  vs: "friend" | "rival" | "mate" | "pro" | "fan" | "kid" | "cousin" | "bot" | "same" | "older" | "crew" | "club" | "top";
  /** `team`: his own two. `top`: the strong club the event names. */
  with?: "friend" | "rival" | "pro" | "club" | "same" | "team";
  /** Best of. */
  bo: 1 | 3;
}

export interface SessionGame {
  sides: [MatchSide, MatchSide];
  line: GameLine;
  /** Ranked: what the game moved. */
  mmr?: number;
  /** The queue it came from, in a search of more than one. */
  q?: QueueId;
}

/** Games in a row outside the events: a ranked night, the team's scrims, a day with a club. */
export interface SessionState {
  kind: SessionKind;
  key: string;
  q: QueueId;
  /** Ranked: the other queues he searches at the same time; each game comes from one of them all. */
  also?: QueueId[];
  total: number;
  /** His plan for the next game not played yet. */
  plan: Gameplan;
  games: SessionGame[];
  /** Scrims against stronger teams. */
  up?: true;
  /** The club of a tryout. */
  org?: string;
  /** The event it belongs to, the answer that opened it and who it is about. */
  story?: { id: string; choice: number; g: StoryGame; p: Record<string, string | number> };
  /** Ranked: the game that is on the 3D stage, and whether the night has had one (PC84). */
  stage?: number;
  staged?: true;
}

// ---- the week ---------------------------------------------------------------

export interface BlockLog {
  a: ActivityId;
  /** The cup he played in this block instead (`a` is then "ranked"), and where he ended. */
  cup?: CupId;
  place?: number;
  /** The mate he worked with alone. */
  mate?: string;
  /** What he recorded. */
  c?: ContentKind;
  q?: QueueId;
  p?: ProgramId;
  /** Points by attribute. */
  g: Partial<Attrs>;
  energy: number;
  mood: number;
  mmr?: number;
  /** A night in more than one queue: what each moved. `mmr` is then the sum, and `q` is left out. */
  qs?: { q: QueueId; games: number; wins: number; mmr: number; rank?: [number, number] }[];
  wins?: number;
  games?: number;
  /** Rank index before and after, when it changed. */
  rank?: [number, number];
  mech?: MechId;
  mechPts?: number;
  /** New level of the mechanic, when it went up. */
  level?: number;
  money?: number;
  fans?: number;
  chem?: number;
  prep?: Partial<Record<TeamFocus, number>>;
  /** The routine rested instead of the planned block. */
  auto?: true;
  /** Played by hand: its score (0 to 1) and grade. */
  perf?: number;
  grade?: number;
  met?: string;
  out?: true;
  /** The first time: from now on the routine can do it. */
  first?: true;
  /** The programme's new level, when it went up. */
  prog?: number;
  /** A recording: the block it comes out in. */
  due?: number;
}

/** What he has just done by hand, until he closes it. */
export interface BlockDone {
  kind: "train" | "team" | "content" | "rest" | "camp" | SessionKind;
  log: BlockLog;
  before: { ovr: number; attrs: Attrs };
  /** Sessions: each game, short. */
  games?: { score: [number, number]; rating: number; mmr?: number; ot: boolean; q?: QueueId }[];
  rating?: number;
  box?: BoxRow;
  org?: string;
  /** The team of a trial. */
  team?: string;
  /** The event whose game it was. */
  story?: string;
  won?: boolean;
  /** He did not play it: a line on the home says how it went, and nothing has to be closed (PC153). */
  sim?: true;
}

export type NewsKind =
  | "start"
  | "rank"
  | "birthday"
  | "meet"
  | "offers"
  | "signed"
  | "left"
  | "benched"
  | "promoted"
  | "cup"
  | "official"
  | "champion"
  | "rival"
  | "mech"
  | "goal"
  | "chapter"
  | "season"
  | "matePoached"
  | "burnout"
  | "card"
  | "eligible"
  | "asks"
  | "ask"
  | "tryout"
  | "trial"
  | "friend"
  | "dream"
  | "deal"
  | "dealDone"
  | "award"
  | "nominee"
  | "clubGoal"
  | "transfer"
  | "record"
  | "noRenewal"
  | "released"
  | "promise"
  | "promiseOff"
  | "ambition";

export interface NewsItem {
  id: number;
  k: NewsKind;
  s: number;
  w: number;
  p: Record<string, string | number>;
}

export type MailKind =
  | "hello"
  | "friendChamp"
  | "friendSigned"
  | "friendWon"
  | "friendLost"
  | "friendTitle"
  | "offer"
  | "renewal"
  | "trial"
  | "trialYes"
  | "trialNo"
  | "tryoutNo"
  | "signed"
  | "renewed"
  | "left"
  | "benched"
  | "promoted"
  | "asks"
  | "goalMet"
  | "goalMissed"
  | "mateLeft"
  | "meet"
  | "deal"
  | "dealDone"
  | "eligible"
  | "award"
  | "noRenewal"
  | "released"
  | "promise"
  | "promiseOff"
  | "shortlist";

/** A letter in his inbox: facts only, its words are the copy's (`engine/player/mail.ts`). */
export interface Mail {
  id: number;
  k: MailKind;
  s: number;
  w: number;
  p: Record<string, string | number>;
  /** What it is about: an offer, a team, a deal. */
  ref?: string;
  read?: true;
}

/** The newsroom's stories: the RLCS, its market, the ladder, and him (`me...`). */
export type WireKind =
  | "result"
  | "upset"
  | "mvp"
  | "through"
  | "eve"
  | "soon"
  | "cupEve"
  | "window"
  | "opening"
  | "race"
  | "world"
  | "rising"
  | "ladder"
  | "move"
  | "lineup"
  | "relocate"
  | "exit"
  | "prodigy"
  | "rumour"
  | "worldsOff"
  | "rivalMove"
  | "rivalWin"
  | "duel"
  | "award"
  | "shortlist"
  | "mateMove"
  | "poached"
  | "meResult"
  | "meUpset"
  | "meMvp"
  | "meSigned"
  | "meLeft"
  | "meSeat"
  | "meLadder"
  | "meEligible"
  | "meAward"
  | "meShortlist"
  | "meRecord"
  | "meTryout"
  | "meName"
  | "meBoard";

/** A tournament that is over, as it is kept (PC132). */
export interface Show {
  key: string;
  kind: EventKind;
  split: number;
  s: number;
  w: number;
  region?: Region;
  teams: { id: string; n: string; r: Region }[];
  mine: number;
  rec: number[][];
  rounds: { k: EventRound["k"]; n: number; pairs: Pair[] }[];
  /** The champion, by index. */
  won: number;
  /** Its three, when it is a club. */
  names?: string[];
  mvp?: { n: string; team: string; rating: number };
}

/** A team in a story: the org's id for its logo, or null and the name for a crest. */
export interface WireRef {
  id: string | null;
  n: string;
}
/** What happened and the save keeps nowhere else. */
export interface WireItem {
  /** Its number, in the one count it shares with the feed (`nextNews`). */
  no: number;
  k: WireKind;
  s: number;
  w: number;
  p: Record<string, string | number>;
  refs: WireRef[];
}

export interface MoneyLine {
  s: number;
  w: number;
  k: "wage" | "bonus" | "prize" | "content" | "sponsor" | "staff" | "gear" | "home" | "trip" | "story" | "goal" | "allowance" | "signing" | "biz" | "car";
  /** What was bought or won. */
  ref?: string;
  v: number;
}

/** His car and what he has for it, by item id (`engine/player/garage.ts`); `seen`: milestones whose present he has seen. */
export interface Garage {
  /** Body and decal on the orange side; the car's own `primary` and `secondary` are the blue one's. */
  orange?: string;
  orangeSecond?: string;
  config: CarConfig;
  owned: string[];
  seen: Milestone[];
}

// ---- life -------------------------------------------------------------------

export interface Deal {
  id: string;
  brand: BrandId;
  /** A week. */
  pay: number;
  weeks: number;
  left: number;
  goal: DealGoal;
  to: number;
  /** Paid once, when the goal is met. */
  bonus: number;
  /** The count when it was signed. */
  from: number;
  done?: true;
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

export interface EventRun {
  k: EventKind;
  split: number;
  w: number;
  team: string;
  place: number;
  /** 0 when he watched from the bench. */
  rating: number;
  through?: boolean;
  /** On a weeknight, beside the weekend's. */
  side?: true;
}

export interface SeasonLine {
  s: number;
  age: number;
  team: string;
  org: string | null;
  ovr: number;
  attrs: Attrs;
  /** His MMR in the queue where he stood highest, `q` (the 3v3 in seasons from before it was kept). */
  mmr: number;
  q?: QueueId;
  rating: number;
  stats: StatLine;
  titles: number;
  best: { kind: EventKind; place: number } | null;
  awards: AwardId[];
  /** Who he ended it with. Absent in seasons from before it was kept. */
  mates?: string[];
}

export type AwardId = "rookie" | "mvp" | "attacker" | "defender" | "dream" | "regionalMvp" | "prospect";

export interface Nominee {
  n: string;
  team: string;
  org: string | null;
  me?: true;
  /** Why he is there: his season's points, his rating, the titles of his team. */
  pts: number;
  rating: number;
  titles: number;
  /** Events of the season he was the MVP of, when any. */
  mvps?: number;
  /** Goals or saves a game, for the best attacker and the best defender. */
  per?: number;
}
export interface GalaAward {
  id: AwardId;
  world: boolean;
  /** Best first: the first one won. */
  list: Nominee[];
}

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

/** A year of the Golden Boost: who won it, and where he came (null: not on the list). */
export interface GoldenYear {
  s: number;
  n: string;
  team: string;
  org: string | null;
  me?: true;
  at: number | null;
}

/** What he is after this season (`engine/player/ambitions.ts`). */
export interface Ambition {
  id: AmbitionId;
  s: number;
  /** His followers when it began. */
  fans: number;
  done?: true;
}

export interface SeasonReview {
  line: SeasonLine;
  delta: number;
  worlds: string;
  worldsRegion: Region;
  traits: TraitId[];
  fromOvr: number;
  gala: GalaAward[];
  /** The world's best of the season, first to last. Absent in a review from before the list. */
  top?: Nominee[];
  /** The three ambitions on the table for the next season. */
  ambitions?: AmbitionId[];
  /** How this season's went. */
  ambition?: { id: AmbitionId; done: boolean; up: number };
}

export type RecordId = "goals" | "saves" | "rating" | "streak" | "prize" | "rank";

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
  mood?: number;
  chem?: number;
  trust?: number;
  fans?: number;
  money?: number;
  /** Something for his setup; one he has already is paid in money. */
  gear?: GearId;
  attr?: Partial<Attrs>;
  /** Practice points for the mechanic he works on. */
  mech?: number;
}

// ---- the chats (PC126) ------------------------------------------------------

export type ChatWho = "friend" | "mate" | "rival";
export interface ChatLine {
  no: number;
  /** Its subject: the words are the copy's. */
  k: string;
  /** The week of the career. */
  w: number;
  p?: Record<string, string | number>;
  /** What he answered. */
  pick?: number;
  /** He wrote first. */
  mine?: true;
}
export interface ChatThread {
  /** "friend", "rival", or the id of the mate. */
  id: string;
  who: ChatWho;
  n: string;
  lines: ChatLine[];
  /** How many of them he has read. */
  read: number;
  /** The last week he wrote to him. */
  wrote?: number;
  /** The rival: the count between them when they last spoke. */
  mark?: string;
}
/** Something he posted (PC137). */
export interface Post {
  /** The week of the career. */
  w: number;
  k: PostId;
  /** 0 quiet, 1 as usual, 2 viral. */
  tier: 0 | 1 | 2;
  fans: number;
  rep: number;
  likes: number;
  p: Record<string, string | number>;
  /** The goal in the clip he posted. */
  clip?: Clip;
  /** The photo he chose; "none": only words. Without it, the one its subject has (PC154). */
  art?: PhotoId | "none";
  /** Not settled yet: "week", or the count with his rival when he posted. */
  open?: string;
  end?: { won: boolean; fans: number; rep: number };
}
/** A goal of his, kept to be posted (PC150): when it was, how, and the score it made. */
export interface Clip {
  /** Seconds played, as in the game's own story. */
  t: number;
  score: [number, number];
  m?: MechId;
  /** Where it was: a queue, or an event with who was on the other side. */
  q?: QueueId;
  k?: EventKind;
  us?: string;
  foe?: string;
}
export type { PostId, ContentKind, ContentTopic };
/** What he can take a picture of. */
export type PhotoId = "cup" | "team" | "rival" | "setup" | "car" | "train";
/** What he wrote under somebody else's post, and what it brought. */
export interface Reply {
  id: string;
  r: 0 | 1;
  fans?: number;
}
/** Something he recorded. */
export interface Reel {
  w: number;
  c: ContentKind;
  t: ContentTopic;
  tier: 0 | 1 | 2;
  money: number;
  fans: number;
  views: number;
  /** Until it is out: the block it comes out in, and what a usual day of it is worth. The figures above are 0 so far. */
  due?: number;
  usual?: { money: number; fans: number; views: number; rep: number };
  /** It came out and he has not looked yet. */
  fresh?: true;
  /** The event it was about, for its cover. */
  run?: { k: EventKind; place: number };
}
/** The pages his friend shows him, one at a time. */
export type GuidePage = "social" | "training" | "ranked" | "calendar" | "garage" | "news" | "rlcs" | "career" | "house" | "clubs" | "money" | "people" | "content";

// ---- idle -------------------------------------------------------------------

/** Why the weeks stopped when he skipped ahead. */
export type SkipStop = "official" | "cup" | "offer" | "meet" | "story" | "deal" | "season" | "chapter" | "limit" | "end";

export interface Snapshot {
  ovr: number;
  attrs: Attrs;
  q: Record<QueueId, number>;
  fans: number;
}
/** What he did of one programme while he was away. */
export interface AwayTraining {
  p: ProgramId;
  min: number;
  g: Partial<Attrs>;
  /** The programme's new level, when it went up. */
  prog?: number;
}
export interface IdleReport {
  /** Real time away, and the part of it he worked. */
  ms: number;
  lived: number;
  before: Snapshot;
  after: Snapshot;
  /** The night on the ladder: the MMR he left with, then after each game (`nightOf` reads the story in it). */
  ranked: { q: QueueId; line: number[]; g: Partial<Attrs>; /** Every queue together, when there was more than one. */ games?: number; won?: number } | null;
  /** His best game, whole: number `no` of the night. */
  best: { no: number; key: string; q: QueueId; game: SessionGame } | null;
  train: AwayTraining[];
  /** Practice points in a mechanic, before and after. */
  mechs: { id: MechId; from: number; to: number; level?: number }[];
  /** Goals of the chapter he reached, and the chapter they opened. */
  goals: string[];
  chapter?: number;
  /** Somebody he met. */
  met?: string;
  news: number[];
}

export type IdleMix = "both" | "train" | "ranked";

/** What he is at by himself while the page is open, and what it has brought so far. */
export type LiveNow =
  | { a: "ranked"; q: QueueId; /** The game's own key: who the search found. */ key?: string; at: number; ms: number; score: [number, number]; ot: boolean; goals: { t: number; s: 0 | 1; n: string }[]; /** Who he is up against, in a 1v1. */ foe?: string }
  | { a: "train"; p: ProgramId; at: number; ms: number };
export interface LiveRun {
  /** Trainings and games started since the first ever: the seed of the next. */
  n: number;
  now: LiveNow | null;
  /** Nobody left him at it: a page nobody touched did, so he does both things (PC117). */
  auto?: true;
  /** Since the page was opened, or the last report. */
  games: number;
  won: number;
  trains: number;
  mmr: Partial<Record<QueueId, number>>;
  g: Partial<Attrs>;
  /** The last games, newest first. */
  last: { q: QueueId; score: [number, number]; mmr: number }[];
}

// ---- the chapters -----------------------------------------------------------

export interface PathState {
  /** The highest chapter reached (1 to 8). It never goes back. */
  ch: number;
  /** Goals reached, of any chapter. */
  done: string[];
  /** The chapter whose opening he has not seen yet. */
  fresh: number | null;
  /** When each chapter opened. */
  at: { n: number; s: number; w: number }[];
}

/** What he answered to the job of manager, once retired: where he works, or that he passed on it. Absent: not yet. */
export type Chair = { k: "manager"; careerId: string; org: string; season: number } | { k: "closed" };

// ---- the save ---------------------------------------------------------------

export type PcPhase = "week" | "session" | "event" | "review" | "retired";

export interface PlayerSave {
  v: 1;
  seed: number;
  createdAt: number;
  /** When it was last written here (ms), strictly increasing, and how many
   *  writes so far: the account copy compares them (v2.4.12). */
  savedAt?: number;
  seq?: number;
  /** Overall on the first day. */
  startOvr: number;
  diff: PcDifficulty;
  phase: PcPhase;
  me: PcPlayer;
  clock: { s: number; w: number; step: number };
  path: PathState;
  plan: WeekPlan;
  /** What he has done once by hand: the routine may do it from then on. */
  known: { act: ActivityId[]; prog: Partial<Record<ProgramId, { n: number; best: number }>> };
  /** How games are shown: which ones, and how each is played on the stage. */
  view: { ranked: WatchId; scrim: WatchId; cup: WatchId; official: WatchId; pace: Record<"ranked" | "scrim" | "cup" | "official", PaceId>; speed: number; replays: boolean; /** The day straight to its result, without playing it. */ auto?: boolean; /** The queues he searches at once. */ queues?: QueueId[]; /** The clock of the ranked scoreboard: 1, 2 or 4 times. */ clock?: number; /** The camera of the 3D stage; behind his own car until he picks another. */ camera?: "player" | "director" | "3d" | "tactical"; /** The last thing that happened when a breaking story was shown to him (`breakingOf`). */ told?: number; /** The highest rank of each queue he has been shown (`rankNews`). */ ranks?: Record<QueueId, number> };
  team: PcTeam | null;
  offers: Offer[];
  contacts: Contact[];
  /** His posts, the newest first; `at`: the week of the last one; `fresh`: one was settled and he has not seen it. */
  /** What he recorded, newest first (PC145). */
  reels?: Reel[];
  social?: { at: number; posts: Post[]; fresh?: true; liked?: string[]; replies?: Reply[]; /** The last week a reply counted. */ said?: number };
  /** The best goal of the last time he scored. */
  clip?: Clip;
  /** The best goals of the last times, newest first (PC154). */
  clips?: Clip[];
  chats?: ChatThread[];
  /** The last line's number. */
  chatNo?: number;
  /** When each subject was last talked about, by person. */
  said?: Record<string, number>;
  /** His friend showing him around: the pages open so far, the ones he has not seen, and the lessons given. Absent: every page is open. */
  guide?: { open: GuidePage[]; fresh: GuidePage[]; done: string[]; at: number };
  /** The tournaments kept with their bracket, the newest first (PC132). */
  shows?: Show[];
  /** The Major or the Worlds played without him that he has not looked at. */
  watch?: string;
  /** The week whose 1v1 or 2v2 cup he let go. */
  sideOff?: number;
  meet: Meet | null;
  /** He said "not now": the week the idea comes back. */
  meetAgain?: number;
  /** The next window's calls are warmer (he asked to leave). */
  wantsOut: boolean;
  scene: Scene;
  /** RLCS points of every team, this split and this season. */
  /** `mvps`: events of the season somebody was the MVP of, by name: Regionals of his region, then Majors and Worlds. */
  table: { split: Record<string, number>; season: Record<string, number>; mvps?: Record<string, [number, number]> };
  /** Teams through the last Open Qualifier, by region. */
  quali: Partial<Record<Region, string[]>>;
  /** Points of the amateur scene. */
  prospect: number;
  event: EventState | null;
  series: SeriesState | null;
  seriesLog: SeriesLine[];
  report: EventReport | null;
  /** Every event of the season so far, oldest first. Absent in saves from before it was kept. */
  runs?: EventRun[];
  /** What the event under way has taught so far. */
  eventGrowth: Partial<Attrs>;
  /** Goals against in it, to say what to train next. */
  eventConceded: number;
  session: SessionState | null;
  /** How he was when he sat down for it. */
  sessionFrom: { peak: number; mmr: number; /** The MMR of every queue then (2.4.0-rc.20). */ all?: Record<QueueId, number>; ovr: number; attrs: Attrs } | null;
  done: BlockDone | null;
  /** This week's blocks so far, and the last whole week's. */
  log: BlockLog[];
  lastLog: BlockLog[];
  news: NewsItem[];
  /** The newsroom's own notes, newest first (`wire.ts`). Absent until something happens. */
  wire?: WireItem[];
  /** What the newsroom holds for a later week, and whether it has told that Worlds is off (`press.ts`). */
  press?: { wait: { w: number; k: WireKind; p: WireItem["p"]; refs: WireRef[] }[]; off?: true };
  nextNews: number;
  readNews: number;
  ledger: MoneyLine[];
  story: { pending: StoryPending | null; seen: Record<string, number>; cd: number; last: StoryResult | null };
  rival: { id: string; name: string; w: number; l: number };
  /** Who called him to play, and the team he joined later. Not in careers from before PC84. */
  friend?: { id: string; name: string; team?: string; w: number; l: number; /** A conversation he has not had yet (PC91). */ talk?: TalkId; /** What he told him he wants: to go pro, to play together, to beat him. */ aim?: number; /** Knows of his first club. */ told?: true };
  /** His inbox, the newest first (PC90). */
  mail?: Mail[];
  /** A team wants to see him play. */
  invite?: TrialTeam | null;
  /** `open`: they are still thinking, and answer by email (PC99). */
  trials?: (TrialTeam & { rating: number; liked: boolean; w: number; open?: true })[];
  gear: Record<GearId, number>;
  garage: Garage;
  lux: LuxId[];
  staff: StaffId[];
  deals: { offers: Deal[]; live: Deal[] };
  biz: Partial<Record<BizId, number>>;
  /** The special card he takes inspiration from. */
  mentor: string | null;
  scouts: { dream: string | null; tryAt: number; got?: true };
  /** Week number of the last bootcamp. */
  campAt: number;
  /** Has played a Regional for a club; has been up for an RLCS award. */
  proRegional: boolean;
  nominated: boolean;
  golden?: GoldenYear[];
  /** The nominees for the Golden Boost of season `s`, by name; `ME` for him. Announced before Worlds. */
  shortlist?: { s: number; names: string[] };
  ambition?: Ambition | null;
  /** Legacy points of the ambitions met. */
  drive?: number;
  /** A contract that starts when he turns fifteen. */
  promise?: Offer | null;
  season: StatLine;
  career: StatLine;
  titles: Title[];
  best: { kind: EventKind; place: number } | null;
  seasonBest: { kind: EventKind; place: number } | null;
  /** Best place ever by kind of event. */
  bests: Partial<Record<EventKind, number>>;
  records: Partial<Record<RecordId, { v: number; s: number; w: number; ref?: string }>>;
  /** Overall by week of the career, for the chart. */
  curve: [number, number][];
  history: SeasonLine[];
  cards: CareerCard[];
  review: SeasonReview | null;
  /** Champions of the season so far (key → team). */
  champions: { k: EventKind; split: number; r: Region | null; n: string; ref: string }[];
  worldsWinners: { s: number; n: string; ref: string }[];
  tally: Tally;
  asks: Asks | null;
  /**
   * The time away: what he does in it, and how much of an absence's worth was left
   * at week `w` (absent: all of it). `boost`: blocks of practice worth double.
   */
  idle: { on: boolean; anchor: number; report: IdleReport | null; boost: number; mix: IdleMix; /** The one training he repeats; null: all he knows, in turn. */ p: ProgramId | null; /** The queues he plays, in turn. */ qs?: QueueId[]; /** What `qs` replaced: written for the versions up to 2.4.11 only. */ q: QueueId; all?: boolean; left?: { w: number; v: number }; live?: LiveRun };
  /** 2: each queue has its own ladder (PC55). 3: no fans from the low ranks (PC65). Absent in saves from before both. */
  ladder?: 2 | 3;
  retired: { s: number; w: number; age: number } | null;
  chair?: Chair;
}

export type TallyId = "team" | "train" | "seriesWon" | "series" | "ratingSum" | "games" | "mech" | "top8" | "goals" | "saves" | "assists" | "content" | "cups" | "officials" | "clubs" | "asks";
export type Tally = Partial<Record<TallyId, number>>;

export interface Ask {
  k: AskKind;
  to: number;
  done?: true;
}
/** What the coach asks for in a stretch of the season. */
export interface Asks {
  key: string;
  list: Ask[];
  base: Tally;
  all?: true;
}
