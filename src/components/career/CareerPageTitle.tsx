"use client";

/**
 * The title of a career screen, by the name the bar gives it; `right` holds the page's one control or
 * figure. On a phone the top bar carries the name (`CareerTopBar`), so only `right` stands here; the
 * save slots have no such bar and keep their title.
 */

import { usePathname } from "next/navigation";
import { PageTitle } from "@/components/ui/PageTitle";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { careerPageOf } from "@/components/career/careerSections";

export function CareerPageTitle({ right, className }: { right?: React.ReactNode; className?: string }) {
  const C = useActiveCareerCopy();
  const page = careerPageOf(usePathname());
  return <PageTitle title={C.nav[page]} right={right} className={className} inPhoneBar={page !== "saves"} />;
}
