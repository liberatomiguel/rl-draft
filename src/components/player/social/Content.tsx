"use client";

/**
 * Player Career: his studio (PC145). A subject of the week and a format, each with what it can bring; he records it, and
 * the result comes in some days later. Under it, how the last ones went.
 */

import { useEffect, useState } from "react";
import { GEAR, PC_CONTENT, PC_TIME, type ContentKind } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import { blockNo, forecastOf, freshReels, reelDate, reelWaits, topicsNow } from "@/engine/player/studio";
import type { ContentTopic, PlayerSave, Reel } from "@/engine/player/types";
import { activityLock, blockCost } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { DumbbellIcon, MegaphoneIcon, VideoIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { ItemArt } from "../room/ItemArt";
import { compact, eventName, go } from "../shared";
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

function Recorded({ C, s, x, fresh }: { C: PlayerCopy; s: PlayerSave; x: Reel; fresh: boolean }) {
  const K = C.STUDIO;
  const phone = usePhone();
  const day = dateOfWeek(Math.floor((x.w - 1) / PC_TIME.weeks), ((x.w - 1) % PC_TIME.weeks) + 1, 2).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
  const wait = reelWaits(x);
  return (
    <li className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0 sm:gap-5">
      <Thumb C={C} s={s} t={x.t} c={x.c} run={x.run} className={cx("w-28 shrink-0 sm:w-44", wait && "opacity-60")} />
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
  const facts = [
    [K.f.views, rangeOf(C, f.views, (v) => compact(C, v))],
    [K.f.money, rangeOf(C, f.money, money)],
    [K.f.fans, rangeOf(C, f.fans, (v) => compact(C, v))],
    [K.f.hit, `${Math.round(f.hit * 100)}%`],
  ];
  return (
    <div className="space-y-4">
      <section className="rise-in panel grid text-ink lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="p-3 sm:p-5 lg:pr-0">
          <Thumb key={`${t.id}:${kind}`} C={C} s={s} t={t.id} c={kind} className="w-full rounded-xl" />
          <div role="radiogroup" aria-label={K.pickTopic} className="mt-2 grid grid-cols-3 gap-2 sm:mt-3 sm:gap-3">
            {topics.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={x.id === t.id} aria-label={topicText(C, s, x.id)} onClick={() => (sfx.click(), setTopic(x.id))} className={cx("min-w-0 rounded-lg transition-opacity", x.id === t.id ? "outline-2 outline-offset-2 outline-ink" : "opacity-60 hover:opacity-100")}>
                <Thumb C={C} s={s} t={x.id} c={kind} className="w-full" />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col p-4 pt-1 sm:p-5 lg:pl-6">
          {t.again || t.hot ? <p className={cx("text-[15px]", t.hot && !t.again ? "text-good" : "text-sub")}>{t.again ? K.again : K.hot}</p> : null}
          <h2 className="display mt-1 text-balance text-[1.5rem] font-bold uppercase leading-[1] sm:text-[1.875rem]">{topicText(C, s, t.id)}</h2>
          <div role="radiogroup" aria-label={K.pickKind} className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-white/[0.04] p-1">
            {KINDS.map((x) => {
              const Art = KIND_ART[x];
              return (
                <button key={x} type="button" role="radio" aria-checked={x === kind} aria-label={`${C.SOCIAL.record[x]}. ${K.good[x]}`} onClick={() => (sfx.click(), setKind(x))} className={cx("flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-md px-1 text-[15px] font-semibold transition-colors", x === kind ? "bg-picked text-ink" : "text-sub hover:text-ink")}>
                  <Art className="size-4 shrink-0" />
                  {K.noun[x]}
                </button>
              );
            })}
          </div>
          <dl className="mt-3 divide-y divide-line" aria-label={K.forecast}>
            {facts.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-[15px] text-sub first-letter:uppercase">{k}</dt>
                <dd className="text-right text-[17px] font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto pt-3">
            <Button
              variant="primary"
              size="lg"
              full
              disabled={!free}
              onClick={() => {
                sfx.start();
                playerActions.play({ a: "content", c: kind, t: t.id }, null);
                go("home");
              }}
            >
              {free ? K.go : C.SOCIAL.noDay}
            </Button>
            {free ? (
              <p className="mt-2.5 flex flex-wrap justify-between gap-x-4 text-[15px] text-sub">
                <span>{K.when(reelDay(C, blockNo(s) + PC_CONTENT.wait))}</span>
                <span className="tabular-nums">{C.DAY.cost(-Math.round(blockCost(s, { a: "content" })))}</span>
              </p>
            ) : null}
          </div>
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
