"use client";

/** Player Career: a player and a club as the Team screens show them. */

import type { ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave, ScenePlayer, WireRef } from "@/engine/player/types";
import type { UserOrgIdentity } from "@/components/career/OrgMark";
import { crestOfName } from "../crest";
import { CountryChip } from "@/components/ui/Badge";
import { cx } from "@/lib/util";
import { crestColors } from "../compete/bits";

/** A real org keeps its id, for its logo; any other team wears the crest of its name. */
export const refOfOrg = (s: PlayerSave, ref: string | null, n: string): WireRef => ({ id: ref && s.scene.orgs[ref]?.real ? ref : null, n });

/** The team as `ClubField` takes it. */
export function identityOf(t: WireRef): UserOrgIdentity {
  const crest = crestOfName(t.n);
  return { crestId: crest.crestId, colors: crestColors(t.n), abbrev: crest.abbrev, ...(t.id ? { realOrgRef: t.id } : {}) };
}

/** How far a player can still go, in words. */
export const roomOf = (C: PlayerCopy, p: ScenePlayer) => C.TEAM.potential[p.p - p.o >= 12 ? 2 : p.p - p.o >= 4 ? 1 : 0];

/** One of the three, cut in the ink of the club's field. The user stands out in its inverse. */
export function Seat({ C, name, ovr, country, line, foot, me, out, children }: { C: PlayerCopy; name: string; ovr: number; country?: string; line: string; foot: ReactNode; me?: boolean; out?: boolean; /** What he can do with him. */ children?: ReactNode }) {
  return (
    <li className={cx("club-day min-w-0 rounded-lg px-3.5 py-3 sm:py-4", me && "club-day-today", out && "opacity-70")}>
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
      <span className="display w-9 shrink-0 text-[1.5rem] font-bold tabular-nums leading-none" title={C.UI.overall}>
        {ovr}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="display truncate text-xl font-bold uppercase leading-none">{name}</span>
          {country ? <CountryChip code={country} /> : null}
        </span>
        <span className="mt-1.5 block truncate text-[15px] leading-tight">{line}</span>
        <span className="mt-0.5 block truncate text-[13px] leading-tight">{foot}</span>
      </span>
      </div>
      {children}
    </li>
  );
}

/** A fact of a contract: what it is, and what it says. */
export function Fact({ label, children, note, className }: { label: ReactNode; children: ReactNode; note?: ReactNode; className?: string }) {
  return (
    <div className={cx("min-w-0", className)}>
      <dt className="text-[13px] leading-tight text-sub">{label}</dt>
      <dd className="mt-1.5">
        <span className="display block text-xl font-bold leading-[1.1] text-ink">{children}</span>
        {note ? <span className="mt-1 block text-[13px] leading-snug text-sub">{note}</span> : null}
      </dd>
    </div>
  );
}
