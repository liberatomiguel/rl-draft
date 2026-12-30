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
import { SAVE_PLACES } from "@/config/saves";
import { readAllCareers, readHomeCareers, type HomeCareerInfo, type HomeClubCareer, type HomePlayerCareer } from "@/lib/homeCareers";
import { garageSupported } from "@/lib/garage/engine";
import { openCareer } from "@/lib/openCareer";
import { playerColorOf } from "@/lib/playerColor";
import { careersSettled } from "@/store/cloudRefresh";
import { useSettings } from "@/store/settingsStore";
import type { SpecialRarity } from "@/engine/types";
import { ClubField } from "@/components/career/ClubField";
import { RankArt } from "@/components/cards/ClimbCards";
import { SkinCard } from "@/components/cards/SkinCard";
import { CountryChip } from "@/components/ui/Badge";
import { LookStill } from "@/components/garage/Car";
import { AppLink } from "@/components/ui/AppLink";
import { RankBadge } from "@/components/ui/RankBadge";
import { CareerDoor } from "./HomeModes";
import { LeadFrame, leadAction, leadSecond } from "./HomeLead";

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

/** A better player wears a rarer card. */
const RARITY_FROM: readonly [min: number, rarity: SpecialRarity][] = [[95, "legendary"], [88, "mythic"], [78, "epic"], [66, "breakout"], [0, "rare"]];

/** The player's own card: his car, with his rank under the overall. */
function PlayerArt({ career }: { career: HomePlayerCareer }) {
  const { STAT_LABELS } = useCopy();
  const [drawn] = useState(garageSupported);
  return (
    <div className="grid h-full place-items-center py-3 pr-4 sm:py-5 sm:pr-6">
      <div className="w-[6.4rem] sm:w-[11.5rem]">
        <SkinCard
          id={career.name}
          rarity={RARITY_FROM.find(([min]) => career.overall >= min)![1]}
          overall={career.overall}
          name={career.name}
          corner={<CountryChip code={career.country} />}
          under={drawn ? <RankBadge rank={{ id: career.rank.id, label: "" }} variant="menu" size="sm" className="mt-1 !size-6 sm:!size-9" /> : null}
          art={drawn ? <div className="absolute inset-0 grid place-items-center"><LookStill look={career.car} className="w-[108%] -translate-y-[6%] sm:-translate-y-[14%]" /></div> : <RankArt rank={career.rank.id} className="!w-[58%] sm:-translate-y-[14%]" />}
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

/** `waiting`: careers of the account that do not fit on this device. */
export function HomeCareer({ waiting = 0 }: { waiting?: number }) {
  const { HOME } = useCopy();
  const F = HOME.careerFacts;
  const lang = useSettings((s) => s.lang);
  const router = useRouter();
  const [all, setAll] = useState<HomeCareerInfo[] | null>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const read = () => setAll(readAllCareers());
    const timer = window.setTimeout(read, 0);
    window.addEventListener("storage", read);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", read);
    };
  }, []);

  if (!all) return <div className="panel min-h-[18rem] animate-pulse sm:min-h-[19rem]" aria-busy />;
  const [lead] = readHomeCareers(all);
  if (!lead) return <CareerDoor />;

  // The account speaks first: "Continue" is the career played last on any device.
  const go = () => {
    setOpening(true);
    void careersSettled()
      .then(() => openCareer(readHomeCareers()[0] ?? lead))
      .then((href) => router.push(href));
  };
  const quiet = leadSecond("!bg-[color-mix(in_srgb,var(--club-ink)_13%,transparent)] !text-[var(--club-ink)] hover:!bg-[color-mix(in_srgb,var(--club-ink)_20%,transparent)] !px-1 !text-[13px] !tracking-normal");
  const actions = (
    <div className="space-y-2">
      <button type="button" disabled={opening} onClick={go} className={leadAction("!bg-[var(--club-ink)] !text-[var(--club)] hover:opacity-90")}>{HOME.careerContinue}</button>
      <div className="grid grid-cols-2 gap-2 lg:max-xl:grid-cols-1">
        <AppLink href="/career/saves" className={quiet}>{HOME.careerSaves}</AppLink>
        <AppLink href={all.length < SAVE_PLACES ? "/career/new" : "/career/saves"} className={quiet}>{HOME.careerNew}</AppLink>
      </div>
      {waiting > 0 ? (
        <AppLink href="/career/saves" className="block text-[13px] font-semibold leading-snug underline underline-offset-2" role="status">{HOME.careerWaiting(waiting)}</AppLink>
      ) : null}
    </div>
  );

  if (lead.kind === "player") {
    const color = playerColorOf(lead);
    return (
      <div className="club-field rounded-[14px]" data-club-ink={color.tone} style={{ "--club": color.field, "--club-ink": color.ink } as CSSProperties}>
        <LeadFrame
          tall
          title={lead.name}
          line={<><p>{HOME.playerTitle}, {lead.season}</p><p className="truncate font-bold">{lead.team ?? F.noTeam}</p></>}
          facts={<Facts items={[["MMR", String(lead.rank.mmr)], [F.fans, count(lead.fans)], ...(lead.titles ? [[F.titles, String(lead.titles)] as [string, string]] : [])]} />}
          art={<PlayerArt career={lead} />}
          actions={actions}
        />
      </div>
    );
  }
  const { y, m, d } = lead.date;
  const date = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", timeZone: "UTC" }).format(Date.UTC(y, m - 1, d));
  return (
    <ClubField identity={lead.identity} className="club-lead !rounded-[14px]" markClassName="-left-10 bottom-[-3rem] size-52 sm:-left-14 sm:size-72">
      <LeadFrame
        tall
        title={lead.orgName}
        line={<><p>{HOME.careerTitle}</p><p>{lead.season}, {date}</p></>}
        wideArt
        art={<Starters career={lead} />}
        actions={actions}
      />
    </ClubField>
  );
}
