/**
 * The garage's items and its engine, as the game sees them (the lab is
 * `rocket-draft-garage`; its bundle is in `public/garage/`, loaded by
 * `engine.ts`). Plain data and types: no three.js, no React.
 *
 * Ids are part of the player's save and of the bundle: never rename one, only add.
 */

export const CAR_IDS = ["octane", "fennec", "dominus"] as const;
export const FINISH_IDS = ["gloss", "matte", "metallic", "pearl"] as const;
export const DECAL_IDS = [
  "clean", "rocketdraft", "stripes", "hardline", "esports_split", "ombre", "halftone", "hazard", "camo", "splinter", "tide",
  "contour", "yorebands", "flames", "glitch", "scales", "tiger", "dune_racer", "shisa", "huntress", "nebula",
] as const;
/** Decals any team can wear, drawn with its own crest, colours and letters. */
export const CLUB_DECAL_IDS = [
  "club:sash", "club:hoops", "club:halves", "club:pennant", "club:emblem", "club:monogram",
  "club:letters", "club:shards", "club:checker", "club:tracer", "club:rays", "club:crown",
] as const;
/** The real teams with a decal of their own, by the game's org id: who plays RLCS 2027, then the past. */
export const ORGS_NOW = [
  "karmine-corp", "team-vitality", "gentle-mates-alpine", "ninjas-in-pyjamas", "geekay-esports", "manchester-city-esports", "team-heretics",
  "all-gamers-global", "nrg-esports", "spacestation-gaming", "gen-g-mobil1-racing", "shopify-rebellion", "faze-clan", "fut-esports-na", "m80",
  "furia", "mibr", "team-falcons", "twisted-minds", "pwr", "wildcard", "wolves-esports",
] as const;
export const ORGS_PAST = [
  "team-bds", "g2-esports", "dignitas", "cloud9", "tsm", "team-secret", "complexity-gaming", "oxygen-esports", "moist-esports", "version1", "team-liquid",
  "endpoint-cex", "optic-gaming", "rogue", "ghost-gaming", "evil-geniuses", "team-envy", "psg-esports", "fc-barcelona", "kru-esports", "elevate",
  "pioneers-oce", "ground-zero-gaming", "renegades", "chiefs-esports-club", "gale-force-esports", "northern-gaming", "flipsid3-tactics", "ibuypower",
] as const;
export const WHEEL_IDS = [
  "stock", "star", "blade", "mesh", "gear", "trident", "turbine", "aero", "wire", "web", "vinyl", "petal", "striker", "hive", "orbit", "shuriken", "reactor", "halo", "alpha",
] as const;
export const BOOST_IDS = [
  "flame", "sparks", "vapor", "fizz", "paint", "voxel", "hexa", "frost", "blossom", "cards", "binary", "plasma", "thunder", "stardust", "prism", "glitch", "magma",
  "aqua", "teal", "ion", "encore", "ultraviolet", "alpha",
] as const;
export const GOAL_IDS = [
  "fireball", "confetti", "splash", "shockwave", "fireworks", "arcade", "bloom", "hexdome", "meteor", "bassdrop", "storm", "twister", "glacier", "portal", "singularity",
  "draft", "walkout", "dragons", "champions",
] as const;

export type CarId = (typeof CAR_IDS)[number];
export type FinishId = (typeof FINISH_IDS)[number];
export type PlainDecalId = (typeof DECAL_IDS)[number];
export type ClubDecalId = (typeof CLUB_DECAL_IDS)[number];
export type OrgDecalId = `org:${(typeof ORGS_NOW)[number] | (typeof ORGS_PAST)[number]}`;
export type DecalId = PlainDecalId | ClubDecalId | OrgDecalId;
export type WheelId = (typeof WHEEL_IDS)[number];
export type BoostId = (typeof BOOST_IDS)[number];
export type GoalId = (typeof GOAL_IDS)[number];

const orgDecals = (ids: readonly string[]) => ids.map((id) => `org:${id}` as OrgDecalId);
export const ORG_DECALS_NOW = orgDecals(ORGS_NOW);
export const ORG_DECALS_PAST = orgDecals(ORGS_PAST);
export const ALL_DECAL_IDS: readonly DecalId[] = [...DECAL_IDS, ...ORG_DECALS_NOW, ...ORG_DECALS_PAST, ...CLUB_DECAL_IDS];
/** A team's decal covers the whole car in that team's colours: the paint under it does not show. */
export const isTeamDecal = (id: DecalId): boolean => id.includes(":");

/** They always keep their own colour. */
export const LEGENDARY: ReadonlySet<string> = new Set(["alpha", "ultraviolet", "aqua", "teal"]);

/** The paints: six shades of eleven hues, light to dark, then the neutrals. */
export const PAINTS = [
  "#ffb3ab", "#ffc7a3", "#ffdda0", "#fff0a3", "#a7f3c6", "#99f0e4", "#a5e8ff", "#a9c8ff", "#bdbcff", "#d5bfff", "#ffb8cf",
  "#ff7a70", "#ff9a5c", "#ffc04d", "#ffe14d", "#4ade80", "#2dd4bf", "#38bdf8", "#6ea0ff", "#8b87ff", "#b18cff", "#ff7fac",
  "#ef3030", "#ff6a1a", "#ffa51f", "#f9c80e", "#17b26a", "#12b8ac", "#0ea5e9", "#2f6bff", "#5b4bff", "#8b45f5", "#ec3f83",
  "#b81d24", "#c94a0c", "#c9780c", "#c99a06", "#0d8050", "#0c8079", "#0a6fae", "#1d4ed8", "#3f2fd0", "#6a26cf", "#b51f5e",
  "#6b1018", "#7d2c08", "#7a4606", "#7a5c05", "#0a4a34", "#0b4a4c", "#0b3f66", "#152f86", "#241a80", "#3f1780", "#6e1039",
  "#ffffff", "#f3efe6", "#aeb8c4", "#5b6577", "#2a3345", "#0e1525", "#e8cdb0", "#c99a6b", "#a5693a", "#774624", "#45281a",
] as const;

/** The body's paints on each side of the pitch, as the garage's repository has them: the cold ones for blue, the warm ones for orange. Six hues a row, light to dark. */
export const SIDE_PAINTS = {
  blue: [
    "#a7f3c6", "#99f0e4", "#a5e8ff", "#a9c8ff", "#bdbcff", "#d5bfff",
    "#4ade80", "#2dd4bf", "#38bdf8", "#6ea0ff", "#8b87ff", "#b18cff",
    "#17b26a", "#12b8ac", "#0ea5e9", "#2f6bff", "#5b4bff", "#8b45f5",
    "#0d8050", "#0c8079", "#0a6fae", "#1d4ed8", "#3f2fd0", "#6a26cf",
    "#0a4a34", "#0b4a4c", "#0b3f66", "#152f86", "#241a80", "#3f1780",
  ],
  orange: [
    "#fff0a3", "#ffdda0", "#ffc7a3", "#ffb3ab", "#ffb8cf", "#e8cdb0",
    "#ffe14d", "#ffc04d", "#ff9a5c", "#ff7a70", "#ff7fac", "#c99a6b",
    "#f9c80e", "#ffa51f", "#ff6a1a", "#ef3030", "#ec3f83", "#a5693a",
    "#c99a06", "#c9780c", "#c94a0c", "#b81d24", "#b51f5e", "#774624",
    "#7a5c05", "#7a4606", "#7d2c08", "#6b1018", "#6e1039", "#45281a",
  ],
} as const satisfies Record<"blue" | "orange", readonly (typeof PAINTS)[number][]>;

/** The car, as saved: one look, in every place he is seen. */
export interface CarConfig {
  car: CarId;
  /** Body and decal, each one of the paints. */
  primary: string;
  secondary: string;
  finish: FinishId;
  decal: DecalId;
  wheels: WheelId;
  /** Null: the item's own colour. */
  wheelColor: string | null;
  boost: BoostId;
  boostColor: string | null;
  goal: GoalId;
  goalColor: string | null;
}

/** Whose crest a club decal carries: a real org (its logo) or a drawn one ("shape[:symbol[:pattern]]"). */
export interface ClubMark {
  org?: string;
  crest?: string;
  colors: { primary: string; secondary: string; tertiary?: string };
  tag: string;
}

/** The decal a team wears: its own if it has one, else a club decal, always the same for the same ref (the lab's rule). */
export function decalOfTeam(ref: string): DecalId {
  const own = `org:${ref}` as DecalId;
  if (ALL_DECAL_IDS.includes(own)) return own;
  let h = 0x811c9dc5;
  for (let i = 0; i < ref.length; i++) h = Math.imul(h ^ ref.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  return CLUB_DECAL_IDS[((h ^ (h >>> 13)) >>> 0) % CLUB_DECAL_IDS.length];
}

// ---- the bundle's public contract (`src/config.ts` of the lab) ----------------

export interface CarLook extends CarConfig {
  /** The colour of the turntable's ring. */
  team: "blue" | "orange";
  club: ClubMark | null;
}
export type ViewId = "hero" | "paint" | "decal" | "wheels" | "boost" | "goal";
export type Thumb = { kind: "car"; id: CarId } | { kind: "finish"; id: FinishId } | { kind: "decal"; id: DecalId } | { kind: "wheels"; id: WheelId } | { kind: "boost"; id: BoostId } | { kind: "goal"; id: GoalId };
export type Spin = "turn" | "sway" | null;

export interface GarageOptions {
  look: CarLook;
  modelUrl: (name: CarId | "ball") => string;
  logoUrl: (org: string) => string | null;
  reducedMotion?: boolean;
  /** Phones: smaller paint, fewer pixels, no reflection. */
  lite?: boolean;
  maxDpr?: number;
  /** Only the car and its shadow, on a transparent canvas. */
  bare?: boolean;
  spin?: Spin;
  wheelZoom?: boolean;
  /** Null: transparent. */
  thumbBackground?: string | null;
  onReady?: () => void;
  onError?: (e: Error) => void;
}
export interface GarageHandle {
  setLook(look: CarLook): void;
  setView(view: ViewId): void;
  setSpin(spin: Spin): void;
  setReducedMotion(on: boolean): void;
  /** Queued, one a frame. */
  thumb(target: HTMLCanvasElement, thumb: Thumb, done?: () => void): void;
  still(look: CarLook): Promise<HTMLCanvasElement>;
  /** Move time on by hand and draw at once; the canvas is read in the same task. */
  advance(seconds: number): HTMLCanvasElement;
  dispose(): void;
}
export type CreateGarage = (host: HTMLElement, options: GarageOptions) => GarageHandle;
export type PaintSkin = (look: CarLook, options: { size?: number; logoUrl: GarageOptions["logoUrl"] }) => Promise<HTMLCanvasElement>;
