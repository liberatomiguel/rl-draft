"use client";

/**
 * Who a player is in the league, while they can still change it: the plate the
 * room shows for them and their name. The one place for what a player brings of
 * their own. The car of the online league comes in as `car`: a wide picture
 * over the plate; without it the block is the plate and the name alone.
 */

import type { ReactNode } from "react";
import { initials } from "@/lib/util";
import { LeagueNameField } from "./LeagueNameField";

export function LeagueIdentity({ name, onChange, car }: { name: string; onChange: (name: string) => void; car?: ReactNode }) {
  return (
    <div>
      {car ? <div className="mb-4 aspect-[2/1] overflow-hidden rounded-xl border border-line bg-surface">{car}</div> : null}
      <div className="flex items-start gap-3">
        <span className="display mt-6 flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-picked text-sm font-bold uppercase text-ink" aria-hidden>
          {initials(name) || "?"}
        </span>
        <div className="min-w-0 flex-1">
          <LeagueNameField value={name} onChange={onChange} />
        </div>
      </div>
    </div>
  );
}
