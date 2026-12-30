"use client";

/** Player Career: the RLCS. Where his team stands in the race leads; then the table of any region with its seats, his rival and who has won what. */

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { PC_TIME, REGIONS_PC } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel, weekInfo } from "@/engine/player/calendar";
import { homeRegion, raceOf, type Race, type RaceBy, type RaceRow } from "@/engine/player/competeView";
import { rivalTeam, rlcsReady } from "@/engine/player/events";
import { overallOf } from "@/engine/player/growth";
import { calledOff } from "@/engine/player/press";
import { rivalOn } from "@/engine/player/team";
import type { PlayerSave, Region, Show } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { TrophyIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { TeamMark, colorOf, eventName, go, num, turn } from "../shared";
import { DrawWindow } from "../event/DrawWindow";
import { dayText } from "./day";
import { Crest, Ground, barOf, colorOfTeam } from "./bits";
import { WorldBest } from "./WorldBest";

/** The race that matters now: the Major while its split is on, Worlds from the last one on. */
const raceNow = (s: PlayerSave): RaceBy => {
  const i = weekInfo(s.clock.w, s.clock.s);
  return calledOff(s) || (i.split && i.offset <= 9) ? "split" : "season";
};

function RaceLead({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const A = C.ARENA;
  const region = homeRegion(s);
  const c = colorOf(s);
  const by = raceNow(s);
  if (!rlcsReady(s)) {
    const years = PC_TIME.rlcsAge - ageAt(s.clock.s);
    return (
      <Ground c={c} className="rise-in flex flex-wrap items-center justify-between gap-x-8 gap-y-4 p-4 sm:p-6">
        <div className="min-w-0 flex-1 basis-72">
          <h2 className="display text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{years > 0 ? A.waitAge(PC_TIME.rlcsAge) : A.waitTeam}</h2>
          <p className="mt-2.5 text-[15px] leading-snug">{years > 0 ? A.waitAgeD(years) : A.waitTeamD}</p>
        </div>
        {years > 0 || s.path.ch < 2 ? null : (
          <button type="button" className="club-button max-sm:w-full" onClick={() => go("team", s.offers.length ? "offers" : "interest")}>
            {A.findTeam}
          </button>
        )}
      </Ground>
    );
  }
  const race = raceOf(s, region, by);
  const me = race.mine;
  const team = { id: s.team!.org && s.scene.orgs[s.team!.org]?.real ? s.team!.org : null, n: s.team!.name };
  const to = by === "split" ? "major" : "worlds";
  return (
    <Ground c={c} className="rise-in">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5 p-4 sm:p-6">
        <div className="flex min-w-0 flex-1 basis-80 items-center gap-4 sm:gap-6">
          <Crest t={team} size="lg" className="sm:!size-24" />
          <div className="min-w-0">
            <h2 className="display text-balance text-[1.4rem] font-bold uppercase leading-[0.95] sm:text-[2.5rem]">{(race.blank ? A.raceOpen : race.next ? (me!.in ? A.inside : A.outside) : me!.in ? A.through : A.missed)(to)}</h2>
            <p className="mt-2 text-[15px] leading-snug">{race.blank ? A.raceOpenD : A.gap(me!.in, race.gap, race.slots)}</p>
            {race.next ? <p className="mt-1 text-[15px] font-semibold leading-snug">{A.nextPoints(C.EVENT[race.next.official!], dayText(C, s, race.next.w))}</p> : null}
          </div>
        </div>
        {race.blank ? null : (
          <p className="text-right">
            <span className="display block text-[4rem] font-bold tabular-nums leading-[0.8] sm:text-[5.5rem]">{A.nth(me!.place)}</span>
            <span className="mt-2 block text-[15px] font-semibold">{A.pts(me!.p)}</span>
          </p>
        )}
      </div>
    </Ground>
  );
}

export function Row({ C, r, top, blank, late }: { C: PlayerCopy; r: RaceRow; top: number; blank: boolean; /** On a phone it waits for "Show more". */ late?: boolean }) {
  return (
    <li className={cx("flex min-h-11 items-center gap-3 rounded-md px-2 text-[15px] max-sm:min-h-10", r.me && "bg-picked", late && "max-sm:hidden")}>
      <span className={cx("display w-6 shrink-0 text-right text-lg font-bold tabular-nums leading-none", r.in ? "text-ink" : "text-faint")}>{r.place}</span>
      <TeamMark id={r.ref.id} name={r.ref.n} size="sm" className="shrink-0" />
      <span className={cx("min-w-0 flex-1 truncate", r.me || r.in ? "font-semibold text-ink" : "text-sub")}>{r.ref.n}</span>
      {/* each team's points in its own colour */}
      <span aria-hidden className="h-2 w-[14%] shrink-0 overflow-hidden rounded-full bg-white/[0.06] sm:w-[38%]">
        <span className="block h-full rounded-full" style={{ width: `${Math.max(2, blank ? ((r.p - 55) / 45) * 100 : (r.p / Math.max(1, top)) * 100)}%`, background: barOf(r.ref) }} />
      </span>
      <span className="w-8 shrink-0 text-right font-bold tabular-nums text-ink">{num(C, r.p)}</span>
    </li>
  );
}

const SHOWN = 12;
/** Of those, the rows a phone opens with, besides the seats and his own. */
const PHONE_SHOWN = 8;

function Table({ C, s, region, by: asked, show }: { C: PlayerCopy; s: PlayerSave; region: Region; by: RaceBy; show: (r: Region, by: RaceBy) => void }) {
  const T = C.COMPETE;
  const A = C.ARENA;
  const [all, setAll] = useState(false);
  // Nobody races for a Worlds that will not be played.
  const off = calledOff(s);
  const by: RaceBy = off ? "split" : asked;
  const race: Race = raceOf(s, region, by);
  const shown = race.rows.slice(0, SHOWN);
  const out = race.mine && race.mine.place > SHOWN ? race.mine : null;
  const late = (r: RaceRow) => !all && !r.me && !r.in && r.place > PHONE_SHOWN;
  const seats = race.blank ? 0 : Math.max(...shown.filter((r) => r.in).map((r) => r.place), 0);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{race.blank ? T.strongest : T.standings}</h2>
        <Tabs
          size="sm"
          label={A.raceLabel}
          items={[
            { value: "split" as const, label: C.EVENT.major },
            ...(off ? [] : [{ value: "season" as const, label: C.EVENT.worlds }]),
          ]}
          value={by}
          onChange={(x) => show(region, x)}
        />
      </div>
      <Tabs size="sm" label={T.region} items={REGIONS_PC.map((r) => ({ value: r, label: r }))} value={region} onChange={(x) => show(x, by)} />
      <ol className="mt-2">
        {shown.map((r) => [
          <Row key={r.id} C={C} r={r} top={race.rows[0].p} blank={race.blank} late={late(r)} />,
          r.place === seats ? (
            <li key="line" className="my-1.5 flex items-center gap-3 px-2 text-[13px] font-semibold text-ink">
              <span>{A.line(race.slots, by === "split" ? "major" : "worlds")}</span>
              <span aria-hidden className="h-0.5 flex-1 bg-ink" />
            </li>
          ) : null,
        ])}
        {out ? (
          <li className="mt-1 border-t border-line pt-1">
            <ol>
              <Row C={C} r={out} top={race.rows[0].p} blank={race.blank} />
            </ol>
          </li>
        ) : null}
      </ol>
      {shown.some(late) ? (
        <Button full size="sm" className="mt-2 sm:hidden" onClick={() => setAll(true)}>
          {C.PHONE.more}
        </Button>
      ) : null}
      {race.blank ? <p className="mt-3 px-2 text-[15px] text-sub max-sm:hidden">{T.noPoints}</p> : null}
    </section>
  );
}

function Rival({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  const p = s.scene.players[s.rival.id];
  if (!p) return null;
  const ref = rivalTeam(s);
  const org = ref ? s.scene.orgs[ref] : null;
  const rows = [
    { n: s.me.name, c: s.me.country as string | undefined, o: Math.floor(overallOf(s.me.attrs)), team: s.team ? { id: s.team.org, n: s.team.name } : null, w: s.rival.w },
    { n: p.n, c: p.c, o: Math.floor(p.o), team: org ? { id: org.ref, n: org.n } : null, w: s.rival.l },
  ];
  const played = s.rival.w + s.rival.l > 0;
  return (
    <section className="panel overflow-hidden">
      <h2 className="card-title px-4 pt-4 sm:px-5 sm:pt-5">{T.rival}</h2>
      <ul className="mt-3 divide-y divide-line">
        {rows.map((r, i) => {
          const c = i === 0 ? colorOf(s) : r.team ? colorOfTeam(r.team) : null;
          return (
            <li key={r.n} className="flex items-stretch">
              <span className="grid w-20 shrink-0 place-items-center py-3" style={{ background: c?.field ?? "#26345f" }}>
                {r.team ? <Crest t={r.team} size="md" /> : <span className="display text-3xl font-bold leading-none" style={{ color: c?.ink ?? "#f3f5fb" }}>{r.n.charAt(0)}</span>}
              </span>
              <span className="flex min-w-0 flex-1 items-center gap-3 px-4">
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[17px] font-semibold text-ink">
                    <span className="truncate">{r.n}</span>
                    {r.c ? <CountryChip code={r.c} /> : null}
                  </span>
                  <span className="block truncate text-[13px] text-sub">{r.team ? r.team.n : C.UI.noTeam}</span>
                </span>
                <span className="text-right text-[13px] text-sub">
                  {C.UI.overall} <span className="display block text-xl font-bold tabular-nums leading-none text-ink">{r.o}</span>
                </span>
                {played ? <span className={cx("display w-9 text-right text-4xl font-bold tabular-nums leading-none", r.w >= Math.max(s.rival.w, s.rival.l) ? "text-ink" : "text-faint")}>{r.w}</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="px-4 py-3 text-[13px] text-sub sm:px-5">{played ? C.ARENA.metRival(s.rival.w + s.rival.l) : C.ARENA.neverMet}</p>
    </section>
  );
}

function Shelf({ C, s, region }: { C: PlayerCopy; s: PlayerSave; region: Region }) {
  const T = C.COMPETE;
  const drawOf = (c: PlayerSave["champions"][number]) => s.shows?.find((x) => x.s === s.clock.s && x.kind === c.k && x.split === c.split && (c.r === null || x.region === c.r)) ?? null;
  // The newest first; the same event of the other regions belongs to their own tab.
  const now = s.champions.filter((c) => c.r === null || c.r === region).reverse();
  const [open, setOpen] = useState<Show | null>(null);
  const refOf = (ref: string, n: string) => ({ id: s.scene.orgs[ref]?.real ? ref : null, n });
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{T.champions}</h2>
      {now.length ? (
        <ul className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 xl:grid-cols-2">
          {now.map((c, i) => {
            const his = s.team?.name === c.n;
            return (
              <li key={i} className={cx("flex min-w-0 items-center gap-2 rounded-lg p-2.5 sm:gap-3", his ? "bg-picked" : "bg-white/[0.04]")}>
                <Crest t={refOf(c.ref, c.n)} />
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold leading-tight text-ink">{c.n}</span>
                  <span className="mt-0.5 block text-[13px] leading-tight text-sub">{eventName(C, c.k, c.split)}</span>
                  {drawOf(c) ? (
                    <button type="button" onClick={() => setOpen(drawOf(c))} className="mt-1 text-[13px] font-semibold text-ink underline underline-offset-4">
                      {C.SHOW.draw}
                    </button>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{T.noChampions}</p>
      )}
      <DrawWindow C={C} s={s} x={open} onClose={() => setOpen(null)} />
      {s.worldsWinners.length ? (
        <>
          <h3 className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-[15px] font-semibold text-ink">
            <TrophyIcon className="size-5 text-amber-300" />
            {T.past}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
            {s.worldsWinners.slice(0, 8).map((w) => (
              <li key={w.s} className="flex items-center gap-2.5">
                <Crest t={refOf(w.ref, w.n)} />
                <span className="text-[13px] leading-tight text-sub">
                  <span className="block font-semibold text-ink">{w.n}</span>
                  {seasonLabel(w.s)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}

/** The table on screen is in the address: `#compete/rlcs-EU-season`. */
export function Rlcs({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const [, r, race] = view.split("-");
  const region = REGIONS_PC.find((x) => x === r) ?? homeRegion(s);
  const by: RaceBy = race === "split" || race === "season" ? race : raceNow(s);
  const phone = usePhoneView(["table", "best", "champions"] as const);
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.NAV.page.rlcs} value={phone.view} onChange={phone.setView} items={[{ value: "table", label: C.PHONE.table }, { value: "best", label: C.PHONE.best }, { value: "champions", label: C.PHONE.champions }]} />
      <div className={phone.only("table")}><RaceLead C={C} s={s} /></div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="min-w-0 sm:space-y-4">
          <div className={phone.only("table")}><Table C={C} s={s} region={region} by={by} show={(x, y) => turn("compete", `rlcs-${x}-${y}`)} /></div>
          <div className={phone.only("best")}><WorldBest C={C} s={s} /></div>
        </div>
        <div className={cx("min-w-0 space-y-4", phone.only("champions"))}>
          <Shelf C={C} s={s} region={region} />
          {rivalOn(s) ? <Rival C={C} s={s} /> : null}
        </div>
      </div>
    </div>
  );
}
