/** The career book: the careers worth keeping, and what a new one takes from them. Pure and small: the account's sync reads it. */

import { ERA_GOALS, FAR_REGIONS, SAGA, STORIES, STORY_IDS, type RuleId, type SagaMode, type StoryId, type Tier } from "@/config/sagas";
import type { Region } from "@/engine/types";
import type { BookEntry, SagaGhost, SagaState } from "./types";

/** One for a world title, then the story and every era goal by its size. */
export function starsOf(saga: SagaState | undefined, worlds: number): number {
  const story = saga?.story?.state === "done" ? STORIES[saga.story.id].stars : 0;
  return (worlds > 0 ? 1 : 0) + story + (saga?.met ?? []).reduce((n, m) => n + ERA_GOALS[m.id].stars, 0);
}

export const bookStars = (book: readonly BookEntry[]): number => book.reduce((n, e) => n + e.stars, 0);

/** Two books of the same person: a career is the copy that got further. */
export function mergeBooks(a: readonly BookEntry[] = [], b: readonly BookEntry[] = []): BookEntry[] {
  const by = new Map<string, BookEntry>();
  for (const e of [...a, ...b]) {
    const had = by.get(e.id);
    if (!had || e.stars > had.stars || (e.stars === had.stars && (e.seasons > had.seasons || (e.seasons === had.seasons && e.at > had.at)))) by.set(e.id, e);
  }
  // Full: the careers with less to show leave first.
  return [...by.values()]
    .sort((x, y) => y.stars - x.stars || y.at - x.at || x.id.localeCompare(y.id))
    .slice(0, SAGA.book)
    .sort((x, y) => y.at - x.at || x.id.localeCompare(y.id));
}

/** Worth a page: a career that won something big, kept a story or came to its end. */
export const worthKeeping = (e: BookEntry): boolean => e.worlds > 0 || e.stars > 0 || (e.over && e.seasons > 0);

/** The champion that comes back: the last career of this kind that won Worlds. */
export function ghostOf(book: readonly BookEntry[], mode: SagaMode): SagaGhost | null {
  const e = book.filter((x) => x.mode === mode && x.worlds > 0).sort((a, b) => b.at - a.at || a.id.localeCompare(b.id))[0];
  if (!e) return null;
  return {
    name: e.name,
    region: e.region,
    worlds: e.worlds,
    ...(e.country ? { country: e.country } : {}),
    ...(e.crestId ? { crestId: e.crestId } : {}),
    ...(e.colors ? { colors: e.colors } : {}),
    ...(e.abbrev ? { abbrev: e.abbrev } : {}),
    ...(e.realOrgRef ? { realOrgRef: e.realOrgRef } : {}),
  };
}

/** The rules of the last career of this kind, which the next one does not repeat. */
export const lastRules = (book: readonly BookEntry[], mode: SagaMode): RuleId[] => book.filter((e) => e.mode === mode).sort((a, b) => b.at - a.at)[0]?.rules ?? [];

/** A career has something to follow: from then on a new one may be different. */
export const sagasOpen = (book: readonly BookEntry[]): boolean => book.some((e) => e.worlds > 0 || e.over);

export interface StoryView {
  id: StoryId;
  stars: Tier;
  need: number;
  /** Why it cannot be picked, if it cannot. */
  lock: "stars" | "ghost" | null;
  kept: boolean;
}

export function storiesFor(book: readonly BookEntry[], mode: SagaMode, hasGhost: boolean, all = false): StoryView[] {
  const stars = bookStars(book);
  return STORY_IDS.filter((id) => STORIES[id].modes.includes(mode))
    .map((id) => ({
      id,
      stars: STORIES[id].stars,
      need: STORIES[id].need,
      lock: id === "shadow" && !hasGhost ? ("ghost" as const) : !all && stars < STORIES[id].need ? ("stars" as const) : null,
      kept: book.some((e) => e.story?.id === id && e.story.done),
    }))
    .sort((a, b) => a.need - b.need);
}

/** Where a story may start; null: anywhere. */
export const storyRegions = (story: StoryId | undefined): readonly Region[] | null => (story === "farAway" ? FAR_REGIONS : null);
