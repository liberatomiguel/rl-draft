"use client";

/**
 * The door of /career/new when the takeover is on: two things to enter, side
 * by side (stacked on a phone). Founding is the crest builder's own crest on
 * its club's field; taking over is a wall of real organizations, each on its
 * colour. The whole card is the button.
 */

import type { CSSProperties } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { orgLogoSrc } from "@/lib/assets";
import { clubColorOf } from "@/lib/orgColor";
import { composeCrestId, CREST_WIZARD_KITS, UserCrest } from "@/components/career/UserCrest";
import { AppLink } from "@/components/ui/AppLink";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { PageTitle } from "@/components/ui/PageTitle";
import { useCareerStore } from "@/store/careerStore";

/** Six organizations whose logo reads as one flat shape on its own colour. */
const DOOR_ORGS = ["team-vitality", "karmine-corp", "nrg-esports", "team-falcons", "furia", "gen-g-mobil1-racing"];

// Navy and gold (the wizard's first kit); the crest carries its symbol in the white trim.
const KIT = CREST_WIZARD_KITS.find((k) => k.id === "navy-gold") ?? CREST_WIZARD_KITS[0];
const CREST_COLORS = { primary: KIT.primary, secondary: KIT.secondary };
const CREST_ID = composeCrestId({ shape: "shield", symbol: "jaguar", pattern: "sash", layout: "emblem", iconColor: "tertiary", build: 2 });

function CrestArt() {
  return (
    <span className="grid h-full place-items-center bg-[color:var(--crest-ground)]" style={{ "--crest-ground": KIT.primary } as CSSProperties} aria-hidden>
      <UserCrest crestId={CREST_ID} colors={CREST_COLORS} size="xl" className="!size-32 sm:!size-60" />
    </span>
  );
}

function LogoArt() {
  return (
    <span className="grid h-full grid-cols-3 grid-rows-2" aria-hidden>
      {DOOR_ORGS.map((orgId) => {
        const color = clubColorOf({ realOrgRef: orgId, colors: CREST_COLORS });
        const src = orgLogoSrc(orgId, 256);
        return (
          <span key={orgId} className="club-tile grid min-h-0 place-items-center" data-club-ink={color.tone} data-mark={color.mark} style={{ "--club": color.field } as CSSProperties}>
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts
              <img src={src} alt="" className="size-12 object-contain sm:size-24" />
            ) : null}
          </span>
        );
      })}
    </span>
  );
}

function DoorCard({ art, title, onEnter, disabled }: { art: React.ReactNode; title: string; onEnter: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onEnter}
      disabled={disabled}
      className="group flex w-full flex-col overflow-hidden rounded-2xl bg-surface text-left transition-transform duration-200 enabled:hover:-translate-y-0.5 disabled:opacity-50"
    >
      <span className="block h-44 w-full sm:h-[24rem]">{art}</span>
      <span className="flex w-full flex-1 items-center justify-between gap-3 p-4 sm:p-6">
        <span className="display text-2xl font-bold uppercase leading-none text-ink sm:text-[2rem]">{title}</span>
        <ChevronRightIcon className="size-6 shrink-0 text-faint transition-colors group-hover:text-ink" />
      </span>
    </button>
  );
}

export function WayInDoor({ onPick, slotsFull }: { onPick: (door: "found" | "takeover") => void; slotsFull: boolean }) {
  const C = useCareerCopy();
  const D = C.takeover.door;
  const hasSaves = useCareerStore((s) => s.slots.some(Boolean));
  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <AppLink href={hasSaves ? "/career/saves" : "/"} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-sub transition-colors hover:text-ink">
        <ArrowLeftIcon className="size-4" />
        {hasSaves ? C.nav.saves : C.common.back}
      </AppLink>
      <PageTitle title={D.title} />
      {slotsFull ? (
        <AppLink href="/career/saves" className="row-link panel mb-4 px-4 py-3">
          <span className="text-[15px] text-ink">{D.slotsFull}</span>
          <ChevronRightIcon className="row-chevron size-4" />
        </AppLink>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
        <DoorCard art={<CrestArt />} title={D.found.title} onEnter={() => onPick("found")} disabled={slotsFull} />
        <DoorCard art={<LogoArt />} title={D.takeover.title} onEnter={() => onPick("takeover")} disabled={slotsFull} />
      </div>
    </div>
  );
}
