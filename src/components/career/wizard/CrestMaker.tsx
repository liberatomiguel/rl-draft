"use client";

/** The crest step for a mode that has none of the career's own copy at hand: one crest id and its colours in, the same out. */

import { useCareerCopy } from "@/content/careerCopy";
import type { CareerColors } from "@/engine/career/types";
import { composeCrestId, parseCrestId } from "@/components/career/UserCrest";
import { CrestStep, type CrestPick } from "./CrestStep";

export interface MadeCrest {
  id: string;
  colors: CareerColors;
}

export default function CrestMaker({ value, abbrev, onChange, onRandomize }: { value: MadeCrest; abbrev: string; onChange: (v: MadeCrest) => void; onRandomize: () => void }) {
  const C = useCareerCopy();
  const x = parseCrestId(value.id);
  const pick: CrestPick = { shape: x.shape, symbol: x.symbol ?? null, pattern: x.pattern ?? null, layout: x.layout ?? "emblem", iconColor: x.iconColor ?? "secondary" };
  return (
    <CrestStep
      C={C}
      abbrev={abbrev}
      pick={pick}
      onPick={(next) => onChange({ ...value, id: composeCrestId({ ...pick, ...next, build: 2 }) })}
      colors={value.colors}
      onColors={(colors) => onChange({ ...value, colors })}
      onRandomize={onRandomize}
    />
  );
}
