"use client";

/**
 * The door of /career/new when the takeover is on: the kinds of career, side
 * by side (three rows in one screen on a phone). The player's shows his card growing and opens his own screens (/player). Founding is the crest builder's own crest on
 * its club's field; taking over is a wall of real organizations, each on its
 * colour. The whole card is the button.
 */

import { useRouter } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { FEATURES } from "@/config/balance";
import { SAVE_PLACES } from "@/config/saves";
import { useCareerCopy } from "@/content/careerCopy";
import { orgLogoSrc } from "@/lib/assets";
import { clubColorOf } from "@/lib/orgColor";
import { readAllCareers } from "@/lib/homeCareers";
import { openNewPlayer } from "@/lib/openCareer";
import { cx } from "@/lib/util";
import { ClimbCards } from "@/components/cards/ClimbCards";
import { composeCrestId, CREST_WIZARD_KITS, UserCrest } from "@/components/career/UserCrest";
import { AppLink } from "@/components/ui/AppLink";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { PageTitle } from "@/components/ui/PageTitle";
import { HeavyTap } from "@/components/ui/HeavyTap";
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
      <UserCrest crestId={CREST_ID} colors={CREST_COLORS} size="xl" className="!size-24 sm:!size-48" />
    </span>
  );
}

function LogoArt() {
  return (
    <span className="grid h-full grid-cols-3 grid-rows-2" aria-hidden>
      {DOOR_ORGS.map((orgId) => {
        const color = clubColorOf({ realOrgRef: orgId, colors: CREST_COLORS });
        const src = orgLogoSrc(orgId, 64);
        return (
          <span key={orgId} className="club-tile grid min-h-0 place-items-center" data-club-ink={color.tone} data-mark={color.mark} style={{ "--club": color.field } as CSSProperties}>
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts
              <img src={src} alt="" className="size-8 object-contain sm:size-16" />
            ) : null}
          </span>
        );
      })}
    </span>
  );
}

function PlayerArt() {
  return <span className="grid size-full place-items-center bg-[#1f4fd8]"><ClimbCards className="w-[9.5rem] sm:w-[15rem] md:w-[82%]" /></span>;
}

function DoorCard({ art, title, onEnter, disabled }: { art: React.ReactNode; title: string; onEnter: () => void; disabled?: boolean }) {
  return (
    <HeavyTap
      onClick={onEnter}
      disabled={disabled}
      className="group flex w-full overflow-hidden sm:flex-col rounded-2xl bg-surface text-left transition-transform duration-200 enabled:hover:-translate-y-0.5 disabled:opacity-50"
    >
      <span className="block h-32 w-[46%] shrink-0 sm:h-40 sm:w-full md:h-[20rem]">{art}</span>
      <span className="flex min-w-0 flex-1 items-center justify-between gap-3 p-4 sm:w-full sm:p-5">
        <span className="display min-w-0 text-xl [overflow-wrap:anywhere] sm:text-2xl font-bold uppercase leading-none text-ink">{title}</span>
        <ChevronRightIcon className="size-6 shrink-0 text-faint transition-colors group-hover:text-ink" />
      </span>
    </HeavyTap>
  );
}

export function WayInDoor({ onPick, slotsFull }: { onPick: (door: "found" | "takeover") => void; slotsFull: boolean }) {
  const C = useCareerCopy();
  const D = C.takeover.door;
  const router = useRouter();
  // The door mounts after the wizard has read the saves, so the device is there to read.
  const [taken] = useState(() => (typeof window === "undefined" ? 0 : readAllCareers().length));
  const hasSaves = useCareerStore((s) => s.slots.some(Boolean)) || taken > 0;
  const allFull = taken >= SAVE_PLACES;
  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <AppLink href={hasSaves ? "/career/saves" : "/"} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-sub transition-colors hover:text-ink">
        <ArrowLeftIcon className="size-4" />
        {hasSaves ? C.nav.saves : C.common.back}
      </AppLink>
      <PageTitle title={D.title} />
      {slotsFull || allFull ? (
        <AppLink href="/career/saves" className="row-link panel mb-4 px-4 py-3">
          <span className="text-[15px] text-ink">{allFull ? D.allFull : D.slotsFull}</span>
          <ChevronRightIcon className="row-chevron size-4" />
        </AppLink>
      ) : null}
      <div className={cx("grid gap-3 sm:gap-5", FEATURES.playerCareer ? "md:grid-cols-3" : "sm:grid-cols-2")}>
        {FEATURES.playerCareer ? <DoorCard art={<PlayerArt />} title={D.player} onEnter={() => void openNewPlayer().then((to) => router.push(to))} disabled={allFull} /> : null}
        <DoorCard art={<CrestArt />} title={D.found.title} onEnter={() => onPick("found")} disabled={slotsFull || allFull} />
        <DoorCard art={<LogoArt />} title={D.takeover.title} onEnter={() => onPick("takeover")} disabled={slotsFull || allFull} />
      </div>
    </div>
  );
}
