"use client";

/** The account's car on its profile, and the way into its garage. */

import { ONLINE_FEATS } from "@/config/onlineGarage";
import { useCopy } from "@/content/copy";
import { newItems, unlocked } from "@/engine/onlineGarage";
import { useProfileStore } from "@/store/profileStore";
import { LookStage } from "@/components/garage/Car";
import { useOnlineLook } from "@/components/garage/useCarSkins";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { ChevronRightIcon } from "@/components/ui/icons";

export function CarBoard() {
  const { GARAGE_UI: G } = useCopy();
  const look = useOnlineLook();
  const fresh = useProfileStore((s) => newItems(s, s.garage).length);
  const has = useProfileStore((s) => [...ONLINE_FEATS.keys()].filter((id) => unlocked(s, id)).length);
  return (
    <AppLink href="/garage" className="panel group flex h-full min-h-64 max-sm:min-h-0 flex-col p-4 transition-colors hover:border-line-strong sm:p-5">
      <span className="card-head">
        <h3 className="card-title">{G.car}</h3>
        {fresh ? <Badge>{G.fresh(fresh)}</Badge> : null}
      </span>
      <LookStage look={look} className="min-h-44 w-full flex-1 max-sm:min-h-36" />
      <span className="flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="text-[15px] tabular-nums text-sub">{G.count(has, ONLINE_FEATS.size)}</span>
        <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-ink">
          {G.open}
          <ChevronRightIcon className="size-4 text-faint transition-colors group-hover:text-ink" />
        </span>
      </span>
    </AppLink>
  );
}
