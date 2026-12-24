"use client";

/**
 * The career lead once there is a career: the club on its own colour with its
 * three starters, or the player with his overall and rank. The career played
 * last has the card; one of the other kind is a row at its foot.
 */

import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { useCopy } from "@/content/copy";
import { formatMoney } from "@/lib/format";
import { readHomeCareers, type HomeCareerInfo, type HomeClubCareer, type HomePlayerCareer } from "@/lib/homeCareers";
import { clubColorOf } from "@/lib/orgColor";
import { useSettings } from "@/store/settingsStore";
import type { SpecialRarity } from "@/engine/types";
import { ClubField } from "@/components/career/ClubField";
import { RankArt } from "@/components/cards/ClimbCards";
import { SkinCard } from "@/components/cards/SkinCard";
import { CountryChip } from "@/components/ui/Badge";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon } from "@/components/ui/icons";
import { CareerDoor } from "./HomeModes";
import { LeadFrame, leadAction, leadSecond } from "./HomeLead";

/** Opens the career in its own slot. The store loads only when another slot was open. */
async function open(career: HomeCareerInfo): Promise<string> {
  try {
    if (career.kind === "club") {
      const { useCareerStore } = await import("@/store/careerStore");
      if (useCareerStore.getState().activeSlot !== career.slot) useCareerStore.getState().selectSlot(career.slot);
      return "/career";
    }
    const { playerActions, usePlayerStore } = await import("@/store/playerStore");
    if (usePlayerStore.getState().activeSlot !== career.slot) playerActions.select(career.slot);
  } catch {
    // Offline, or a deploy replaced the chunk: the career's own screen still opens.
  }
  return career.kind === "club" ? "/career" : "/player";
}

const count = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

/** Up to three facts in a row, in the field's own ink. */
function Facts({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="flex gap-5 max-sm:hidden">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="truncate text-[13px] leading-none opacity-75">{label}</dt>
          <dd className="display mt-1.5 text-xl font-bold leading-none tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The three starters as cards in the club's two colours, over the club's figures. */
function Starters({ career }: { career: HomeClubCareer }) {
  const { HOME } = useCopy();
  const F = HOME.careerFacts;
  return (
    <div className="flex h-full flex-col justify-center gap-5 pr-4 sm:pr-6">
      <ul className="flex gap-1.5 sm:gap-2">
        {career.starters.map((p) => (
          <li key={p.name} className="flex aspect-[3/4.1] min-w-0 flex-1 flex-col justify-between rounded-lg bg-[var(--club-ink)] px-1 py-1.5 text-[var(--club)] sm:rounded-xl sm:p-2.5">
            <span className="display text-xl font-bold leading-none tabular-nums sm:text-[2.3rem]">{p.overall}</span>
            <span className="min-w-0">
              {p.country ? <span className="mb-1.5 block max-sm:hidden"><CountryChip code={p.country} /></span> : null}
              <span className="display block truncate text-[10px] font-bold uppercase leading-tight sm:text-sm">{p.name}</span>
            </span>
          </li>
        ))}
      </ul>
      <Facts
        items={[
          [F.balance, formatMoney(career.balance, { compact: true })],
          [F.reputation, String(career.reputation)],
          ...(career.titles ? [[F.titles, String(career.titles)] as [string, string]] : []),
        ]}
      />
    </div>
  );
}

const CAREER_BLUE = "#1f52e0";
const DRAFT_ORANGE = "#ff6a1a";

/** A better player wears a rarer card. */
const RARITY_FROM: readonly [min: number, rarity: SpecialRarity][] = [[95, "legendary"], [88, "mythic"], [78, "epic"], [66, "breakout"], [0, "rare"]];

/** The player's own card, with his rank for a picture. */
function PlayerArt({ career }: { career: HomePlayerCareer }) {
  const { STAT_LABELS } = useCopy();
  return (
    <div className="grid h-full place-items-center py-3 pr-4 sm:py-5 sm:pr-6">
      <div className="w-[6.4rem] sm:w-[11.5rem]">
        <SkinCard
          id={career.name}
          rarity={RARITY_FROM.find(([min]) => career.overall >= min)![1]}
          overall={career.overall}
          name={career.name}
          corner={<CountryChip code={career.country} />}
          art={<RankArt rank={career.rank.id} className="!w-[58%] sm:-translate-y-[14%]" />}
          foot={
            <dl className="mt-1 grid grid-cols-3 gap-x-2 gap-y-1 max-sm:hidden">
              {(Object.keys(career.attrs) as (keyof typeof career.attrs)[]).map((k) => (
                <div key={k} className="flex items-baseline gap-1" title={STAT_LABELS[k]}>
                  <dd className="display text-[13px] font-bold leading-none tabular-nums text-white">{Math.floor(career.attrs[k])}</dd>
                  <dt className="text-[9px] uppercase leading-none text-white/60">{STAT_LABELS[k].slice(0, 3)}</dt>
                </div>
              ))}
            </dl>
          }
        />
      </div>
    </div>
  );
}

export function HomeCareer() {
  const { HOME } = useCopy();
  const F = HOME.careerFacts;
  const lang = useSettings((s) => s.lang);
  const router = useRouter();
  const [careers, setCareers] = useState<HomeCareerInfo[] | null>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const read = () => setCareers(readHomeCareers());
    const timer = window.setTimeout(read, 0);
    window.addEventListener("storage", read);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", read);
    };
  }, []);

  if (!careers) return <div className="panel min-h-[15.5rem] animate-pulse sm:min-h-[19rem]" aria-busy />;
  const [lead, other] = careers;
  if (!lead) return <CareerDoor />;

  const go = (career: HomeCareerInfo) => {
    setOpening(true);
    void open(career).then((href) => router.push(href));
  };
  const actions = (
    <>
      <button type="button" disabled={opening} onClick={() => go(lead)} className={leadAction("!bg-[var(--club-ink)] !text-[var(--club)] hover:opacity-90")}>{HOME.careerContinue}</button>
      <AppLink href="/career/new" className={leadSecond("!bg-[color-mix(in_srgb,var(--club-ink)_13%,transparent)] !text-[var(--club-ink)] hover:!bg-[color-mix(in_srgb,var(--club-ink)_20%,transparent)]")}>{HOME.careerNew}</AppLink>
    </>
  );
  const foot = other ? (
    <button type="button" disabled={opening} onClick={() => go(other)} className="flex min-h-12 w-full items-center gap-3 bg-paper-ink px-4 text-left text-white sm:px-6">
      <span className="min-w-0 truncate text-[15px] font-semibold">{other.kind === "club" ? other.orgName : other.name}</span>
      <span className="min-w-0 truncate text-sm text-white/75">{other.kind === "club" ? other.season : HOME.playerTitle}</span>
      <span className="ml-auto flex shrink-0 items-center gap-1.5 text-sm font-semibold">{HOME.careerContinue}<ChevronRightIcon className="size-4" /></span>
    </button>
  ) : null;

  if (lead.kind === "player") {
    // His club's colour once he has one, as in the mode. The game's orange is the draft's, right beside: a player in it stands on the career's blue.
    const color = clubColorOf({ ...(lead.org ? { realOrgRef: lead.org } : {}), colors: { primary: lead.color.toLowerCase() === DRAFT_ORANGE ? CAREER_BLUE : lead.color } });
    return (
      <div className="club-field rounded-[14px]" data-club-ink={color.tone} style={{ "--club": color.field, "--club-ink": color.ink } as CSSProperties}>
        <LeadFrame
          title={lead.name}
          line={<><p>{HOME.playerTitle}, {lead.season}</p><p className="truncate font-bold">{lead.team ?? F.noTeam}</p></>}
          facts={<Facts items={[["MMR", String(lead.rank.mmr)], [F.fans, count(lead.fans)], ...(lead.titles ? [[F.titles, String(lead.titles)] as [string, string]] : [])]} />}
          art={<PlayerArt career={lead} />}
          actions={actions}
          foot={foot}
        />
      </div>
    );
  }
  const { y, m, d } = lead.date;
  const date = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", timeZone: "UTC" }).format(Date.UTC(y, m - 1, d));
  return (
    <ClubField identity={lead.identity} className="club-lead !rounded-[14px]" markClassName="-left-10 bottom-[-3rem] size-52 sm:-left-14 sm:size-72">
      <LeadFrame
        title={lead.orgName}
        line={<><p>{HOME.careerTitle}</p><p>{lead.season}, {date}</p></>}
        wideArt
        art={<Starters career={lead} />}
        actions={actions}
        foot={foot}
      />
    </ClubField>
  );
}
