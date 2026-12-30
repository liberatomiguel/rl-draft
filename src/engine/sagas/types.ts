/** Worlds, stories and eras: what a career keeps of them (docs/SAGAS.md). Additive and optional in both saves. */

import type { EraGoalId, RuleId, SagaMode, StoryId } from "@/config/sagas";
import type { Region, StatKey } from "@/engine/types";

export interface SagaRule {
  id: RuleId;
  /** `rising`: which region. */
  region?: Region;
  /** `meta`: which attribute. */
  stat?: StatKey;
}

/** The champion of an earlier career, back as an opponent. */
export interface SagaGhost {
  /** A club (manager careers) or a player. */
  name: string;
  region: Region;
  worlds: number;
  country?: string;
  /** The club's looks. */
  crestId?: string;
  colors?: { primary: string; secondary: string; tertiary?: string };
  abbrev?: string;
  /** A real org he had taken over. */
  realOrgRef?: string;
  /** Who it is in this world: an org ref or a player id. */
  ref?: string;
}

export interface SagaStory {
  id: StoryId;
  state: "open" | "done" | "broken";
  /** Season it was kept or broken in. */
  at?: number;
  /** The three founders (`sameThree`), the first club (`oneShirt`). */
  base?: string[];
}

export interface EraGoal {
  id: EraGoalId;
  n: number;
  done?: number;
}

export interface SagaEra {
  /** 1, 2, 3… */
  n: number;
  /** First season and the last one. */
  from: number;
  to: number;
  rule: SagaRule | null;
  offer: EraGoalId[];
  /** Null until he picks one. */
  goal: EraGoal | null;
  /** The day it began: who was in the lineup or the squad, the wages, the club. */
  base: { ids: string[]; wages?: number; club?: string | null };
  /** Seasons of this era he won something in. */
  won: { s: number; k: TitleKind }[];
  /** The player closed the card that announces it. */
  seen?: true;
}

export interface SagaState {
  v: 1;
  /** Season the career started in. */
  from: number;
  rules: SagaRule[];
  ghost?: SagaGhost;
  story?: SagaStory;
  /** The event of season `s`, for that season only. */
  season?: { s: number; rule: SagaRule };
  era?: SagaEra;
  /** Era goals met, in order. */
  met: { id: EraGoalId; s: number }[];
  /** Eras begun. */
  eras: number;
}

/** What a new career is asked to be, before it exists. */
export interface SagaDraft {
  rules: SagaRule[];
  ghost?: SagaGhost;
  story?: StoryId;
}

export type TitleKind = "regional" | "major" | "worlds";

/** A title just won, as either career tells it. */
export interface TitleFacts {
  k: TitleKind;
  s: number;
  lineup: { id: string; age: number; country?: string; me?: true }[];
  /** Weekly wages (manager). */
  wages?: number;
  /** The club he plays for; null with friends (player). */
  club?: string | null;
}

/** One career in the player's book. */
export interface BookEntry {
  id: string;
  mode: SagaMode;
  name: string;
  region: Region;
  country?: string;
  seasons: number;
  regionals: number;
  majors: number;
  worlds: number;
  stars: number;
  /** Rules of its world. */
  rules: RuleId[];
  story?: { id: StoryId; done: boolean };
  /** Era goals met. */
  goals: number;
  over: boolean;
  /** Last played (ms). */
  at: number;
  crestId?: string;
  colors?: { primary: string; secondary: string; tertiary?: string };
  abbrev?: string;
  realOrgRef?: string;
}
