"use client";

/**
 * Player Career: his studio (PC145). A subject of the week and a format, each with what it can bring; he records it, and
 * the result comes in some days later. Under it, how the last ones went.
 */

import { useEffect, useState } from "react";
import { GEAR, PC_CONTENT, PC_TIME, type ContentKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import { blockNo, forecastOf, freshReels, reelDate, reelWaits, topicsNow, type Forecast } from "@/engine/player/studio";
import type { ContentTopic, PlayerSave, Reel } from "@/engine/player/types";
import { activityLock, blockCost } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { DumbbellIcon, MegaphoneIcon, VideoIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Ground } from "../compete/bits";
import { ItemArt } from "../room/ItemArt";
import { colorOf, compact, eventName, go } from "../shared";
import { usePhone } from "@/lib/usePhone";
import { Thumb } from "./Thumb";

const KINDS = Object.keys(PC_CONTENT.kinds) as ContentKind[];
const KIND_ART: Record<ContentKind, typeof VideoIcon> = { live: MegaphoneIcon, video: VideoIcon, guide: DumbbellIcon };

/** A topic with the names of who and what is in it. */
function topicText(C: PlayerCopy, s: PlayerSave, id: ContentTopic): string {
  const run = s.runs?.at(-1);
  return C.STUDIO.topic[id]({ event: run ? eventName(C, run.k, run.split) : "", friend: s.friend?.name ?? "", team: s.team?.name ?? "", rival: s.rival.name });
}

/** The day it comes in, by name: it is never more than a week away. */
export const reelDay = (C: PlayerCopy, due: number): string => reelDate(due).toLocaleDateString(C.NUM.locale, { weekday: "long", timeZone: "UTC" });

const money = (v: number): string => formatMoney(v);
const rangeOf = (C: PlayerCopy, [a, b]: readonly [number, number], f: (v: number) => string): string => C.STUDIO.range(f(a), f(b));

/** The forecast as three lines, on a card. */
function Brings({ C, f, on }: { C: PlayerCopy; f: Forecast; on: boolean }) {
  const K = C.STUDIO;
  const row = (k: string, v: string) => (
    <span key={k} className="flex min-w-0 items-baseline justify-between gap-3 max-sm:flex-col-reverse max-sm:gap-0.5">
      <span className={cx("text-[13px] leading-tight", on ? "text-ink" : "text-sub")}>{k}</span>
      <span className="text-[15px] font-semibold tabular-nums leading-tight text-ink">{v}</span>
    </span>
  );
  return (
    <span className="mt-3 grid gap-1.5 border-t border-line pt-3 max-sm:grid-cols-3 max-sm:gap-x-3">
      {row(cap(K.f.views), rangeOf(C, f.views, (v) => compact(C, v)))}
      {row(cap(K.f.money), rangeOf(C, f.money, money))}
      {row(cap(K.f.fans), rangeOf(C, f.fans, (v) => compact(C, v)))}
      {f.rep > 0 ? row(cap(K.f.rep), `+${f.rep.toLocaleString(C.NUM.locale)}`) : null}
    </span>
  );
}
const cap = (x: string): string => x.charAt(0).toUpperCase() + x.slice(1);

const CARD = "flex min-w-0 flex-col rounded-xl text-left transition-colors";

function Recorded({ C, s, x, fresh }: { C: PlayerCopy; s: PlayerSave; x: Reel; fresh: boolean }) {
  const K = C.STUDIO;
  const phone = usePhone();
  const day = dateOfWeek(Math.floor((x.w - 1) / PC_TIME.weeks), ((x.w - 1) % PC_TIME.weeks) + 1, 2).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
  const wait = reelWaits(x);
  return (
    <li className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0 sm:gap-5">
      <Thumb C={C} s={s} t={x.t} c={x.c} className={cx("w-28 shrink-0 text-[0.6rem] sm:w-40 sm:text-[0.8rem]", wait && "opacity-60")} />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] leading-tight text-sub">{phone && !wait ? <span className={cx("font-semibold", x.tier === 2 ? "text-good" : "text-ink")}>{fresh ? `${K.fresh}. ${K.tier[x.tier]}` : K.tier[x.tier]}</span> : fresh ? <span className="font-semibold text-good">{K.fresh}</span> : day}</span>
        <span className="mt-1 block text-[15px] font-semibold leading-tight text-ink sm:text-[17px]">{`${K.noun[x.c]}: ${K.short[x.t]}`}</span>
        {wait ? (
          <span className="mt-1 block text-[15px] text-sub">{K.waits(reelDay(C, x.due!))}</span>
        ) : (
          <span className="mt-1 block text-[15px] leading-snug text-sub">{`${K.views(compact(C, x.views))}. ${K.got(formatMoney(x.money), compact(C, x.fans))}`}</span>
        )}
      </span>
      {wait ? null : <span className={cx("display shrink-0 text-right text-xl font-bold leading-tight max-sm:hidden", x.tier === 2 ? "text-good" : x.tier === 1 ? "text-ink" : "text-sub")}>{K.tier[x.tier]}</span>}
    </li>
  );
}

export function ContentView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.STUDIO;
  const phone = usePhone();
  const topics = topicsNow(s);
  const [topic, setTopic] = useState<ContentTopic | null>(null);
  const [kind, setKind] = useState<ContentKind>("video");
  // What he came to see stays marked while he is here.
  const [news] = useState(() => freshReels(s).map((x) => `${x.w}:${x.c}:${x.t}`));
  useEffect(() => {
    if (news.length) playerActions.seeReels();
  }, [news]);
  const t = topics.find((x) => x.id === topic) ?? topics.find((x) => !x.again) ?? topics[0];
  const has = activityLock(s, "content") === null;
  if (!has)
    return (
      <section className="panel flex flex-wrap items-center gap-6 p-5">
        <ItemArt id="studio" level={1} className="size-32 shrink-0" />
        <div className="min-w-0 flex-1 basis-60">
          <h2 className="card-title">{K.none}</h2>
          <Button variant="secondary" onClick={() => go("life", "setup")} className="mt-3">
            {`${C.SOCIAL.toStudio} (${formatMoney(GEAR.studio.price[1])})`}
          </Button>
        </div>
      </section>
    );
  const free = s.phase === "week" && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0 && !s.session;
  const f = forecastOf(s, kind, t.id);
  const reels = s.reels ?? [];
  const out = reels.filter((x) => !reelWaits(x));
  const best = [...out].sort((a, b) => b.views - a.views)[0];
  const tagOf = (x: (typeof topics)[number]) =>
    x.hot || x.again ? <span className={cx("absolute left-2 top-2 rounded px-1.5 py-0.5 text-[13px] font-semibold leading-tight", x.again ? "bg-black/80 text-white" : "bg-good text-bg")}>{x.again ? K.again : K.hot}</span> : null;
  const facts = [
    [K.f.views, rangeOf(C, f.views, (v) => compact(C, v))],
    [K.f.money, rangeOf(C, f.money, money)],
    [K.f.fans, rangeOf(C, f.fans, (v) => compact(C, v))],
    [K.f.hit, `${Math.round(f.hit * 100)}%`],
  ];
  return (
    <div className="space-y-4">
      <Ground c={colorOf(s)} className="rise-in">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div className="p-4 sm:p-6">
            <p className="text-[15px] font-semibold">{C.SOCIAL.record[kind]}</p>
            <h2 className="display mt-1.5 text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[2.5rem]">{topicText(C, s, t.id)}</h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5" aria-label={K.forecast}>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dd className="display text-[1.375rem] font-bold tabular-nums leading-none sm:text-2xl">{v}</dd>
                  <dt className="mt-1 text-[13px]">{k}</dt>
                </div>
              ))}
            </dl>
            <button
              type="button"
              disabled={!free}
              className="club-button mt-5 !min-h-14 !justify-between !px-5 !text-xl max-sm:w-full sm:min-w-72"
              onClick={() => {
                sfx.start();
                playerActions.play({ a: "content", c: kind, t: t.id }, null);
                go("home");
              }}
            >
              {free ? K.go : C.SOCIAL.noDay}
              {free ? <span className="font-sans text-[13px] font-semibold tabular-nums">{C.DAY.cost(-Math.round(blockCost(s, { a: "content" })))}</span> : null}
            </button>
            {free ? <p className="mt-2.5 text-[15px]">{K.when(reelDay(C, blockNo(s) + PC_CONTENT.wait))}</p> : null}
          </div>
          <div className="p-3 max-lg:order-first max-lg:pb-0 sm:p-4 lg:pl-0">
            <Thumb key={t.id} C={C} s={s} t={t.id} c={kind} tag={tagOf(t)} className="w-full rounded-xl text-[1.25rem] sm:text-[1.75rem]" />
          </div>
        </div>
      </Ground>
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title">{K.pickTopic}</h2>
        <div role="radiogroup" aria-label={K.pickTopic} className="mt-3 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
          {topics.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={x.id === t.id} onClick={() => (sfx.click(), setTopic(x.id))} className={cx(CARD, "p-2.5 max-sm:grid max-sm:grid-cols-[8.5rem_minmax(0,1fr)] max-sm:gap-x-3", x.id === t.id ? "picked" : "bg-white/[0.05] hover:bg-white/[0.09]")}>
              <Thumb C={C} s={s} t={x.id} c={kind} tag={phone ? null : tagOf(x)} className="w-full max-sm:text-[0.7rem]" />
              <span className="block w-full flex-1 self-center px-1.5 sm:self-auto sm:pt-3">
                <span className="display block text-balance text-xl font-bold leading-tight text-ink max-sm:text-lg">{topicText(C, s, x.id)}</span>
                {phone && (x.hot || x.again) ? <span className={cx("mt-1 block text-[13px] font-semibold leading-tight", x.again ? "text-sub" : "text-good")}>{x.again ? K.again : K.hot}</span> : null}
              </span>
              <span className="block w-full px-1.5 pb-1.5 max-sm:col-span-2">
                <Brings C={C} f={forecastOf(s, kind, x.id)} on={x.id === t.id} />
              </span>
            </button>
          ))}
        </div>
        <h2 className="card-title mt-6">{K.pickKind}</h2>
        <div role="radiogroup" aria-label={K.pickKind} className="mt-3 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
          {KINDS.map((x) => {
            const Art = KIND_ART[x];
            return (
              <button key={x} type="button" role="radio" aria-checked={x === kind} onClick={() => (sfx.click(), setKind(x))} className={cx(CARD, "p-4", x === kind ? "picked" : "bg-white/[0.05] hover:bg-white/[0.09]")}>
                <span className="flex items-center gap-3">
                  <span className={cx("grid size-11 shrink-0 place-items-center rounded-lg", x === kind ? "bg-ink text-bg" : "bg-white/[0.08] text-ink")}>
                    <Art className="size-6" />
                  </span>
                  <span className="display text-xl font-bold leading-tight text-ink">{C.SOCIAL.record[x]}</span>
                </span>
                <Brings C={C} f={forecastOf(s, x, t.id)} on={x === kind} />
              </button>
            );
          })}
        </div>
      </section>
      {reels.length ? (
        <section className="panel p-4 sm:p-5">
          <div className="card-head">
            <h2 className="card-title">{K.last}</h2>
            {best ? <span className="text-[13px] tabular-nums text-sub">{K.best(compact(C, best.views))}</span> : null}
          </div>
          <ul className="divide-y divide-line">
            {reels.slice(0, 6).map((x, i) => (
              <Recorded key={`${x.w}:${reels.length - i}`} C={C} s={s} x={x} fresh={news.includes(`${x.w}:${x.c}:${x.t}`)} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
