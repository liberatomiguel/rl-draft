"use client";

/** Player Career: the week, one decision at a time. Three blocks to fill, then the weekend. */

import { useState } from "react";
import { ACTIVITIES, CUPS, MECHS, PC_LAB, STATS, type ActivityId, type CupId, type MechId } from "@/config/playerCareer";
import { HOWS, type HowId } from "@/config/playerPlays";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek } from "@/engine/player/calendar";
import { cupLevel, cupsOpen, starts, weekendOf } from "@/engine/player/events";
import { stopAt } from "@/engine/player/flow";
import { coachFocus } from "@/engine/player/growth";
import { openSet } from "@/engine/player/plays";
import { myTeamStrength } from "@/engine/player/team";
import type { PlayerSave, StatKey } from "@/engine/player/types";
import { activityOpen, blockCost, labTarget, mechLevel, mechOpen, settledActivity } from "@/engine/player/week";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HomeNavIcon, TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions, usePlayerStore } from "@/store/playerStore";
import { openSession } from "./live";
import { ActIcon, BlockResult, eventName } from "./shared";

const SKIP_WEEKS = 8;
const DAYS: readonly (readonly number[])[] = [[0, 1], [2, 3], [4], [5, 6]];
function dayText(C: PlayerCopy, s: PlayerSave, i: number): string {
  const f = new Intl.DateTimeFormat(C.NUM.locale, { weekday: "short", timeZone: "UTC" });
  return DAYS[i].map((d) => f.format(dateOfWeek(s.clock.s, s.clock.w, d)).replace(".", "")).join(", ");
}

/** The four parts of the week: what was done, where he is, what comes. */
function Stepper({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const next = weekendOf(s);
  return (
    <ol className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
      {[0, 1, 2, 3].map((i) => {
        const log = s.log[i];
        const now = i === s.clock.step;
        return (
          <li key={i} aria-current={now ? "step" : undefined} className={cx("flex min-h-16 min-w-0 flex-col border-t-2 pt-2", now ? "border-orange" : log ? "border-good/60" : "border-white/10")}>
            <span className="flex items-center justify-between gap-1 text-xs text-sub">
              <span className="truncate">{dayText(C, s, i)}</span>
              {log ? <ActIcon a={log.a} className="h-4 w-4 shrink-0 text-faint" /> : null}
            </span>
            <span className="mt-1 min-w-0">
              {log ? (
                <BlockResult C={C} b={log} small />
              ) : i === 3 ? (
                <span className={cx("display line-clamp-2 text-[13px] font-semibold leading-tight sm:text-base", next.official ? "text-blue-bright" : next.kind ? "text-ink" : "text-faint")}>{next.kind ? C.EVENT[next.kind] : C.HOME.free}</span>
              ) : now ? (
                <span className="display text-[13px] font-semibold text-ink sm:text-base">{C.UI.now}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Chips<T extends string>({ label, list, value, onPick }: { label: string; list: readonly { id: T; n: string; side?: string; d?: string }[]; value: T | null; onPick: (id: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className={cx("grid gap-1.5", list[0]?.d ? "sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-3")}>
      {list.map((x) => (
        <button
          key={x.id}
          type="button"
          role="radio"
          aria-checked={value === x.id}
          onClick={() => (sfx.click(), onPick(x.id))}
          className={cx("min-h-11 rounded-lg border px-3 py-1.5 text-left", value === x.id ? "border-orange" : "border-line hover:border-line-strong")}
        >
          <span className="flex items-baseline justify-between gap-2">
            <span className={cx("display truncate text-sm font-semibold", value === x.id ? "text-ink" : "text-sub")}>{x.n}</span>
            {x.side ? <span className="display shrink-0 text-xs font-semibold tabular-nums text-faint">{x.side}</span> : null}
          </span>
          {x.d ? <span className="block text-xs text-faint">{x.d}</span> : null}
        </button>
      ))}
    </div>
  );
}

function Dock({ C, main, quick, skipOff }: { C: PlayerCopy; main: React.ReactNode; quick?: React.ReactNode; skipOff?: boolean }) {
  return (
    <div className="action-dock mt-4 flex flex-wrap items-center gap-2">
      {main}
      {quick}
      <Button variant="ghost" size="lg" disabled={skipOff} title={C.HOME.skipHint} onClick={() => playerActions.skip(SKIP_WEEKS)} className="max-sm:w-full max-sm:!min-h-11 max-sm:!text-[13px] sm:ml-auto">
        {C.NOW.skip}
      </Button>
    </div>
  );
}

const MAIN = "max-sm:flex-1 max-sm:!px-2";

function BlockChoice({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [a, setA] = useState<ActivityId>(() => settledActivity(s, s.plan.blocks[s.clock.step]).a);
  const [how, setHow] = useState<HowId>(a === "stream" ? "grind" : "sleep");
  const focus: StatKey = s.plan.focus === "auto" ? coachFocus(s) : s.plan.focus;
  const lab = labTarget(s);
  const mechs = MECHS.filter((m) => mechOpen(s, m.id) && mechLevel(s, m.id) < PC_LAB.levels);
  const tag = `${s.clock.s}:${s.clock.w}:${s.clock.step}`;
  const choose = (x: ActivityId) => {
    sfx.click();
    setA(x);
    if (x === "rest" || x === "stream") setHow(HOWS[x][0]);
  };
  const quick = () => {
    const log = playerActions.playBlock(a, {});
    if (log?.rank && log.rank[1] > log.rank[0]) sfx.rankUp();
    else if (log?.level) sfx.unlock();
    else sfx.click();
  };
  const play = () => {
    sfx.start();
    if (a === "rest" || a === "stream") playerActions.playBlock(a, { how });
    else if (a === "ranked" || a === "scrim") openSession({ k: "set", a, set: openSet(s, a, 0, tag) });
    else openSession({ k: "drill", a, stat: a === "lab" ? "mechanics" : a === "vod" ? "experience" : focus, ...(a === "lab" && lab ? { mech: lab } : {}) });
  };
  const oneWay = a === "rest" || a === "stream";
  const hows = (a === "stream" ? HOWS.stream : HOWS.rest).filter((h) => h !== "friends" || s.team);
  return (
    <>
      <div role="radiogroup" aria-label={C.NOW.title} className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
        {ACTIVITIES.map((x) => {
          const open = activityOpen(s, x);
          const cost = -Math.round(blockCost(s, x));
          return (
            <button
              key={x}
              type="button"
              role="radio"
              aria-checked={a === x}
              disabled={!open}
              title={open ? C.HOME.energyCost(cost) : C.ACT_LOCK[x]}
              onClick={() => choose(x)}
              className={cx("panel flex min-h-12 items-center gap-2.5 px-3 py-2 text-left transition-colors disabled:opacity-45 sm:min-h-24 sm:flex-col sm:items-start sm:justify-between sm:p-3.5", a === x ? "!border-orange" : "hover:border-line-strong")}
            >
              <span className="flex w-auto items-center justify-between sm:w-full">
                <ActIcon a={x} className={cx("h-5 w-5 shrink-0 sm:h-6 sm:w-6", a === x ? "text-ink" : "text-sub")} />
                <span className={cx("display hidden text-sm font-semibold tabular-nums sm:inline", cost > 0 ? "text-good" : "text-faint")}>{cost > 0 ? `+${cost}` : cost}</span>
              </span>
              <span className="display min-w-0 flex-1 truncate text-[15px] font-semibold text-ink sm:flex-none sm:text-lg">{C.ACT[x].n}</span>
              <span className={cx("display text-xs font-semibold tabular-nums sm:hidden", cost > 0 ? "text-good" : "text-faint")}>{cost > 0 ? `+${cost}` : cost}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-sub">{C.ACT[a].d}</p>
      <div className="mt-2.5 empty:hidden">
        {a === "train" ? (
          <Chips label={C.HOME.focus} value={focus} onPick={(k) => playerActions.setFocus(k)} list={STATS.map((k) => ({ id: k, n: C.ATTR[k], side: `${Math.floor(s.me.attrs[k])}${s.drills[k] === undefined ? "" : ` ${C.DRILL.grade[s.drills[k]!]}`}` }))} />
        ) : a === "lab" ? (
          <Chips label={C.TRAIN.lab} value={lab} onPick={(m: MechId) => playerActions.setLab(m)} list={mechs.map((m) => ({ id: m.id, n: C.MECH[m.id].n, side: C.UI.level(mechLevel(s, m.id)) }))} />
        ) : oneWay ? (
          <Chips label={C.ACT[a].n} value={how} onPick={setHow} list={hows.map((h) => ({ id: h, ...C.HOWTO[h] }))} />
        ) : null}
      </div>
      <Dock
        C={C}
        main={
          <Button variant="primary" size="lg" onClick={play} className={cx(MAIN, "sm:min-w-44")}>
            {C.NOW.play[a]}
          </Button>
        }
        quick={
          oneWay ? null : (
            <Button size="lg" title={C.NOW.quickHint} onClick={quick} className={MAIN}>
              {C.NOW.quick}
            </Button>
          )
        }
      />
    </>
  );
}

function Weekend({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const next = weekendOf(s);
  const cups = next.official ? [] : cupsOpen(s);
  const mine = myTeamStrength(s);
  // On the day the coach names the starters: a reserve may be one of them.
  const named = next.bench && starts(s);
  const enters = Boolean(next.kind) && (!next.bench || named);
  const opts: (CupId | "rest")[] = cups.length ? [...cups, "rest"] : [];
  const on = (o: CupId | "rest") => (o === "rest" ? !next.kind : next.kind === o);
  return (
    <>
      {opts.length ? (
        <div role="radiogroup" aria-label={C.HOME.chooseWeekend} className="mt-3 grid gap-2 sm:grid-cols-2">
          {opts.map((o) => {
            const cup = o === "rest" ? null : CUPS[o];
            const level = cup ? cupLevel(s, cup.id) : 0;
            return (
              <button
                key={o}
                type="button"
                role="radio"
                aria-checked={on(o)}
                onClick={() => (sfx.click(), playerActions.setWeekend(o))}
                className={cx("panel flex min-h-20 items-center gap-3 p-3.5 text-left transition-colors", on(o) ? "!border-orange" : "hover:border-line-strong")}
              >
                {cup ? <TrophyIcon className="h-6 w-6 shrink-0 text-sub" /> : <HomeNavIcon className="h-6 w-6 shrink-0 text-faint" />}
                <span className="min-w-0 flex-1">
                  <span className="display block text-lg font-semibold leading-tight text-ink">{o === "rest" ? C.HOME.restWeekend : C.EVENT[o]}</span>
                  <span className="block text-xs text-sub">{o === "rest" ? C.HOME.freeDesc : C.EVENT_DESC[o]}</span>
                  {cup ? (
                    <span className="mt-0.5 block text-xs text-faint">
                      {C.HOME.fieldLevel(Math.round(level))}, <span className={mine >= level - 2 ? "text-good" : "text-bad"}>{C.HOME.yours(Math.round(mine))}</span>
                    </span>
                  ) : null}
                </span>
                {cup ? <span className="display shrink-0 text-base font-semibold tabular-nums text-sub">{formatMoney(cup.prize)}</span> : null}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="panel mt-3 flex items-center gap-4 p-4 sm:p-5">
          {next.kind ? <TrophyIcon className={cx("h-9 w-9 shrink-0", next.official ? "text-blue-bright" : "text-sub")} /> : <HomeNavIcon className="h-9 w-9 shrink-0 text-faint" />}
          <div className="min-w-0">
            <div className="display text-2xl font-bold leading-tight text-ink">{next.kind ? eventName(C, next.kind) : C.HOME.free}</div>
            <p className="mt-0.5 text-sm text-sub">{next.kind ? C.EVENT_DESC[next.kind] : s.team ? C.HOME.freeDesc : C.TEAM.noneNote}</p>
            {next.bench ? (
              <div className="mt-2">
                <Badge tone={named ? "good" : "orange"}>{named ? C.HOME.named : C.HOME.bench}</Badge>
              </div>
            ) : null}
          </div>
        </div>
      )}
      <Dock
        C={C}
        skipOff={enters && stopAt(s, true) !== null}
        main={
          <Button variant="primary" size="lg" onClick={() => (sfx.start(), playerActions.advance())} className={cx(MAIN, "sm:min-w-44")}>
            {enters && next.kind ? C.HOME.enter(C.EVENT[next.kind]) : C.NOW.onward}
          </Button>
        }
      />
    </>
  );
}

export function NowPanel({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const lastSkip = usePlayerStore((x) => x.lastSkip);
  const weekend = s.clock.step === 3;
  return (
    <section aria-label={C.HOME.thisWeek}>
      <Stepper C={C} s={s} />
      {s.me.out > 0 ? <p className="mt-3 text-sm text-bad">{C.HOME.out}</p> : null}
      {lastSkip ? (
        <p role="status" className="mt-3 text-sm text-sub">
          {lastSkip.weeks > 0 && lastSkip.stop !== "limit" ? `${C.UI.weeks(lastSkip.weeks)}. ` : ""}
          <span className="text-ink">{C.HOME.stopNote[lastSkip.stop]}</span>
        </p>
      ) : null}
      <h1 className="title-slab mt-4 text-xl md:text-2xl">{weekend ? C.HOME.weekend : C.NOW.title}</h1>
      {s.clock.s === 0 && s.clock.w === 1 && s.clock.step === 0 ? <p className="mt-2 text-sm text-sub">{C.NOW.first}</p> : null}
      {weekend ? <Weekend C={C} s={s} /> : <BlockChoice C={C} s={s} />}
    </section>
  );
}
