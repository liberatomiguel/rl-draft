/**
 * Image URL helpers for the static art in public/ (org logos, special-card
 * photos, rank emblems, flags).
 *
 * PRODUCTION (`next build`, NODE_ENV === "production"): URLs point at the WebP
 * variants made by scripts/build-images.mjs (runs as `prebuild`) —
 * `/img/<kind>/<name>.<hash>[.<w>].webp`, served with a 1-year immutable cache.
 * The hash covers the source PNG bytes plus that category's encoder settings,
 * so a replaced PNG or a re-tuned encode gets a new URL.
 * Only assets listed in src/generated/asset-manifest.json exist; anything else
 * returns `null` so the caller renders its fallback WITHOUT a network request
 * (a static host answers a miss with the whole 404 page). The generated widths
 * also come from the manifest (single source of truth: build-images.mjs), and
 * scripts/postexport.mjs fails the build if any URL built here — every
 * manifest entry × width — is missing from out/img/. Keep the URL formats
 * below and checkGeneratedImages() in postexport.mjs in sync.
 *
 * DEV / TEST (anything else): the raw source PNG paths, and every asset is
 * treated as present — drop a PNG into public/, refresh, it shows (the
 * component's onError fallback still covers files that don't exist).
 */

import type { PageLocale } from "@/lib/locale";
import bannerAnimList from "@/generated/banner-anim.json";
import manifestJson from "@/generated/asset-manifest.json";

/**
 * Captures of Road to Worlds for its landing page (v2.0.21): 1600 × 1000 WebP
 * plus 900 and 640 px variants, in public/landing/. Taken at 2x from a static export
 * with a generated save (careerPerfFixtures.probe.test.ts). v2.1.2 (#313): the
 * redrawn screens, from a takeover save, by `scripts/capture-career-shots.mjs`.
 * v2.2.7 (#376): the match viewer's stage (`viewer-*`, 1600 × 900, the stage's
 * own 16:9), by `scripts/capture-viewer-shots.mjs`.
 */
export type CareerViewerShotId = "viewer-goal" | "viewer-play" | "viewer-replay" | "viewer-end";
export type CareerShotId = "takeover" | "board" | "hq" | "found" | "matchday" | "calendar" | "market" | "finances" | CareerViewerShotId | PlayerShotId;
/** v2.4 (#452): the Player Career's captures (scripts/capture-player-shots.mjs). */
export type PlayerShotId = "player-home" | "player-ranked" | "player-training" | "player-match" | "player-offer" | "player-legacy";
export const CAREER_SHOT_SIZE = { width: 1600, height: 1000 } as const;
/** The match stage as a career plays it, wider than 16:9 (the Player Career landing's hero). */
export const PLAYER_STAGE_SHOT_SIZE = { width: 1600, height: 730 } as const;
export const CAREER_VIEWER_SHOT_SIZE = { width: 1600, height: 900 } as const;
export function careerShotSize(id: CareerShotId): { width: number; height: number } {
  return id.startsWith("viewer-") ? CAREER_VIEWER_SHOT_SIZE : id === "player-match" ? PLAYER_STAGE_SHOT_SIZE : CAREER_SHOT_SIZE;
}
export function careerShotSrc(id: CareerShotId): { src: string; srcSet: string } {
  return {
    src: `/landing/career-${id}.webp`,
    srcSet: `/landing/career-${id}-640.webp 640w, /landing/career-${id}-900.webp 900w, /landing/career-${id}.webp 1600w`,
  };
}

/**
 * The career landing's share image (v2.0.33), Open Graph and X card, one per
 * language: 1200 × 630 JPEG in public/landing/, made by
 * scripts/build-og-career.mjs from the HQ capture.
 */
export const CAREER_SHARE_SIZE = { width: 1200, height: 630 } as const;
export function careerShareSrc(locale: PageLocale): string {
  return `/landing/career-share-${locale}.jpg`;
}
/** v2.4 (#452): the Player Career landing's, from the same script. */
export function playerShareSrc(locale: PageLocale): string {
  return `/landing/player-share-${locale}.jpg`;
}

/**
 * v2.3.0: the career setup's match-view previews, one per way to follow a
 * series: a short muted MP4 (H.264) and its first frame as the poster (JPEG),
 * in public/career/match-view/, recorded by scripts/record-match-view-clips.mjs.
 * Null for a view without a clip: its tile shows its icon instead.
 * assets.test.ts fails if a listed clip or poster is missing.
 */
export const MATCH_VIEW_CLIPS: ReadonlySet<string> = new Set<string>(["off", "highlights", "full"]);
export function matchViewClipSrc(view: "off" | "highlights" | "full"): { video: string; poster: string } | null {
  if (!MATCH_VIEW_CLIPS.has(view)) return null;
  return { video: `/career/match-view/${view}.mp4`, poster: `/career/match-view/${view}.jpg` };
}

/** v2.1: the friend duel's share image (Open Graph and the X card), made by scripts/build-og-duel.mjs. */
export function duelShareSrc(): string {
  return "/landing/duel-share.jpg";
}

type AssetManifest = {
  /** Generated widths per category — ascending, unique (build-images.mjs checks). */
  widths: { orgs: readonly number[]; specials: readonly number[]; badges?: readonly number[]; banners?: readonly number[] };
  /** Lowercase ISO codes with a /flags/<code>.png file (also the sprite's order). */
  flags: string[];
  /** rc.32: the flag sprite — every flag in one PNG (build-images FLAG_SPRITE):
   *  `cell` and `gutter` in source px, `density` source px per CSS px. */
  flagSprite?: { hash: string; cell: number[]; gutter: number; density: number };
  /** Codes with a /flags/world/<code>.png: the countries no player of the dataset comes from. */
  flagsWorld?: string[];
  /** "<orgId>" or "<orgId>@<era>" → source hash. */
  orgs: Record<string, string>;
  /** Special-card id → source hash. */
  specials: Record<string, string>;
  /** "menu/<rankId>" | "profile/<rankId>" → source hash. */
  ranks: Record<string, string>;
  /** rc.9: badge art key → source hash (pre-rendered WebP of public/badges/*.svg). */
  badges?: Record<string, string>;
  /** rc.11: badge art key → hash of its pre-blurred gold silhouette (legendary glow). */
  badgeGlows?: Record<string, string>;
  /** rc.21: badge art key → [dx, dy] (fraction of the box) that re-centres its visual weight. */
  badgeShifts?: Record<string, number[]>;
  /** rc.21: banner art key → source hash (pre-rendered WebP of public/banners/*.svg). */
  banners?: Record<string, string>;
  /** rc.36 (UX-03): news partner id → source hash (WebP of public/partners/<id>.png); absent until art exists. */
  partners?: Record<string, string>;
};

const manifest = manifestJson as AssetManifest;
const IS_PROD = process.env.NODE_ENV === "production";
const FLAGS = new Set(manifest.flags);
const WORLD = new Set(manifest.flagsWorld ?? []);
const FLAG_INDEX = new Map(manifest.flags.map((cc, i) => [cc, i]));

/** Widths generated per org logo (fit inside a w×w box), ascending — from the
 *  manifest (currently 96, 128, 192, 264). Change them in scripts/build-images.mjs only. */
export const ORG_LOGO_WIDTHS: readonly number[] = manifest.widths.orgs;
/** Widths generated per special-card photo, ascending — from the manifest
 *  (currently 256, 512). Change them in scripts/build-images.mjs only. */
export const SPECIAL_PHOTO_WIDTHS: readonly number[] = manifest.widths.specials;

/** Logos are picked for 3× density: a variant serves CSS sizes up to width / 3
 *  (96 → ≤ 32 CSS px; 128 → 42; 192 → 64; 264 → the xl logo at 88). Not a gameplay value. */
const ORG_LOGO_DENSITY = 3;

export type RankVariant = "menu" | "profile";

const hashFor = (table: Record<string, string>, key: string): string | undefined =>
  Object.hasOwn(table, key) ? table[key] : undefined;

/** Smallest generated width ≥ `needPx`, else the largest one (`widths` ascending). */
function pickWidth(widths: readonly number[], needPx: number): number {
  for (const w of widths) if (w >= needPx) return w;
  return widths[widths.length - 1];
}

/** Path-segment encoding for generated URLs. Era keys contain "@", and
 *  Cloudflare's asset server answers a raw "@" with a 307 to the "%40" form —
 *  requesting the encoded form directly saves that extra round trip. */
const seg = encodeURIComponent;

/**
 * Flag image for a country code (case-insensitive), or `null` when there is no
 * file — e.g. region codes (NA, EU, …) → caller renders the text chip.
 */
export function flagSrc(code: string): string | null {
  const cc = code.toLowerCase();
  if (WORLD.has(cc)) return `/flags/world/${cc}.png`;
  if (!IS_PROD) return `/flags/${cc}.png`;
  return FLAGS.has(cc) ? `/flags/${cc}.png` : null;
}

/** Where one flag sits in the flag sprite, in CSS px: the sprite image is
 *  `width` × `height` and is drawn at (-left, -top) inside the flag's box. */
export type FlagSpriteCell = { src: string; left: number; top: number; width: number; height: number };

/**
 * rc.32 (WEB-02, DESIGN-DECISIONS #149): the flag as a cell of the one flag
 * sprite (`/img/flags/flags.<hash>.png`, made by build-images, 1-year
 * immutable), so every flag on a page costs the same single request. The cell
 * is CountryChip's 18 × 12 CSS px box (FLAG_SPRITE in build-images.mjs).
 * `null` outside production (dev shows the raw PNGs: flagSrc), without a
 * sprite in the manifest, or for a code with no flag (region codes → the text
 * chip, no request).
 */
export function flagSprite(code: string): FlagSpriteCell | null {
  const sprite = manifest.flagSprite;
  if (!IS_PROD || !sprite) return null;
  const i = FLAG_INDEX.get(code.toLowerCase());
  if (i === undefined) return null;
  const pitch = sprite.cell[0] + 2 * sprite.gutter;
  return {
    src: `/img/flags/flags.${sprite.hash}.png`,
    left: (i * pitch + sprite.gutter) / sprite.density,
    top: sprite.gutter / sprite.density,
    width: (FLAG_INDEX.size * pitch) / sprite.density,
    height: (sprite.cell[1] + 2 * sprite.gutter) / sprite.density,
  };
}

/**
 * rc.32 (WEB-02, #149): the widest variant of each logo key that has LOADED in
 * this tab. orgLogoSrc answers it whenever it covers the requested size, so a
 * logo shown small after it was shown large (the drafted org's offer at 72 CSS
 * px, then the roster and the bracket at 16–24) costs no second request: the
 * browser already holds the file. Filled by `noteOrgLogoLoaded` (TeamLogo's
 * onLoad), so it is empty on the server and during hydration, and the static
 * HTML never depends on it.
 */
const loadedOrgWidth = new Map<string, number>();
const ORG_LOGO_URL = /^\/img\/orgs\/(.+)\.[0-9a-f]+\.(\d+)\.webp$/;

/** Records a logo URL (from orgLogoSrc) that finished loading. */
export function noteOrgLogoLoaded(src: string): void {
  const m = ORG_LOGO_URL.exec(src);
  if (!m) return;
  const key = decodeURIComponent(m[1]);
  const width = Number(m[2]);
  if (width > (loadedOrgWidth.get(key) ?? 0)) loadedOrgWidth.set(key, width);
}

/**
 * Org logo for `key` ("<orgId>" or the era variant "<orgId>@<era>") rendered at
 * `displayPx` CSS px (the larger side of its box). Picks the smallest variant
 * that covers it at 3× density — widths 96 / 128 / 192 / 264 serve up to 32, 42, 64
 * and 88 CSS px (larger sizes also get the biggest variant). A wider variant that has already loaded in this tab is
 * reused instead (rc.32, `noteOrgLogoLoaded`). `null` = no logo file →
 * try the next source in the chain / render the monogram.
 */
export function orgLogoSrc(key: string, displayPx: number): string | null {
  if (!IS_PROD) return `/orgs/${key}.png`;
  const hash = hashFor(manifest.orgs, key);
  if (!hash) return null;
  const need = pickWidth(ORG_LOGO_WIDTHS, displayPx * ORG_LOGO_DENSITY);
  // A wider variant already in the browser's cache serves this size too.
  const loaded = loadedOrgWidth.get(key) ?? 0;
  const w = loaded > need && ORG_LOGO_WIDTHS.includes(loaded) ? loaded : need;
  return `/img/orgs/${seg(key)}.${hash}.${w}.webp`;
}

/** True when the org has a logo of its own (not the shared Octane), in every build. */
export function hasOrgLogo(id: string): boolean {
  return hashFor(manifest.orgs, id) !== undefined;
}

/** True when special card `id` has a photo (always true outside production). */
export function hasSpecialPhoto(id: string): boolean {
  return !IS_PROD || hashFor(manifest.specials, id) !== undefined;
}

/**
 * Special-card photo for `id` at a requested pixel `width`: the smallest
 * generated variant ≥ width, else the largest — with widths 256 / 512: the
 * 256 px variant when width ≤ 256, otherwise the 512 px one. `null` = no photo.
 */
export function specialPhotoSrc(id: string, width: number): string | null {
  if (!IS_PROD) return `/cards/specials/${id}.png`;
  const hash = hashFor(manifest.specials, id);
  if (!hash) return null;
  const w = pickWidth(SPECIAL_PHOTO_WIDTHS, width);
  return `/img/specials/${seg(id)}.${hash}.${w}.webp`;
}

/**
 * rc.36 (UX-03, R87): a news partner's logo (`public/partners/<id>.png` — the
 * 50/50 desk's, once the partner sends it), or `null` when the art is not in
 * the build: the caller renders its styled fallback, never a stand-in drawn
 * after the partner's real mark. PRODUCTION: the WebP build-images makes
 * (`/img/partners/<id>.<hash>.webp`, fitted inside 192 px); DEV / TEST: the
 * source PNG (the component's onError fallback covers a missing file).
 */
export function partnerLogoSrc(id: string): string | null {
  if (!IS_PROD) return `/partners/${seg(id)}.png`;
  const hash = hashFor(manifest.partners ?? {}, id);
  return hash ? `/img/partners/${seg(id)}.${hash}.webp` : null;
}

/** Rank emblem art for one of the two art sets, or `null` when missing. */
export function rankSrc(variant: RankVariant, rankId: string): string | null {
  if (!IS_PROD) return `/ranks/${variant}/${rankId}.png`;
  const hash = hashFor(manifest.ranks, `${variant}/${rankId}`);
  return hash ? `/img/ranks/${variant}/${seg(rankId)}.${hash}.webp` : null;
}

/** Badge raster widths (manifest `widths.badges`, set in build-images.mjs). */
const BADGE_WIDTHS: readonly number[] = manifest.widths.badges ?? [];
/** Badges are picked for 2× density (a step under logos: they are art, not text). */
const BADGE_DENSITY = 2;

/**
 * Badge art for a display size. PRODUCTION (rc.9): the pre-rendered WebP
 * (`/img/badges/<art>.<hash>.<w>.webp`, 1-year immutable) — the source SVGs
 * carry 3–4 blur filters each and rasterising them in the browser froze the
 * leaderboard. DEV / TEST: the source SVG (`public/badges/<art>.svg`, written
 * by `npm run build:badges`). Every catalog art key exists (the build script
 * and `cosmetics.test.ts` check it), so this never returns null.
 */
/**
 * rc.11: the legendary glow — the art's silhouette in gold, blurred at build
 * time (build-images), padded so the image box is 1 + 2 × BADGE_GLOW_PAD of
 * the badge. Same path in dev (public/img exists after any build:images);
 * `null` when not generated, and the badge simply shows no glow.
 */
export const BADGE_GLOW_PAD = 84 / 224;
export function badgeGlowSrc(art: string): string | null {
  const hash = hashFor(manifest.badgeGlows ?? {}, art);
  return hash ? `/img/badges/${seg(art)}.${hash}.glow.webp` : null;
}

/** The offset that centres the opaque artwork bounds, excluding faint halos
 *  (measured by build-images; `null` when the art is already balanced). */
export function badgeShift(art: string): [number, number] | null {
  const v = manifest.badgeShifts?.[art];
  return v && v.length === 2 ? [v[0], v[1]] : null;
}

const BANNER_ANIM = new Set<string>(bannerAnimList as string[]);
/** Banner raster widths (manifest `widths.banners`, set in build-images.mjs). */
const BANNER_WIDTHS: readonly number[] = manifest.widths.banners ?? [];

/**
 * Banner art for a display width (rc.21). PRODUCTION: the pre-rendered WebP
 * (`/img/banners/<art>.<hash>.<w>.webp`) — the source SVGs carry turbulence,
 * blur and displacement filters that must never run in the browser. DEV /
 * TEST: the source SVG (`public/banners/<art>.svg`, written by
 * `npm run build:banners`). Every catalog art key exists (the build script and
 * `cosmetics.test.ts` check it), so this never returns null.
 */
export function bannerArtSrc(art: string, displayPx = 1240): string {
  const hash = IS_PROD && BANNER_WIDTHS.length ? hashFor(manifest.banners ?? {}, art) : undefined;
  if (!hash) return `/banners/${seg(art)}.svg`;
  const w = pickWidth(BANNER_WIDTHS, displayPx * 2);
  return `/img/banners/${seg(art)}.${hash}.${w}.webp`;
}

/** rc.23: the hero's animated overlay — the design file's animated elements
 *  only, no filters (build-banners `<art>.anim.svg`); null for a still banner. */
export function bannerAnimSrc(art: string): string | null {
  return BANNER_ANIM.has(art) ? `/banners/${seg(art)}.anim.svg` : null;
}

/** Rasterised background without the moving shapes; paired with the overlay. */
export function bannerMotionArtSrc(art: string, displayPx = 1240): string | null {
  return BANNER_ANIM.has(art) ? bannerArtSrc(`${art}.base`, displayPx) : null;
}

/** Static transparent texture: CSS transforms/opacity provide runtime motion. */
export function bannerMotionLayerSrc(art: string, displayPx = 1240): string | null {
  return BANNER_ANIM.has(art) ? bannerArtSrc(`${art}.motion`, displayPx) : null;
}

export function hasBadgeArt(art: string): boolean {
  return hashFor(manifest.badges ?? {}, art) !== undefined;
}

export function badgeArtSrc(art: string, displayPx = 64): string {
  const hash = IS_PROD && BADGE_WIDTHS.length ? hashFor(manifest.badges ?? {}, art) : undefined;
  if (!hash) return `/badges/${seg(art)}.svg`;
  const w = pickWidth(BADGE_WIDTHS, displayPx * BADGE_DENSITY);
  return `/img/badges/${seg(art)}.${hash}.${w}.webp`;
}
