/**
 * v2.3.5 friends league: the room's chat (Miguel, 18/12: "um chat de texto, somente para a sala em que se está
 * jogando"). Pure: what a line is, how the screen cleans what it sends and keeps what it gets.
 *
 * The wire is the rooms Worker's `say` (workers/league-rooms): a seated friend's line goes to every screen in
 * the room, the sender's included, stamped with its seat id and the relay's time; whoever arrives gets the
 * last lines (`_chat`). Nothing is stored anywhere but the screens and the room's memory. A line is free
 * text (up to `LEAGUE.chat.maxLength`) or a quick-chat key (`QUICK_CHAT`), which each screen shows in its own
 * language.
 */

import { LEAGUE } from "@/config/balance";

/** The quick-chat phrases, by key (the words are in the copy, `LEAGUE_UI.chat.quick`). */
export const QUICK_CHAT = ["gl-hf", "nice-pick", "great-goal", "great-save", "close-one", "gg", "rematch"] as const;
export type QuickChatKey = (typeof QUICK_CHAT)[number];

export interface ChatLine {
  /** The sender's seat id (stamped by the relay). */
  from: string;
  /** The relay's time (ms), the line's place in the room's order. */
  at: number;
  text?: string;
  q?: QuickChatKey;
}

export const isQuickChat = (q: unknown): q is QuickChatKey => typeof q === "string" && (QUICK_CHAT as readonly string[]).includes(q);

/** What the screen sends: control characters and runs of spaces folded, trimmed, cut at the cap. "" = nothing. */
export function cleanChatText(text: string): string {
  return text.replace(/[\u0000-\u001f\u007f\s]+/g, " ").trim().slice(0, LEAGUE.chat.maxLength);
}

/** A line as the relay sent it, or null (a quick-chat key this build does not know reads as null). */
export function chatLineOf(raw: unknown): ChatLine | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as { from?: unknown; at?: unknown; text?: unknown; q?: unknown };
  if (typeof m.from !== "string" || typeof m.at !== "number" || !Number.isFinite(m.at)) return null;
  if (isQuickChat(m.q)) return { from: m.from, at: m.at, q: m.q };
  if (typeof m.text !== "string") return null;
  const text = cleanChatText(m.text);
  return text ? { from: m.from, at: m.at, text } : null;
}

const keyOf = (l: ChatLine) => `${l.from}@${l.at}`;

/**
 * The screen's lines with new ones added: one copy of each (the backlog a reconnect brings repeats lines the
 * screen has), in the relay's order, the last `LEAGUE.chat.keep`.
 */
export function mergeChat(lines: readonly ChatLine[], add: readonly ChatLine[]): ChatLine[] {
  if (!add.length) return lines as ChatLine[];
  const seen = new Set(lines.map(keyOf));
  const fresh = add.filter((l) => {
    const k = keyOf(l);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (!fresh.length) return lines as ChatLine[];
  const all = [...lines, ...fresh].sort((a, b) => a.at - b.at);
  return all.length > LEAGUE.chat.keep ? all.slice(all.length - LEAGUE.chat.keep) : all;
}

/**
 * v2.3.7 (Miguel, 19/12: "several quick ones, but after five in a row wait a few seconds"): a line may go when
 * fewer than `burst` went in the last `windowMs`. Returns when the next line may go (0: now). `sent` holds the
 * times of the lines sent, oldest first; only the last `burst` matter.
 */
export function chatWaitMs(sent: readonly number[], now: number, burst = LEAGUE.chat.burst, windowMs = LEAGUE.chat.burstWindowMs): number {
  if (sent.length < burst) return 0;
  const oldest = sent[sent.length - burst];
  return Math.max(0, oldest + windowMs - now);
}
