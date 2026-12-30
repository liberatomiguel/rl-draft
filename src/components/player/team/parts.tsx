"use client";

/** Player Career: a player and a club as the Team screens show them. */

import type { ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import type { ClubCoach } from "@/engine/player/coaches";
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

/** A whistle: the one who stands behind the three. */
export function CoachIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M11 9h10v3.5h-4.2A6 6 0 1 1 11 9Z" />
      <circle cx="10.5" cy="15" r="1.8" />
      <path d="M12 5.5V4M8 6 7 4.8M16 6l1-1.2" />
    </svg>
  );
}

/** The coach, on one line under the three (PC152). */
export function CoachSeat({ C, coach, note }: { C: PlayerCopy; coach: ClubCoach; note?: string }) {
  return (
    <li className="club-day col-span-full flex min-w-0 items-center gap-3 rounded-lg px-3.5 py-2.5 sm:gap-4">
      <span className="grid w-9 shrink-0 place-items-center">
        <CoachIcon className="size-6" />
      </span>
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span className="display truncate text-xl font-bold uppercase leading-none">{coach.n}</span>
          {coach.c ? <CountryChip code={coach.c} /> : null}
        </span>
        <span className="text-[15px] font-semibold leading-tight">{C.CLUB.coachTag}</span>
        {note ? <span className="text-[13px] leading-tight sm:ml-auto">{note}</span> : null}
      </span>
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
