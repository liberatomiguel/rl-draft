/**
 * The careers the Home can go on with, read straight from the two saved keys:
 * the stores bring the dataset and the engine, which the Home stays off (#60).
 * Read only. A save this cannot read is left out, never repaired here.
 */

import { FEATURES } from "@/config/balance";
import { rankEmblem } from "@/config/playerCareer";
import { dateOfDay, seasonLabelFor } from "@/engine/career/calendar";
import type { CareerSave } from "@/engine/career/types";
import { seasonLabel } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { bestQueue, modernMmr, rankView } from "@/engine/player/ranked";
import { carOn } from "@/engine/player/garage";
import type { Attrs, PlayerSave } from "@/engine/player/types";
import type { CarLook, ClubMark } from "./garage/config";
import { orgMark } from "./garage/look";
import { CAREER_KEY, PLAYER_KEY, storedText } from "./homeCareerKeys";
import { SAVE_PLACES } from "@/config/saves";

export interface HomeClubCareer {
  kind: "club";
  /** Finished: only the list of saves shows it. */
  over: boolean;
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
  /** Retired: only the list of saves shows it. */
  over: boolean;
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
  car: CarLook;
  fans: number;
  titles: number;
  /** His best queue. `progress` is 0..1 to the next division. */
  rank: { id: string; mmr: number; progress: number; next: number | null };
}

export type HomeCareerInfo = HomeClubCareer | HomePlayerCareer;

function clubOf(save: CareerSave, slot: number): HomeClubCareer | null {
  const { identity, clock } = save;
  const { y, m, d } = dateOfDay(clock.seasonIndex, clock.day, save);
  return {
    kind: "club",
    over: save.phase === "ended" || Boolean(save.end?.ended && !save.end.infinite),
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

/** The crest a club decal carries. A club with none of its own wears the plain colours until his screens draw one. */
function clubMark({ me, team }: PlayerSave): ClubMark | null {
  const name = team?.name ?? me.name;
  const tag = name.slice(0, 3).toUpperCase();
  return (team?.org ? orgMark(team.org, tag) : null) ?? (team?.crest ? { crest: team.crest.id, colors: team.crest.colors, tag } : null);
}

function playerOf(save: PlayerSave, slot: number): HomePlayerCareer | null {
  // A save from before the queues (rc.2) keeps one rank until its own store opens it.
  // One from before each queue had its ladder keeps the old numbers until then too.
  const q = save.me.q ? bestQueue(save) : "3v3";
  const kept = save.me.q ? save.me.q[q].mmr : (save.me as unknown as { mmr: number }).mmr;
  const mmr = save.ladder ? kept : modernMmr(q, kept);
  const rank = rankView(q, mmr);
  return {
    kind: "player",
    over: save.phase === "retired",
    slot,
    // The last time he was played (`savedAt`, the same on every device), not the last time he was looked at.
    playedAt: save.savedAt ?? save.idle?.anchor ?? save.createdAt ?? 0,
    name: save.me.name,
    overall: Math.floor(overallOf(save.me.attrs)),
    season: seasonLabel(save.clock.s),
    team: save.team?.name ?? null,
    org: save.team?.org ?? null,
    country: save.me.country,
    color: save.me.color,
    attrs: save.me.attrs,
    car: { ...carOn(save.garage, "blue"), team: "blue", club: clubMark(save) },
    fans: Math.round(save.me.fans),
    titles: save.titles.length,
    rank: { id: rankEmblem(rank), mmr: Math.round(mmr), progress: rank.progress, next: rank.next },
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

/** Every career on this device, finished ones too: the last played first. */
export function readAllCareers(): HomeCareerInfo[] {
  return [
    ...readSlots<CareerSave, HomeClubCareer>(CAREER_KEY, clubOf),
    ...(FEATURES.playerCareer ? readSlots<PlayerSave, HomePlayerCareer>(PLAYER_KEY, playerOf) : []),
  ].sort((a, b) => b.playedAt - a.playedAt);
}

/** The slot a new career of one kind takes, or -1: the places are shared by both kinds. */
export function freePlace(slots: readonly unknown[]): number {
  return readAllCareers().length >= SAVE_PLACES ? -1 : slots.findIndex((s) => !s);
}

/** The career of each kind played last; the last played of all comes first. */
export function readHomeCareers(all: readonly HomeCareerInfo[] = readAllCareers()): HomeCareerInfo[] {
  const going = all.filter((c) => !c.over);
  return going.filter((c) => going.find((x) => x.kind === c.kind) === c);
}
