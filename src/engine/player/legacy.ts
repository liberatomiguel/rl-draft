/** Player Career: what stays. Career cards, legacy points and the last day. Pure. */

import { PC_LEGACY as L, PC_PATH } from "@/config/playerCareer";
import type { CardKind, PlayerSave } from "./types";
import { ageAt } from "./calendar";
import { overallOf } from "./growth";
import { news } from "./news";
import { round2 } from "./rand";

export function legacyOf(s: Pick<PlayerSave, "titles" | "history" | "drive">): number {
  const of = (k: string) => (k === "duel" || k === "duo" ? 0 : k === "worlds" ? L.worlds : k === "major" ? L.major : k === "regional" ? L.regional : k === "finals" || k === "invite" ? L.finals : L.cup);
  const cups = s.titles.reduce((a, t) => a + of(t.kind) + (t.mvp && (t.kind === "worlds" || t.kind === "major" || t.kind === "regional") ? L.mvp / 2 : 0), 0);
  const awards = s.history.reduce((a, h) => a + h.awards.filter((x) => x === "mvp" || x === "regionalMvp" || x === "dream").length * L.mvp, 0);
  return Math.round(cups + awards + s.history.length * L.season + (s.drive ?? 0));
}

export function legacyTier(points: number): { tier: number; from: number; next: number | null } {
  let tier = 0;
  L.tiers.forEach((t, i) => {
    if (points >= t) tier = i;
  });
  return { tier, from: L.tiers[tier], next: L.tiers[tier + 1] ?? null };
}

export function addCard(s: PlayerSave, k: CardKind, again = false): void {
  if (!again && s.cards.some((c) => c.k === k)) return;
  s.cards.push({ k, s: s.clock.s, age: ageAt(s.clock.s), ovr: round2(overallOf(s.me.attrs)), attrs: { ...s.me.attrs }, team: s.team?.name ?? "", org: s.team?.org ?? null });
  if (k !== "final") news(s, "card", { card: k });
}

/** Moments that become a card. */
export function checkCards(s: PlayerSave): void {
  if (overallOf(s.me.attrs) >= 80) addCard(s, "breakout");
  const last = s.titles[0];
  if (s.titles.some((t) => t.kind === "regional")) addCard(s, "regional");
  if (s.titles.some((t) => t.kind === "major")) addCard(s, "major");
  if (last?.kind === "worlds" && !s.cards.some((c) => c.k === "worlds" && c.s === last.s)) addCard(s, "worlds", true);
  if (legacyTier(legacyOf(s)).tier >= 5) addCard(s, "legend");
}

export function retire(s: PlayerSave): void {
  addCard(s, "final", true);
  s.retired = { s: s.clock.s, w: s.clock.w, age: ageAt(s.clock.s) };
  s.offers = [];
  s.ambition = null;
  s.story.pending = null;
  s.deals = { offers: [], live: [] };
  s.path.ch = PC_PATH.retired;
  s.path.at.push({ n: PC_PATH.retired, s: s.clock.s, w: s.clock.w });
  s.review = null;
  s.phase = "retired";
}
