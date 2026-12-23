"use client";

/** Which career screens hold something new: the green dot on the bar, the bottom tabs and the page title. */

import { useMemo } from "react";
import { careerNewSummary } from "@/engine/career/careerNew";
import type { CareerSave } from "@/engine/career/types";
import { useNewTab } from "@/store/useNewItems";
import type { CareerPageKey } from "@/components/career/careerSections";

export function useCareerPageMarks(save: CareerSave | null, pathname: string): (key: CareerPageKey) => boolean {
  const arrivals = useMemo(() => (save ? [...careerNewSummary(save).keys] : []), [save]);
  const scope = `career:${save?.careerId ?? save?.careerSeed ?? "none"}`;
  const unread = save?.mail.filter((m) => !m.read) ?? [];
  const mailKeys = (match: (m: (typeof unread)[number]) => boolean) => unread.filter(match).map((m) => `mail:${m.id}`);
  const finances = [
    ...arrivals.filter((k) => k.startsWith("tb:")),
    ...mailKeys((m) => m.kind === "sponsor" || (m.kind === "unlock" && String(m.params?.name).startsWith("sponsors"))),
  ];
  const market = mailKeys((m) => m.kind === "unlock" && ["coach", "exProCoach"].includes(String(m.params?.name)));
  const squadDot = useNewTab(`${scope}:squad`, arrivals.filter((k) => k.startsWith("ct:")), pathname === "/career/squad");
  const financesDot = useNewTab(`${scope}:finances`, finances, pathname === "/career/finances");
  const marketDot = useNewTab(`${scope}:market`, market, pathname === "/career/market");
  return (key) =>
    (key === "squad" && Boolean(squadDot)) || (key === "finances" && Boolean(financesDot)) || (key === "market" && Boolean(marketDot));
}
