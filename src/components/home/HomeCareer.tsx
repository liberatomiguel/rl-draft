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
import { readAllCareers, readHomeCareers, type HomeCareerInfo, type HomeClubCareer, type HomePlayerCareer } from "@/lib/homeCareers";
import { garageSupported } from "@/lib/garage/engine";
import { openCareer } from "@/lib/openCareer";
import { clubColorOf } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { useSettings } from "@/store/settingsStore";
import type { SpecialRarity } from "@/engine/types";
import { ClubField } from "@/components/career/ClubField";
import { RankArt } from "@/components/cards/ClimbCards";
import { SkinCard } from "@/components/cards/SkinCard";
import { CountryChip } from "@/components/ui/Badge";
import { LookStill } from "@/components/garage/Car";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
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

const CAREER_BLUE = "#1f52e0";
const DRAFT_ORANGE = "#ff6a1a";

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

export function HomeCareer() {
  const { HOME } = useCopy();
  const F = HOME.careerFacts;
  const lang = useSettings((s) => s.lang);
  const router = useRouter();
  const [all, setAll] = useState<HomeCareerInfo[] | null>(null);
  const [listing, setListing] = useState(false);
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

  if (!all) return <div className="panel min-h-[15.5rem] animate-pulse sm:min-h-[19rem]" aria-busy />;
  const [lead, other] = readHomeCareers(all);
  if (!lead) return <CareerDoor />;

  const go = (career: HomeCareerInfo) => {
    setOpening(true);
    void openCareer(career).then((href) => router.push(href));
  };
  const actions = (
    <>
      <button type="button" disabled={opening} onClick={() => go(lead)} className={leadAction("!bg-[var(--club-ink)] !text-[var(--club)] hover:opacity-90")}>{HOME.careerContinue}</button>
      <AppLink href="/career/new" className={leadSecond("!bg-[color-mix(in_srgb,var(--club-ink)_13%,transparent)] !text-[var(--club-ink)] hover:!bg-[color-mix(in_srgb,var(--club-ink)_20%,transparent)]")}>{HOME.careerNew}</AppLink>
    </>
  );
  const row = "flex min-h-12 w-full items-center gap-3 px-4 text-left sm:px-6";
  const foot = (
    <div className="divide-y divide-white/15 bg-paper-ink text-white">
      {other ? (
        <button type="button" disabled={opening} onClick={() => go(other)} className={row}>
          <span className="min-w-0 truncate text-[15px] font-semibold">{other.kind === "club" ? other.orgName : other.name}</span>
          <span className="min-w-0 truncate text-sm text-white/75">{other.kind === "club" ? other.season : HOME.playerTitle}</span>
          <span className="ml-auto flex shrink-0 items-center gap-1.5 text-sm font-semibold">{HOME.careerContinue}<ChevronRightIcon className="size-4" /></span>
        </button>
      ) : null}
      <button type="button" onClick={() => setListing(true)} className={cx(row, "justify-between text-sm font-semibold")}>
        {HOME.careerSaves(all.length)}
        <ChevronRightIcon className="size-4" />
      </button>
      <Modal open={listing} title={HOME.careerSavesTitle} onClose={() => setListing(false)}>
        <ul className="space-y-2">
          {all.map((c) => {
            const color = clubColorOf(c.kind === "club" ? c.identity : { ...(c.org ? { realOrgRef: c.org } : {}), colors: { primary: c.color } });
            return (
              <li key={`${c.kind}${c.slot}`}>
                <button type="button" disabled={opening} onClick={() => go(c)} className="flex min-h-16 w-full items-center gap-3 rounded-lg bg-white/[0.04] p-2 pr-3 text-left transition-colors hover:bg-white/[0.08]">
                  <span aria-hidden className="display grid size-12 shrink-0 place-items-center rounded-md text-lg font-bold tabular-nums" style={{ background: color.field, color: color.ink }}>{c.kind === "club" ? c.identity.abbrev : c.overall}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-ink">{c.kind === "club" ? c.orgName : c.name}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-sub">{c.kind === "club" ? HOME.careerTitle : HOME.playerTitle}, {c.season}{c.over ? `, ${HOME.careerOver}` : ""}</span>
                  </span>
                  <ChevronRightIcon className="size-4 shrink-0 text-faint" />
                </button>
              </li>
            );
          })}
        </ul>
        {all.some((c) => c.kind === "club") ? <AppLink href="/career/saves" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-sub hover:text-ink">{HOME.careerManage}</AppLink> : null}
      </Modal>
    </div>
  );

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
