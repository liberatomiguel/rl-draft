"use client";

/**
 * Player Career: the Majors and the Worlds (PC133). The way in when he plays one, on the broadcast's blue with the
 * trophy and the whole field; and the night he only watched one: the champion on its colour, the bracket and what was said.
 */

import { useEffect, type ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { REGIONS_PC } from "@/config/playerCareer";
import { isFriendSide } from "@/engine/player/early";
import { isRivalSide } from "@/engine/player/events";
import { finalOf } from "@/engine/player/show";
import { rivalOn } from "@/engine/player/team";
import type { EventState, PlayerSave, Show, WireRef } from "@/engine/player/types";
import { wireOf } from "@/engine/player/wire";
import { wireText } from "@/content/player/wireText";
import { TrophyIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Crest, Dock, Ground, colorOfTeam } from "../compete/bits";
import { eventName, go, num } from "../shared";
import { Draw, drawnOf } from "./Bracket";

const refOf = (s: PlayerSave, t: { id: string; n: string }): WireRef => ({ id: s.scene.orgs[t.id]?.real ? t.id : null, n: t.n });
export const isBigEvent = (k: string): k is "major" | "worlds" => k === "major" || k === "worlds";

/** Paper from the roof, for the one who lifts it. It falls once; transform and opacity only. */
export function Paper() {
  return (
    <span aria-hidden className="paper">
      {Array.from({ length: 26 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${((i * 13) % 20) / 10}s`, animationDuration: `${2.6 + ((i * 7) % 14) / 10}s`, ["--turn" as string]: `${(i % 2 ? 1 : -1) * (240 + ((i * 53) % 300))}deg` }} data-tint={i % 4} />
      ))}
    </span>
  );
}

/** The blue floor of the event, with its cup. */
function Floor({ children, side }: { children: ReactNode; side?: ReactNode }) {
  return (
    <div className="stage rise-in">
      <TrophyIcon className="pointer-events-none absolute -right-10 -top-8 -z-[1] size-[19rem] opacity-15 sm:-right-6 sm:-top-14 sm:size-[30rem]" />
      <div className="px-4 pb-4 pt-6 sm:px-8 sm:pb-8 sm:pt-10">{children}</div>
      {side}
    </div>
  );
}

/** Before his first series: where he is, who came, and the ones he should look at twice. */
export function Opening({ C, s, ev, onGo }: { C: PlayerCopy; s: PlayerSave; ev: EventState; onGo: () => void }) {
  const K = C.SHOW;
  const kind = ev.kind as "major" | "worlds";
  const mine = ev.teams[ev.mine];
  const best = [...ev.teams].filter((t) => t !== mine).sort((a, b) => b.s - a.s)[0];
  const rival = rivalOn(s) ? ev.teams.find((t) => t !== mine && isRivalSide(s, t.id)) : undefined;
  const friend = s.friend ? ev.teams.find((t) => t !== mine && isFriendSide(s, t.id)) : undefined;
  const first = (s.runs ?? []).every((r) => r.k !== kind) && s.bests[kind] === undefined;
  const watch = [best && { t: best, d: K.favourite }, rival && rival !== best && { t: rival, d: K.rival(s.rival.name) }, friend && { t: friend, d: K.friend(s.friend!.name) }].filter((x) => x !== undefined && x !== false);
  useEffect(() => sfx.start(), []);
  const start = (
    <button type="button" autoFocus className="club-button" onClick={onGo}>
      {K.enter}
    </button>
  );
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <Floor>
        <p className="text-[17px] font-semibold">{first ? K.first[kind] : K.again[kind]}</p>
        <h1 className="display mt-2 text-balance text-[3.25rem] font-bold uppercase leading-[0.85] sm:text-[7rem]">{eventName(C, ev.kind, ev.split)}</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-snug sm:text-[17px]">{K.about[kind](ev.teams.length)}</p>
        <div className="mt-6 flex items-center gap-4">
          <Crest t={refOf(s, mine)} size="lg" />
          <span className="min-w-0">
            <span className="display block truncate text-[1.75rem] font-bold uppercase leading-none sm:text-[2.25rem]">{mine.n}</span>
            <span className="mt-1.5 block text-[15px]">{K.seed(ev.mine + 1)}</span>
          </span>
        </div>
        <div className="mt-7 max-sm:hidden" style={{ ["--club" as string]: "#1f52e0", ["--club-ink" as string]: "#ffffff" }}>
          {start}
        </div>
      </Floor>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{K.field}</h2>
          <ul className="mt-3 space-y-3">
            {REGIONS_PC.map((r) => ({ r, list: ev.teams.filter((t) => t.r === r) }))
              .filter((x) => x.list.length)
              .map(({ r, list }) => (
                <li key={r} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <span className="text-[13px] leading-tight text-sub">{C.WIRE.region[r].n}</span>
                  <span className="flex flex-wrap gap-1.5">
                    {list.map((t) => (
                      <Crest key={t.id} t={refOf(s, t)} size="sm" className={cx(t === mine && "ring-2 ring-ink")} />
                    ))}
                  </span>
                </li>
              ))}
          </ul>
        </section>
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{K.watch}</h2>
          <ul className="mt-2 divide-y divide-line">
            {watch.map(({ t, d }) => (
              <li key={t.id} className="flex items-center gap-3 py-3 last:pb-0">
                <Crest t={refOf(s, t)} size="md" />
                <span className="min-w-0">
                  <span className="block truncate text-[17px] font-semibold leading-tight text-ink">{t.n}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-sub">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Dock c={{ field: "#1f52e0", ink: "#ffffff" } as Parameters<typeof Dock>[0]["c"]}>
        <button type="button" className="club-button w-full" onClick={onGo}>
          {K.enter}
        </button>
      </Dock>
    </div>
  );
}

/** What the newsroom wrote about it, without the result: that is the page itself. */
function Told({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Show }) {
  const list = wireOf(s)
    .filter((n) => n.w === x.w && n.s === x.s && n.p.kind === x.kind && n.k !== "result")
    .slice(0, 3);
  if (!list.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.SHOW.told}</h2>
      <ul className="mt-2 divide-y divide-line">
        {list.map((n) => (
          <li key={n.id} className="flex items-center gap-3 py-3 last:pb-0">
            {n.refs[0] ? <Crest t={n.refs[0]} size="sm" /> : null}
            <span className="text-[15px] leading-snug text-ink">{wireText(C, n).title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A Major or a Worlds played without him. */
export function Watched({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Show }) {
  const K = C.SHOW;
  const won = x.teams[x.won];
  const ref = refOf(s, won);
  const c = colorOfTeam(ref);
  const fin = finalOf(x);
  const home = won.r === (s.team?.region ?? s.me.region);
  useEffect(() => sfx.win(), []);
  const on = () => {
    playerActions.endWatch();
    go("home");
  };
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <Ground c={c} className="rise-in relative overflow-hidden">
        <Paper />
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 p-4 sm:p-8">
          <Crest t={ref} size="xl" className="max-sm:!size-20" />
          <div className="min-w-0 flex-1 basis-72">
            <p className="flex items-center gap-2 text-[17px] font-semibold">
              <TrophyIcon className="size-6 shrink-0" />
              {K.champion(eventName(C, x.kind, x.split))}
            </p>
            <h1 className="display mt-2 text-balance text-[2.75rem] font-bold uppercase leading-[0.88] [overflow-wrap:anywhere] sm:text-[5rem]">{won.n}</h1>
            {x.names?.length ? <p className="mt-3 text-[17px] font-semibold">{x.names.join(", ")}</p> : null}
            <p className="mt-1.5 text-[15px] leading-snug">{[fin ? K.final(x.teams[fin.down].n, `${fin.w[0]}:${fin.w[1]}`) : "", home ? K.home : ""].filter(Boolean).join(" ")}</p>
          </div>
          {x.mvp ? (
            <p className="sm:text-right">
              <span className="block text-[15px] font-semibold">{C.REPORT.mvp}</span>
              <span className="display mt-1 block text-[1.75rem] font-bold leading-none">{x.mvp.n}</span>
              <span className="mt-1.5 block text-[15px]">{`${C.UI.rating} ${num(C, x.mvp.rating, 1)}`}</span>
            </p>
          ) : null}
        </div>
        <div className="px-4 pb-5 max-sm:hidden sm:px-8 sm:pb-8">
          <button type="button" autoFocus className="club-button" onClick={on}>
            {K.back}
          </button>
        </div>
      </Ground>
      <p className="px-1 text-[15px] leading-snug text-sub">{K.dream[x.kind as "major" | "worlds"]}</p>
      <Draw C={C} d={drawnOf(s, x)} />
      <Told C={C} s={s} x={x} />
      <Dock c={c}>
        <button type="button" className="club-button w-full" onClick={on}>
          {K.back}
        </button>
      </Dock>
    </div>
  );
}
