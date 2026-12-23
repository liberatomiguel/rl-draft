import type { CareerCopy } from "@/content/careerCopy";
import { boardRefusalText } from "@/components/career/hub/hubShared";

/** Why a purchase is refused, in the reader's words (the flows' refusal keys). */
export function refusalTextOf(C: CareerCopy, key: string): string {
  const board = boardRefusalText(C, key);
  if (board) return board;
  const own = C.toolbox.refusal as Record<string, string>;
  return own[key] ?? (C.market.errors as Record<string, string>)[key] ?? own.other;
}
