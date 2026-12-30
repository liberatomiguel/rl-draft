"use client";

/** Player Career: his profile (PC137). Followers and reputation on his colour, what to post this week, and what the last ones did. */

import { useEffect, useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import { postFx, postsNow, repLevel, repNext } from "@/engine/player/social";
import type { EventKind, PlayerSave, Post, PostId } from "@/engine/player/types";
import { GEAR, PC_TIME } from "@/config/playerCareer";
import { activityLock } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { CarStage } from "../garage/CarStage";
import { Ground, InkBar } from "../compete/bits";
import { Recording } from "../home/Day";
import { colorOf, compact, eventName, go, num, signed } from "../shared";

const textOf = (C: PlayerCopy, x: Post): string => {
  const p = { ...x.p, eventName: x.p.event ? eventName(C, x.p.event as EventKind) : "" };
  const list = C.SOCIAL.text[x.k](p);
  return list[Number(x.p.v ?? 0) % list.length];
};

/** Posts on the page before he asks for the rest. */
const FEW = 5;

function Profile({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.SOCIAL;
  const level = repLevel(s.me.rep);
  const next = repNext(s.me.rep);
  return (
    <Ground c={colorOf(s)} className="rise-in">
      <div className="grid items-center gap-x-8 gap-y-5 p-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:p-6">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-[#0b1020] sm:size-28">
            <CarStage s={s} className="h-full w-full" />
          </span>
          <div className="min-w-0">
            <h1 className="display truncate text-[1.75rem] font-bold leading-none sm:text-[2.5rem]">{s.me.name}</h1>
            <p className="mt-3">
              <span className="display text-[2.5rem] font-bold tabular-nums leading-none sm:text-[3.5rem]">{compact(C, s.me.fans)}</span> <span className="text-[15px] font-semibold">{K.followers(s.me.fans)}</span>
            </p>
          </div>
        </div>
        <div className="min-w-0">
          <p className="flex items-baseline justify-between gap-4">
            <span className="text-[15px] font-semibold">{K.rep}</span>
            <span className="display text-2xl font-bold tabular-nums leading-none">{Math.floor(s.me.rep)}</span>
          </p>
          <InkBar value={s.me.rep / 100} label={K.rep} className="mt-2" />
          <p className="display mt-3 text-xl font-bold leading-tight">{K.repName[level]}</p>
          <p className="mt-0.5 text-[15px] leading-snug">{next === null ? K.repTop : K.repNext(K.repName[level + 1], Math.max(1, Math.ceil(next - s.me.rep)))}</p>
        </div>
      </div>
    </Ground>
  );
}

function Option({ C, s, k }: { C: PlayerCopy; s: PlayerSave; k: PostId }) {
  const K = C.SOCIAL;
  const fx = postFx(s, k);
  const more = (["rep", "mood", "chem", "trust"] as const).filter((x) => fx[x]);
  return (
    <button type="button" onClick={() => (sfx.pick(), playerActions.post(k))} className="flex min-w-0 flex-col rounded-xl bg-white/[0.05] p-4 text-left transition-colors hover:bg-white/[0.09] max-sm:p-3">
      <span className="display text-balance text-xl font-bold leading-tight text-ink">{K.kind[k]}</span>
      <span className="mt-2 block text-[15px] leading-snug text-ink">{K.range(compact(C, fx.fans[0]), compact(C, fx.fans[1]))}</span>
      {more.map((x) => (
        <span key={x} className={cx("mt-0.5 block text-[15px] leading-snug", fx[x] > 0 ? "text-good" : "text-bad")}>
          {signed(C, fx[x], fx[x] % 1 ? 1 : 0)} {K.fx[x]}
        </span>
      ))}
      {fx.later ? <span className="mt-2 block border-t border-line pt-2 text-[13px] leading-snug text-sub">{K.later[k as "call" | "rival"]}</span> : null}
    </button>
  );
}

function Posted({ C, x }: { C: PlayerCopy; x: Post }) {
  const K = C.SOCIAL;
  const v = Number(x.p.v ?? 0);
  const pool = x.end && !x.end.won ? K.bitter : K.comments[x.tier];
  const seed = x.w * 7 + v;
  const said = x.end && !x.end.won ? K.bitter.slice(0, 2) : [pool[seed % pool.length], pool[(seed + 1 + v) % pool.length]].filter((t, i, l) => l.indexOf(t) === i);
  const gain = (n: number) => (n < 0 ? K.down(num(C, -n)) : K.up(num(C, n)));
  const day = dateOfWeek(Math.floor((x.w - 1) / PC_TIME.weeks), ((x.w - 1) % PC_TIME.weeks) + 1, 2).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
  return (
    <li className="py-4 first:pt-1 last:pb-0">
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13px] text-sub">
        <span>{day}</span>
        <span className={x.tier === 2 ? "font-semibold text-good" : undefined}>{K.tier[x.tier]}</span>
      </p>
      <p className="mt-1.5 text-[17px] leading-snug text-ink">{textOf(C, x)}</p>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] tabular-nums text-sub">
        <span>{K.likes(compact(C, x.likes))}</span>
        <span className={x.fans < 0 ? "text-bad" : "text-good"}>{gain(x.fans)}</span>
      </p>
      <ul className="mt-2.5 space-y-1">
        {said.map((t, i) => (
          <li key={t} className="text-[13px] leading-snug text-sub">
            <span className="font-semibold text-ink">{K.names[(seed * 5 + i * 3) % K.names.length]}</span> {t}
          </li>
        ))}
      </ul>
      {x.open ? <p className="mt-2.5 text-[13px] font-semibold text-ink">{K.waiting[x.k as "call" | "rival"]}</p> : null}
      {x.end ? (
        <p className={cx("mt-2.5 text-[15px] font-semibold", x.end.won ? "text-good" : "text-bad")}>
          {x.end.won ? K.won : K.lost}. {gain(x.end.fans)}
          {x.end.rep ? `, ${signed(C, x.end.rep, 1)} ${K.fx.rep}` : ""}
        </p>
      ) : null}
    </li>
  );
}

/** What he records with his studio, or how to have one. */
function Content({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.SOCIAL;
  const from = GEAR.studio.chapter[1];
  const has = activityLock(s, "content") === null;
  const free = s.phase === "week" && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{K.content}</h2>
      <p className="mt-1.5 max-w-3xl text-[15px] leading-snug text-sub">{has ? K.contentD : s.path.ch < from ? K.studioFrom(from) : K.noStudio}</p>
      {has && free ? (
        <div className="mt-3">
          <Recording
            C={C}
            s={s}
            onPlay={(c) => {
              sfx.start();
              playerActions.play({ a: "content", c }, null);
              go("home");
            }}
          />
        </div>
      ) : has ? (
        <p className="mt-2 text-[15px] text-ink">{K.noDay}</p>
      ) : s.path.ch >= from ? (
        <Button variant="secondary" onClick={() => go("life", "setup")} className="mt-3">
          {K.toStudio}
        </Button>
      ) : null}
    </section>
  );
}

export function Social({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.SOCIAL;
  const [all, setAll] = useState(false);
  const fresh = Boolean(s.social?.fresh);
  useEffect(() => {
    if (fresh) playerActions.seeSocial();
  }, [fresh]);
  const list = postsNow(s);
  const posts = (s.social?.posts ?? []).slice(0, all ? undefined : FEW);
  return (
    <div className="space-y-4">
      <Profile C={C} s={s} />
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title">{K.write}</h2>
        {list.length ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3">
            {list.map((k) => (
              <Option key={k} C={C} s={s} k={k} />
            ))}
          </div>
        ) : (
          <p className="mt-2 text-[15px] text-sub">{s.phase === "week" ? K.done : K.busy}</p>
        )}
      </section>
      <Content C={C} s={s} />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{posts.length ? K.yours : K.empty}</h2>
          <ul className="mt-2 divide-y divide-line">
            {posts.map((x) => (
              <Posted key={`${x.w}-${x.k}`} C={C} x={x} />
            ))}
          </ul>
          {posts.length < (s.social?.posts.length ?? 0) ? (
            <Button variant="ghost" onClick={() => setAll(true)} className="mt-3">
              {K.older}
            </Button>
          ) : null}
        </section>
        <section className="panel space-y-3 p-4 text-[15px] leading-snug text-sub sm:p-5">
          <p>{K.fansD}</p>
          <p>{K.repD}</p>
        </section>
      </div>
    </div>
  );
}
