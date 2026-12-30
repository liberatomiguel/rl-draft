"use client";

/** What a new career starts from: the rules drawn for its world, the champion that comes back and the story picked. */

import { useMemo, useState } from "react";
import { FEATURES } from "@/config/balance";
import type { SagaMode, StoryId } from "@/config/sagas";
import { drawWorld, ghostOf, lastRules, sagasOpen, storiesFor, type SagaDraft, type SagaGhost, type SagaRule, type StoryView } from "@/engine/sagas";
import { useProfileStore } from "@/store/profileStore";

const NONE: never[] = [];
/** Staging and dev only: somebody to come back when the book has no champion yet. */
const STAND_IN: Record<SagaMode, SagaGhost> = {
  manager: { name: "Old Champions", region: "EU", worlds: 2, crestId: "shield", colors: { primary: "#7f1d1d", secondary: "#f5f7fa", tertiary: "#f5f7fa" }, abbrev: "OLD" },
  player: { name: "Veteran", region: "SAM", worlds: 2, country: "BR" },
};

export interface SagaStart {
  /** Whether this player is asked at all: a first career is never different. */
  ask: boolean;
  rules: SagaRule[];
  /** The new rules hold; off: an ordinary world. */
  on: boolean;
  setOn: (on: boolean) => void;
  /** Null once he has drawn again. */
  redraw: (() => void) | null;
  ghost: SagaGhost | null;
  story: StoryId | null;
  setStory: (id: StoryId | null) => void;
  stories: StoryView[];
  draft: SagaDraft;
}

/** `hide`: stories this kind of start cannot tell. */
export function useSagaStart(mode: SagaMode, seed: number, hide: readonly StoryId[] = NONE): SagaStart {
  const book = useProfileStore((s) => s.careerBook) ?? NONE;
  const [turn, setTurn] = useState(0);
  const [on, setOn] = useState(true);
  const [picked, setStory] = useState<StoryId | null>(null);
  const all = FEATURES.previewTools;
  const ask = FEATURES.careerSagas && (all || sagasOpen(book));
  const ghost = useMemo(() => ghostOf(book, mode) ?? (all ? STAND_IN[mode] : null), [book, mode, all]);
  const stories = useMemo(() => storiesFor(book, mode, Boolean(ghost), all).filter((x) => !hide.includes(x.id)), [book, mode, ghost, all, hide]);
  const story = picked && stories.some((x) => x.id === picked && !x.lock) ? picked : null;
  const rules = useMemo(() => drawWorld(seed, mode, lastRules(book, mode), turn, story), [seed, mode, book, turn, story]);
  const draft = useMemo<SagaDraft>(() => ({ rules: on ? rules : [], ...(ghost ? { ghost } : {}), ...(story ? { story } : {}) }), [on, rules, ghost, story]);
  return { ask, rules, on, setOn, redraw: turn === 0 ? () => (setTurn(1), setOn(true)) : null, ghost, story, setStory, stories, draft };
}
