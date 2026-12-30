"use client";

/** The world of this career on HQ, with what its rules leave the club today (docs/SAGAS.md). */

import { useSagaCopy } from "@/content/sagaCopy";
import type { CareerCopy } from "@/content/careerCopy";
import { seasonLabelFor } from "@/engine/career/calendar";
import { payrollProjection } from "@/engine/career/economy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { signingsLeftOf } from "@/store/sagaFlow";
import { SagaCard } from "@/components/saga/SagaCard";

export function HubWorld({ save }: { save: CareerSave; C: CareerCopy }) {
  const S = useSagaCopy();
  if (!save.saga) return null;
  const bill = payrollProjection({ squadSalaries: save.squad.map((p) => ({ id: p.id, amount: p.salaryPerSplit })), coachSalary: save.coach?.salaryPerSplit ?? null }).now;
  const cap = save.wageCap !== undefined ? S.card.capLine(formatMoney(bill, { compact: true }), formatMoney(save.wageCap, { compact: true })) : null;
  const left = signingsLeftOf(save);
  return (
    <SagaCard
      saga={save.saga}
      s={save.clock.seasonIndex}
      mode="manager"
      seasonLabel={seasonLabelFor}
      note={(r) => (r.id === "cap" ? cap : r.id === "closed" && left !== null ? S.card.closedLine(left) : null)}
      storyNote={save.saga.story?.id === "tightBelt" && save.saga.story.state === "open" ? cap : null}
    />
  );
}
