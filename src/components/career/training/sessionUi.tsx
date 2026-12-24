"use client";

/** R471: how a training session looks: its icon and its colour. */

import type { CareerCopy } from "@/content/careerCopy";
import type { TrainingSession } from "@/engine/career/types";
import type { StylePick } from "@/engine/types";
import { ClipboardIcon, HeartPulseIcon, SwapIcon, SwordsIcon, TargetIcon, TrendUpIcon } from "@/components/ui/icons";

/**
 * By what it asks and gives (R463): growth is green, the game plan's two
 * lessons are the two blues, a scrim is paper, the study is quiet and the rest
 * day orange. `solid` is the mark's own ground.
 */
export const SESSION_TONE: Record<TrainingSession, { solid: string; text: string }> = {
  develop: { solid: "bg-good text-paper-ink", text: "text-good" },
  style: { solid: "bg-blue text-white", text: "text-blue-bright" },
  plays: { solid: "bg-blue-bright text-paper-ink", text: "text-blue-bright" },
  scrim: { solid: "bg-ink text-paper-ink", text: "text-ink" },
  study: { solid: "bg-white/20 text-ink", text: "text-sub" },
  rest: { solid: "bg-orange text-paper-ink", text: "text-orange-bright" },
};

const ICONS: Record<TrainingSession, (p: { className?: string }) => React.ReactNode> = {
  develop: TrendUpIcon,
  style: SwapIcon,
  plays: TargetIcon,
  scrim: SwordsIcon,
  study: ClipboardIcon,
  rest: HeartPulseIcon,
};

export function SessionIcon({ session, className }: { session: TrainingSession; className?: string }) {
  const Icon = ICONS[session];
  return <Icon className={className} />;
}

/** What a session teaches, named: the plan's own style on its two lessons. */
export function sessionSubject(C: CareerCopy, session: TrainingSession, plan: StylePick): string | null {
  if (session === "style") return C.gamePlan.styles[plan.game];
  if (session === "plays") return C.gamePlan.styles[plan.plays];
  return null;
}

/** What a session gives, in one line. */
export function sessionLine(C: CareerCopy, session: TrainingSession, plan: StylePick): string {
  const L = C.training.week.lines;
  if (session === "style") return L.style(C.gamePlan.styles[plan.game]);
  if (session === "plays") return L.plays(C.gamePlan.styles[plan.plays]);
  return L[session];
}
