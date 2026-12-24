"use client";

/** Player Career: the pictures his pages share. A trophy for each kind of event, and an object for each trait. */

import type { TraitId } from "@/config/playerCareer";
import type { EventKind } from "@/engine/player/types";
import { ItemArt } from "../room/ItemArt";

const CUP: Partial<Record<EventKind, string>> = { worlds: "cup-worlds", major: "cup-majors", regional: "cup-regionals" };

export const Cup = ({ k, className }: { k: EventKind; className?: string }) => <ItemArt id={CUP[k] ?? "cup-others"} className={className} />;

const TRAIT: Record<TraitId, readonly [string, number?]> = {
  fastLearner: ["mechCoach"],
  ironSchedule: ["performance"],
  nightOwl: ["lights"],
  lanHeart: ["arena"],
  iceVeins: ["peakfuel"],
  crowdFavourite: ["creator"],
  shotCaller: ["halcyon"],
  goodSleeper: ["sofa"],
  labRat: ["controller", 3],
  student: ["screen2", 1],
  bigGame: ["circuit"],
  comeback: ["controller", 2],
  negotiator: ["agent"],
  durable: ["gym"],
  showman: ["channel"],
  quickStart: ["voltway"],
  closer: ["cup-regionals"],
  adaptable: ["analyst"],
};

export const TraitArt = ({ t, className }: { t: TraitId; className?: string }) => <ItemArt id={TRAIT[t][0]} level={TRAIT[t][1]} className={className} />;
