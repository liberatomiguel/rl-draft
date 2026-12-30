"use client";

/** Player Career: the calendar. The next event leads; under it the season as a track, split by split, with who won what and how he did. */

import { useState } from "react";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { CUPS, PC_CUPS, PC_OFFICIAL, PC_TIME, type CupId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { homeRegion, nextCup, nextStop, seasonTrack, strongest, type SeasonPart, type WeekMark } from "@/engine/player/competeView";
import { showAt } from "@/engine/player/show";
import { cupLevel, fieldOf, isCup, isSmall, prospectPlace, rlcsReady, sideOf } from "@/engine/player/events";
import type { EventKind, PlayerSave, Show } from "@/engine/player/types";
import { teamId } from "@/engine/player/team";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon, CloseIcon, LockIcon, SwapIcon, TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { FieldRow } from "../home/Lead";
import { colorOf, eventName, num, placeText } from "../shared";
import { Crest, Ground } from "./bits";
import { DrawWindow } from "../event/DrawWindow";
import { dayText } from "./day";

function NextLead({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const A = C.ARENA;
  const x = nextStop(s);
  if (!x)
    return (
      <Ground c={colorOf(s)} className="rise-in p-4 sm:p-6">
        <h2 className="display text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{A.seasonOver}</h2>
        <p className="mt-2.5 text-[15px]">{A.seasonOverD}</p>
      </Ground>
    );
  const weeks = x.w - s.clock.w;
  const me = s.team ? teamId(s) : null;
  // The field is only drawn in its own week; before that, the teams to beat.
  const field = (weeks === 0 && (x.his || !isCup(x.kind)) ? fieldOf(s, x.kind) : isCup(x.kind) ? [] : strongest(s, homeRegion(s)).slice(0, 8).map(([id]) => sideOf(s, id))).map((t) => ({ id: t.real ? t.id : null, n: t.n, me: t.id === me }));
  const best = s.bests[x.kind];
  return (
    <Ground c={colorOf(s)} className="rise-in">
      <div className="grid gap-x-10 gap-y-5 p-4 max-sm:gap-y-3 sm:p-6 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <h2 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.95] max-sm:text-[1.75rem] sm:text-[3rem]">{eventName(C, x.kind, x.split)}</h2>
          <p className="mt-2.5 text-[15px] leading-snug max-sm:mt-2">{C.EVENT_DESC[x.kind]}</p>
          {x.his ? null : <p className="mt-2 text-[15px] font-semibold">{A.notHis}</p>}
          {best && x.his && x.kind !== "qualifier" ? <p className="mt-2 text-[15px] font-semibold max-sm:mt-1">{A.yourBest(placeText(C, x.kind, best))}</p> : null}
          {field.length ? (
            <div className="mt-4 max-sm:mt-3">
              <p className="mb-1.5 text-[13px]">{weeks === 0 ? C.DESK.field : A.toBeat}</p>
              <FieldRow teams={field} max={7} size="sm" />
            </div>
          ) : null}
        </div>
        <div className="flex items-end gap-3 md:flex-col md:items-end md:justify-between md:text-right">
          <p className="max-sm:flex max-sm:items-baseline max-sm:gap-2.5">
            <span className={cx("display block font-bold tabular-nums", weeks ? "text-[2.5rem] leading-[0.8] sm:text-[5.5rem]" : "text-[1.75rem] leading-[0.9] sm:text-[3rem]")}>{weeks || dayText(C, s, x.w)}</span>
            <span className="mt-2 block text-[15px] font-semibold max-sm:mt-0">{weeks ? A.weeksTo(weeks) : A.thisWeekend}</span>
          </p>
          {weeks ? <p className="text-[15px]">{dayText(C, s, x.w)}</p> : null}
        </div>
      </div>
    </Ground>
  );
}

/** One week of a split on the track. */
function Stop({ C, s, m, all, onOpen }: { C: PlayerCopy; s: PlayerSave; m: WeekMark; /** A phone has every week, not the RLCS alone. */ all: boolean; onOpen: (x: Show) => void }) {
  const A = C.ARENA;
  const now = m.state === "now";
  const past = m.state === "past" || (now && m.won !== null);
  const kind: EventKind | null = m.rlcs ?? (m.run && isCup(m.run.k) ? m.run.k : m.cup);
  const his = m.run && m.run.k === kind ? m.run : null;
  const big = m.rlcs === "regional" || m.rlcs === "major";
  const cupName = (k: CupId) => A.own[k] ?? A.short.cup;
  const name = kind ? (isCup(kind) ? cupName(kind) : A.short[kind]) : m.window ? A.short.window : null;
  const show = past ? showAt(s, m.w, kind) : null;
  return (
    <li aria-current={now ? "date" : undefined} title={kind ? eventName(C, kind) : undefined} className={cx("relative flex min-w-0 flex-col items-center gap-1.5 text-center", !all && !m.rlcs && !now && "max-sm:hidden", !all && !m.rlcs && now && "max-sm:order-last max-sm:col-span-5 max-sm:mt-1 max-sm:flex-row max-sm:gap-3 max-sm:text-left")}>
      {/* the line he moves along */}
      <span aria-hidden className={cx("absolute inset-x-0 top-6 h-0.5", past ? "bg-line-strong" : "bg-line", !all && !m.rlcs && "max-sm:hidden")} />
      {show ? <button type="button" aria-label={`${eventName(C, show.kind, show.split)}: ${C.SHOW.draw}`} title={C.SHOW.draw} onClick={() => onOpen(show)} className="absolute inset-0 z-10 rounded-lg hover:bg-white/[0.06]" /> : null}
      <span className="relative grid h-12 place-items-center">
        {m.won ? (
          <Crest t={m.won} size="sm" className={cx("!size-12", now && "ring-2 ring-ink")} />
        ) : m.locked ? (
          <span role="img" aria-label={A.locked} className={cx("grid place-items-center bg-raised text-faint ring-1 ring-line-strong", big ? "size-12 rounded-lg" : "size-8 rounded-full", now && "ring-2 ring-ink")}>
            <LockIcon className={big ? "size-5" : "size-4"} />
          </span>
        ) : big ? (
          <span className={cx("grid size-12 place-items-center rounded-lg", now ? "bg-ink text-bg" : "bg-raised text-faint ring-1 ring-line-strong")}>
            <TrophyIcon className={cx("size-6", m.rlcs === "major" && !now && "text-amber-300")} />
          </span>
        ) : his?.k === "qualifier" ? (
          <span className={cx("grid size-8 place-items-center rounded-full bg-raised ring-1 ring-line-strong", his.through ? "text-good" : "text-bad")}>{his.through ? <CheckIcon className="size-5" /> : <CloseIcon className="size-5" />}</span>
        ) : kind || m.window ? (
          <span className={cx("grid size-8 place-items-center rounded-full", now ? "bg-ink text-bg" : "bg-raised ring-1 ring-line-strong", !now && (past ? "text-sub" : "text-faint"))}>{kind ? <TrophyIcon className="size-4" /> : <SwapIcon className="size-4" />}</span>
        ) : (
          <span className={cx("rounded-full", now ? "size-5 bg-ink" : past ? "size-2.5 bg-line-strong" : "size-2.5 bg-raised ring-1 ring-line-strong")} />
        )}
      </span>
      <span className="min-w-0 max-w-full text-[13px] leading-tight">
        <span className={cx("block truncate font-semibold", m.locked ? "text-faint" : past || now ? "text-ink" : "text-sub")}>{name ?? (now ? A.now : "")}</span>
        <span className={cx("block sm:truncate", his ? (his.place === 1 || his.through ? "font-semibold text-good" : "font-semibold text-ink") : now ? "font-semibold text-ink" : "text-faint")}>
          {his ? (his.k === "qualifier" ? (his.through ? A.passed : A.outOf) : C.place(his.place)) : now && name ? A.now : kind || m.window ? dayText(C, s, m.w) : ""}
        </span>
        {m.locked && m.own ? <span className="block truncate font-semibold text-good">{cupName(m.own)}</span> : null}
      </span>
    </li>
  );
}

function Finals({ C, s, part }: { C: PlayerCopy; s: PlayerSave; part: SeasonPart }) {
  const A = C.ARENA;
  const worlds = part.weeks.find((m) => m.rlcs === "worlds")!;
  const his = worlds.run?.k === "worlds" ? worlds.run : null;
  const region = homeRegion(s);
  return (
    <div className={cx("flex items-center gap-4 rounded-lg p-4 max-sm:p-3 xl:flex-col xl:justify-center xl:text-center", part.now ? "picked" : "bg-white/[0.04]")}>
      {worlds.won ? <Crest t={worlds.won} size="lg" /> : worlds.locked ? <LockIcon className="size-10 shrink-0 text-faint sm:size-12 xl:size-16" /> : <TrophyIcon className={cx("size-10 shrink-0 sm:size-14 xl:size-20", worlds.off ? "text-faint" : "text-amber-300")} />}
      <div className="min-w-0">
        <p className="display text-xl font-bold leading-none text-ink">{C.EVENT.worlds}</p>
        <p className="mt-1.5 text-[13px] leading-snug text-sub">{worlds.off ? A.offWhy : worlds.won ? worlds.won.n : dayText(C, s, worlds.w)}</p>
        <p className="mt-0.5 text-[13px] font-semibold leading-snug text-ink">{worlds.off ? A.off : his ? C.place(his.place) : A.seats(PC_OFFICIAL.slots[region], C.WIRE.region[region].the)}</p>
      </div>
    </div>
  );
}

function Track({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const A = C.ARENA;
  const [open, setOpen] = useState<Show | null>(null);
  const parts = seasonTrack(s);
  const now = parts.find((p) => p.now)!;
  const splits = parts.filter((p) => p.split);
  const shut = !rlcsReady(s);
  const partName = now.split ? C.UI.split(now.split) : now.id === "pre" ? C.UI.preseason : C.UI.offseason;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title shrink-0">{seasonLabel(s.clock.s)}</h2>
        <span className="text-right text-[15px] text-sub">
          <span className="font-semibold text-ink">{partName}</span>, {A.weekOf(s.clock.w, PC_TIME.weeks)}
        </span>
      </div>
      {shut ? (
        <p className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-ink">
          <LockIcon className="size-4 shrink-0 text-faint" />
          {ageAt(s.clock.s) < PC_TIME.rlcsAge ? A.waitAge(PC_TIME.rlcsAge) : A.waitTeam}
        </p>
      ) : null}
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_11rem]">
        <div className="min-w-0 divide-y divide-line">
          {splits.map((p) => (
            <div key={p.id} className={cx("py-4 first:pt-1 last:pb-0 max-sm:py-2 sm:grid sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-3")}>
              <h3 className={cx("display text-lg font-bold leading-none max-sm:mb-1 max-sm:text-base sm:pt-4", p.now ? "text-ink" : "text-sub")}>{C.UI.split(p.split)}</h3>
              <ol className="grid grid-cols-5 gap-y-3 sm:grid-cols-10">
                {p.weeks.map((m) => (
                  <Stop key={m.w} C={C} s={s} m={m} all={shut} onOpen={setOpen} />
                ))}
              </ol>
            </div>
          ))}
        </div>
        <Finals C={C} s={s} part={parts[4]} />
      </div>
      <DrawWindow C={C} s={s} x={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/** How well he played, event by event: a bar for each rating, the place under it. */
/** The latest events the board has room for, by screen. */
const ON_DESK = 7;
const ON_PHONE = 4;

function Ratings({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const A = C.ARENA;
  const runs = (s.runs ?? []).filter((r) => r.rating > 0);
  if (!runs.length) return null;
  const last = runs.slice(-ON_DESK);
  const mean = runs.reduce((a, r) => a + r.rating, 0) / runs.length;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{A.ratings}</h2>
        <span className="text-[15px] text-sub">
          {A.mean} <span className="font-semibold tabular-nums text-ink">{num(C, mean, 1)}</span>
        </span>
      </div>
      <ol className="flex items-end gap-1.5">
        {last.map((r, i) => {
          const won = r.place === 1 && r.k !== "qualifier";
          return (
            <li key={`${r.w}:${r.k}`} title={eventName(C, r.k, r.split)} className={cx("flex min-w-0 max-w-28 flex-1 flex-col text-center", i < last.length - ON_PHONE && "max-sm:hidden")}>
              <span className="flex h-28 flex-col justify-end">
                <span className="text-[15px] font-bold tabular-nums text-ink">{num(C, r.rating, 1)}</span>
                <span aria-hidden className={cx("mt-1 block rounded-t", won ? "bg-amber-400" : "bg-blue")} style={{ height: `${Math.max(4, ((r.rating - 3) / 6) * 84)}px` }} />
              </span>
              <span className="border-t border-line-strong pt-1.5 text-[13px] leading-tight">
                <span className="block truncate font-semibold text-ink">{r.k === "qualifier" ? (r.through ? A.passed : A.outOf) : C.place(r.place)}</span>
                <span className="block truncate text-sub">{isCup(r.k) ? A.short.cup : A.short[r.k]}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** The best he has done on each stage of the RLCS, all seasons. */
function Bests({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const A = C.ARENA;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{A.bests}</h2>
      <ul className="mt-2 divide-y divide-line">
        {(["regional", "major", "worlds"] as const).map((k) => {
          const best = s.bests[k];
          const won = s.titles.filter((t) => t.kind === k).length;
          return (
            <li key={k} className="flex min-h-14 items-center gap-3 py-2">
              <TrophyIcon className={cx("size-6 shrink-0", won ? "text-amber-300" : best ? "text-ink" : "text-faint")} />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold leading-tight text-ink">{C.EVENT[k]}</span>
                {won ? <span className="block text-[13px] text-sub">{A.titles(won)}</span> : null}
              </span>
              <span className={cx("display text-xl font-bold leading-none", best ? "text-ink" : "text-faint")}>{best ? C.place(best) : A.notYet}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Amateur({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  const A = C.ARENA;
  const next = nextCup(s);
  const cups = (Object.keys(CUPS) as CupId[]).filter((c) => c !== "invite" && c !== "open" && !isSmall(c)).sort((a, b) => PC_CUPS.need[a] - PC_CUPS.need[b]);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {T.prospect}
        <Hint label={T.prospect}>{T.prospectNote}</Hint>
      </h2>
      <div className="mt-3 flex items-end gap-4">
        <span className="display text-[3.25rem] font-bold tabular-nums leading-[0.85] text-ink">#{num(C, prospectPlace(s.prospect))}</span>
        <span className="text-[15px] text-sub">{A.points(s.prospect)}</span>
      </div>
      {next ? (
        <>
          <ProgressBar value={s.prospect / (s.prospect + next.need)} tone="blue" className="mt-4 !h-1.5" label={C.EVENT[next.cup]} />
          <p className="mt-2 text-[15px] text-ink">{A.toCup(next.need, C.EVENT[next.cup])}</p>
        </>
      ) : null}
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {cups.map((c) => {
          const open = s.prospect >= PC_CUPS.need[c];
          return (
            <li key={c} className="flex min-h-12 items-center gap-3 py-2 text-[15px]">
              <span className="min-w-0 flex-1">
                <span className={cx("block font-semibold leading-tight", open ? "text-ink" : "text-sub")}>{C.EVENT[c]}</span>
                <span className="block text-[13px] text-sub">{open ? C.HOME.field(Math.round(cupLevel(s, c))) : T.cupNeed(PC_CUPS.need[c])}</span>
              </span>
              {open ? <span className="font-semibold tabular-nums text-ink">{formatMoney(CUPS[c].prize, { compact: true })}</span> : <LockIcon className="size-4 text-faint" />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Calendar({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const amateur = s.team?.kind !== "org" && !s.proRegional;
  const runs = Boolean(s.runs?.some((r) => r.rating > 0));
  const phone = usePhoneView(["season", "results"] as const);
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.NAV.page.calendar} value={phone.view} onChange={phone.setView} items={[{ value: "season", label: C.PHONE.season }, { value: "results", label: C.PHONE.results }]} />
      <div className={phone.only("season")}><NextLead C={C} s={s} /></div>
      <div className={phone.only("season")}><Track C={C} s={s} /></div>
      <div className={cx(phone.only("results"), "grid grid-cols-[minmax(0,1fr)] items-start gap-4", runs && "xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]")}>
        <Ratings C={C} s={s} />
        {amateur ? <Amateur C={C} s={s} /> : <Bests C={C} s={s} />}
      </div>
    </div>
  );
}
