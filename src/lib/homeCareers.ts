/**
 * The careers the Home can go on with, read straight from the two saved keys:
 * the stores bring the dataset and the engine, which the Home stays off (#60).
 * Read only. A save this cannot read is left out, never repaired here.
 */

import { FEATURES } from "@/config/balance";
import { dateOfDay, seasonLabelFor } from "@/engine/career/calendar";
import type { CareerSave } from "@/engine/career/types";
import { seasonLabel } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { bestQueue, modernMmr, rankView } from "@/engine/player/ranked";
import type { Attrs, PlayerSave } from "@/engine/player/types";
import { CAREER_KEY, PLAYER_KEY, storedText } from "./homeCareerKeys";

export interface HomeClubCareer {
  kind: "club";
  slot: number;
  playedAt: number;
  orgName: string;
  identity: Pick<CareerSave["identity"], "crestId" | "colors" | "abbrev" | "realOrgRef">;
  season: string;
  date: { y: number; m: number; d: number };
  balance: number;
  reputation: number;
  titles: number;
  starters: { name: string; overall: number; country: string | null }[];
}

export interface HomePlayerCareer {
  kind: "player";
  slot: number;
  playedAt: number;
  name: string;
  overall: number;
  season: string;
  team: string | null;
  /** The club he plays for, whose colour he takes. */
  org: string | null;
  country: string;
  color: string;
  attrs: Attrs;
  fans: number;
  titles: number;
  /** His best queue. `progress` is 0..1 to the next division. */
  rank: { id: string; mmr: number; progress: number; next: number | null };
}

export type HomeCareerInfo = HomeClubCareer | HomePlayerCareer;

function clubOf(save: CareerSave, slot: number): HomeClubCareer | null {
  if (save.phase === "ended" || (save.end?.ended && !save.end.infinite)) return null;
  const { identity, clock } = save;
  const { y, m, d } = dateOfDay(clock.seasonIndex, clock.day, save);
  return {
    kind: "club",
    slot,
    playedAt: save.lastPlayedAt ?? 0,
    orgName: identity.orgName,
    identity: { crestId: identity.crestId, colors: identity.colors, abbrev: identity.abbrev, realOrgRef: identity.realOrgRef },
    season: seasonLabelFor(clock.seasonIndex),
    date: { y, m, d },
    balance: save.finances.balance,
    reputation: Math.round(save.reputation),
    titles: save.stats.titlesT3 + save.stats.titlesT2 + save.stats.titlesRegional + save.stats.titlesMajor + save.stats.titlesWorlds,
    starters: save.starterIds.flatMap((id) => {
      const p = save.squad.find((x) => x.id === id);
      return p ? [{ name: p.name, overall: Math.round(p.overall), country: p.country ?? null }] : [];
    }),
  };
}

function playerOf(save: PlayerSave, slot: number): HomePlayerCareer | null {
  if (save.phase === "retired") return null;
  // A save from before the queues (rc.2) keeps one rank until its own store opens it.
  // One from before each queue had its ladder keeps the old numbers until then too.
  const q = save.me.q ? bestQueue(save) : "3v3";
  const kept = save.me.q ? save.me.q[q].mmr : (save.me as unknown as { mmr: number }).mmr;
  const mmr = save.ladder ? kept : modernMmr(q, kept);
  const rank = rankView(q, mmr);
  return {
    kind: "player",
    slot,
    playedAt: save.idle?.anchor ?? save.createdAt ?? 0,
    name: save.me.name,
    overall: Math.floor(overallOf(save.me.attrs)),
    season: seasonLabel(save.clock.s),
    team: save.team?.name ?? null,
    org: save.team?.org ?? null,
    country: save.me.country,
    color: save.me.color,
    attrs: save.me.attrs,
    fans: Math.round(save.me.fans),
    titles: save.titles.length,
    rank: { id: rank.art, mmr: Math.round(mmr), progress: rank.progress, next: rank.next },
  };
}

function readSlots<S, T>(key: string, map: (save: S, slot: number) => T | null): T[] {
  const raw = storedText(key);
  if (!raw) return [];
  try {
    const slots = (JSON.parse(raw) as { state?: { slots?: (S | null)[] } }).state?.slots ?? [];
    return slots.flatMap((save, slot) => {
      if (!save) return [];
      try {
        return map(save, slot) ?? [];
      } catch {
        return []; // an old or damaged save: its own screen deals with it
      }
    });
  } catch {
    return [];
  }
}

/** The career of each kind played last; the last played of all comes first. */
export function readHomeCareers(): HomeCareerInfo[] {
  const latest = <T extends HomeCareerInfo>(list: T[]) => [...list].sort((a, b) => b.playedAt - a.playedAt).slice(0, 1);
  return [
    ...latest(readSlots<CareerSave, HomeClubCareer>(CAREER_KEY, clubOf)),
    ...latest(FEATURES.playerCareer ? readSlots<PlayerSave, HomePlayerCareer>(PLAYER_KEY, playerOf) : []),
  ].sort((a, b) => b.playedAt - a.playedAt);
}
