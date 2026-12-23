"use client";

/** The title of a career screen, by the name the bar gives it; `right` holds the page's one control or figure. */

import { usePathname } from "next/navigation";
import { PageTitle } from "@/components/ui/PageTitle";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { careerPageOf } from "@/components/career/careerSections";

export function CareerPageTitle({ right, className }: { right?: React.ReactNode; className?: string }) {
  const C = useActiveCareerCopy();
  return <PageTitle title={C.nav[careerPageOf(usePathname())]} right={right} className={className} />;
}
