"use client";

/** A player's phase on his arc: developing, at his peak, declining, or not known until a report reveals it. */

import { useCareerCopy } from "@/content/careerCopy";
import { cx } from "@/lib/util";
import { PeakIcon, QuestionIcon, TrendDownIcon, TrendUpIcon } from "@/components/ui/icons";
import type { PhaseLabel } from "@/components/career/careerUi";

const PHASE_STYLE: Record<PhaseLabel, { tone: string; Icon: typeof PeakIcon }> = {
  growing: { tone: "text-good", Icon: TrendUpIcon },
  prime: { tone: "text-amber-300", Icon: PeakIcon },
  declining: { tone: "text-bad", Icon: TrendDownIcon },
  unknown: { tone: "text-sub", Icon: QuestionIcon },
};

export function PhaseChip({ phase, className }: { phase: PhaseLabel; className?: string }) {
  const C = useCareerCopy();
  const { tone, Icon } = PHASE_STYLE[phase];
  return (
    <span className={cx("inline-flex items-center gap-1.5 text-[13px]", tone, className)} title={phase === "unknown" ? C.player.phaseUnknownHint : undefined}>
      <Icon className="size-4 shrink-0" />
      <span className="truncate">{C.player.phase[phase]}</span>
    </span>
  );
}
