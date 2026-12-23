"use client";

/** Player Career: the week. Three blocks, the weekend, one button. */

import { useEffect, useRef, useState } from "react";
import { ACTIVITIES, CUPS, PC_TIME, ROUTINES, type ActivityId, type CupId, type RoutineId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, dateOfWeek } from "@/engine/player/calendar";
import { cupLevel, cupsOpen, nextOfficial, rlcsReady, starts, weekendOf } from "@/engine/player/events";
import { stopAt } from "@/engine/player/flow";
import { coachFocus } from "@/engine/player/growth";
import type { BlockLog, PlayerSave } from "@/engine/player/types";
import { myTeamStrength } from "@/engine/player/team";
import { activityOpen, blockCost, labTarget, settledActivity } from "@/engine/player/week";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { HomeNavIcon, TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { activePlayer, playerActions, usePlayerStore } from "@/store/playerStore";
import { EventScreen } from "./EventScreen";
import { OffersBanner } from "./Offers";
import { RoadPanel } from "./RoadPanel";
import { StoryCard } from "./StoryCard";
import { ActIcon, Gains, Meter, PlayerCard, compact, energyTone, eventName, formTone, goTab, newsText, num, rankText } from "./shared";

const STEP_MS = 520;
const SKIP_WEEKS = 8;

// ---- what a block did ------------------------------------------------------------

function blockLines(C: PlayerCopy, b: BlockLog): { big: string; small: string; good?: boolean } {
  if (b.out) return { big: C.LOG.burnout, small: "" };
  if (b.a === "ranked") return { big: C.LOG.mmr(b.mmr ?? 0), small: C.LOG.ranked(b.wins ?? 0, (b.games ?? 0) - (b.wins ?? 0)), good: (b.mmr ?? 0) > 0 };
  if (b.a === "lab" && b.mech) return { big: C.MECH[b.mech].n, small: b.level ? C.UI.level(b.level) : `+${num(C, b.mechPts ?? 0, 1)}`, good: Boolean(b.level) };
  if (b.a === "scrim") return { big: C.LOG.chem(Math.round((b.chem ?? 0) * 10) / 10), small: "" };
  if (b.a === "stream") return { big: `+${formatMoney(b.money ?? 0)}`, small: `+${compact(C, b.fans ?? 0)} ${C.UI.fans.toLowerCase()}` };
  if (b.a === "rest") return { big: C.HOME.energyCost(Math.round(b.energy)), small: b.auto ? C.LOG.auto : "" };
  const top = Object.entries(b.g).sort((x, y) => (y[1] ?? 0) - (x[1] ?? 0))[0];
  return top ? { big: `+${num(C, top[1] ?? 0, 2)}`, small: C.ATTR[top[0] as keyof PlayerCopy["ATTR"]] } : { big: C.HOME.done, small: "" };
}

function DoneBlock({ C, b }: { C: PlayerCopy; b: BlockLog }) {
  const l = blockLines(C, b);
  return (
    <div className="pop-in mt-auto">
      <div className={cx("display text-lg font-bold leading-tight tabular-nums", l.good ? "text-good" : "text-ink")}>{l.big}</div>
      {l.small ? <div className="mt-0.5 text-xs text-sub">{l.small}</div> : null}
      {b.rank && b.rank[1] > b.rank[0] ? (
        <div className="mt-1.5">
          <Badge tone="gold">{rankText(C, b.rank[1])}</Badge>
        </div>
      ) : null}
      {b.met ? <div className="mt-1 text-xs text-sub">{C.LOG.met(b.met)}</div> : null}
    </div>
  );
}

// ---- choosing --------------------------------------------------------------------

function BlockModal({ C, s, i, onClose }: { C: PlayerCopy; s: PlayerSave; i: number | null; onClose: () => void }) {
  const lab = labTarget(s);
  return (
    <Modal open={i !== null} title={C.HOME.chooseBlock} onClose={onClose} wide>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ACTIVITIES.map((a) => {
          const open = activityOpen(s, a);
          const cost = -Math.round(blockCost(s, a));
          const on = i !== null && s.plan.blocks[i] === a;
          return (
            <button
              key={a}
              type="button"
              disabled={!open}
              aria-pressed={on}
              onClick={() => {
                if (i === null) return;
                sfx.click();
                playerActions.setBlock(i, a);
                onClose();
              }}
              className={cx("panel flex h-full flex-col p-3 text-left transition-colors disabled:opacity-45", on ? "!border-orange" : "hover:border-line-strong")}
            >
              <span className="flex items-center justify-between gap-2">
                <ActIcon a={a} className="h-5 w-5 text-sub" />
                <span className={cx("display text-sm font-semibold tabular-nums", cost > 0 ? "text-good" : "text-sub")}>{cost > 0 ? `+${cost}` : cost}</span>
              </span>
              <span className="display mt-2 text-[15px] font-semibold text-ink">{C.ACT[a].n}</span>
              <span className="mt-1 text-xs leading-snug text-sub">{open ? C.ACT[a].d : C.ACT_LOCK[a]}</span>
              {a === "lab" && lab ? <span className="mt-1.5 text-xs text-blue-bright">{C.MECH[lab].n}</span> : null}
              {a === "train" ? <span className="mt-1.5 text-xs text-blue-bright">{C.ATTR[s.plan.focus === "auto" ? coachFocus(s) : s.plan.focus]}</span> : null}
            </button>
          );
        })}
      </div>
      <label className="mt-4 flex min-h-11 items-center gap-3 border-t border-line pt-3 text-sm text-ink">
        <input type="checkbox" className="h-5 w-5 accent-[var(--orange)]" checked={s.plan.autoRest} onChange={(e) => playerActions.setPlan({ autoRest: e.target.checked })} />
        {C.HOME.autoRest}
      </label>
    </Modal>
  );
}

function WeekendModal({ C, s, open, onClose }: { C: PlayerCopy; s: PlayerSave; open: boolean; onClose: () => void }) {
  const mine = myTeamStrength(s);
  const opts: ("auto" | CupId | "rest")[] = ["auto", ...cupsOpen(s), "rest"];
  return (
    <Modal open={open} title={C.HOME.chooseWeekend} onClose={onClose} wide>
      <div className="grid gap-2 sm:grid-cols-2">
        {opts.map((o) => {
          const cup = o !== "auto" && o !== "rest" ? CUPS[o] : null;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={s.plan.weekend === o}
              onClick={() => {
                sfx.click();
                playerActions.setWeekend(o);
                onClose();
              }}
              className={cx("panel h-full p-3.5 text-left transition-colors", s.plan.weekend === o ? "!border-orange" : "hover:border-line-strong")}
            >
              <span className="flex items-baseline justify-between gap-2">
                <span className="display text-base font-semibold text-ink">{o === "auto" ? C.HOME.auto : o === "rest" ? C.HOME.restWeekend : C.EVENT[o]}</span>
                {cup ? <span className="display text-sm font-semibold tabular-nums text-sub">{formatMoney(cup.prize)}</span> : null}
              </span>
              <span className="mt-1 block text-xs text-sub">{o === "auto" || o === "rest" ? (o === "rest" ? C.HOME.freeDesc : "") : C.EVENT_DESC[o]}</span>
              {cup ? (
                <span className="mt-2 block text-xs text-faint">
                  {C.HOME.fieldLevel(Math.round(cupLevel(s, cup.id)))}, <span className={mine >= cupLevel(s, cup.id) - 2 ? "text-good" : "text-bad"}>{C.HOME.yours(Math.round(mine))}</span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </Modal>
  );
}

// ---- the board ---------------------------------------------------------------------

const DAYS: readonly (readonly number[])[] = [[0, 1], [2, 3], [4], [5, 6]];
function dayText(C: PlayerCopy, s: PlayerSave, i: number): string {
  const f = new Intl.DateTimeFormat(C.NUM.locale, { weekday: "short", timeZone: "UTC" });
  return DAYS[i].map((d) => f.format(dateOfWeek(s.clock.s, s.clock.w, d)).replace(".", "")).join(", ");
}

function useWeekPlayer(): { running: boolean; play: () => void; skip: () => void } {
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useOsReducedMotion();
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const play = () => {
    if (running) return;
    if (reduced) {
      playerActions.playWeek();
      return;
    }
    const from = activePlayer(usePlayerStore.getState());
    if (!from) return;
    const { s: season, w } = from.clock;
    setRunning(true);
    const tick = () => {
      const log = playerActions.advance();
      const now = activePlayer(usePlayerStore.getState());
      if (log?.rank && log.rank[1] > log.rank[0]) sfx.rankUp();
      else if (log?.level) sfx.unlock();
      else if (log) sfx.click();
      if (!now || now.phase !== "week" || now.clock.w !== w || now.clock.s !== season) {
        setRunning(false);
        return;
      }
      timer.current = setTimeout(tick, STEP_MS);
    };
    tick();
  };
  return { running, play, skip: () => playerActions.skip(SKIP_WEEKS) };
}

function WeekBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [block, setBlock] = useState<number | null>(null);
  const [weekend, setWeekend] = useState(false);
  const { running, play, skip } = useWeekPlayer();
  const lastSkip = usePlayerStore((x) => x.lastSkip);
  const next = weekendOf(s);
  const atWeekend = s.clock.step === 3;
  const official = next.official;
  const free = !official && cupsOpen(s).length > 0;
  const routine = (Object.keys(ROUTINES) as RoutineId[]).find((r) => ROUTINES[r].join() === s.plan.blocks.join());
  // On the day the coach names the starters: a reserve may be one of them.
  const named = next.bench && atWeekend && starts(s);
  const enters = atWeekend && Boolean(next.kind) && (!next.bench || named);
  const cta = enters && next.kind ? C.HOME.enter(eventName(C, next.kind)) : C.HOME.play;

  return (
    <section aria-label={C.HOME.thisWeek}>
      <div className="flex items-end justify-between gap-3">
        <h1 className="title-slab text-xl md:text-2xl">{C.HOME.thisWeek}</h1>
        <span className="text-xs text-sub">{C.UI.week(s.clock.w)}</span>
      </div>
      {lastSkip ? (
        <p role="status" className="mt-3 text-sm text-sub">
          {lastSkip.weeks > 0 && lastSkip.stop !== "limit" ? `${C.UI.weeks(lastSkip.weeks)}. ` : ""}
          <span className="text-ink">{C.HOME.stopNote[lastSkip.stop]}</span>
        </p>
      ) : null}
      {s.me.out > 0 ? <p className="mt-3 text-sm text-bad">{C.HOME.out}</p> : null}

      <div className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
        {[0, 1, 2].map((i) => {
          const log = s.log[i];
          const planned = settledActivity(s, s.plan.blocks[i]).a;
          const a = log ? log.a : i === s.clock.step ? planned : s.plan.blocks[i];
          const cost = -Math.round(blockCost(s, a));
          const live = running && i === s.clock.step;
          return (
            <button
              key={i}
              type="button"
              disabled={Boolean(log) || running}
              onClick={() => setBlock(i)}
              aria-label={`${dayText(C, s, i)}: ${C.ACT[a].n}`}
              className={cx("panel relative flex min-h-32 flex-col p-3 text-left transition-colors md:min-h-36 md:p-3.5", log ? "" : live ? "!border-orange" : "hover:border-line-strong")}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="kicker">{dayText(C, s, i)}</span>
                <ActIcon a={a} className={cx("h-5 w-5", log ? "text-faint" : "text-sub")} />
              </span>
              <span className={cx("display mt-1.5 text-[17px] font-semibold leading-tight", log ? "text-sub" : "text-ink")}>{C.ACT[a].n}</span>
              {log ? (
                <DoneBlock C={C} b={log} />
              ) : (
                <span className="mt-auto pt-2 text-xs text-sub">
                  {a === "train" ? `${C.ATTR[s.plan.focus === "auto" ? coachFocus(s) : s.plan.focus]}, ` : a === "lab" && labTarget(s) ? `${C.MECH[labTarget(s)!].n}, ` : ""}
                  <span className={cost > 0 ? "text-good" : ""}>{C.HOME.energyCost(cost)}</span>
                </span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          disabled={!free || running}
          onClick={() => setWeekend(true)}
          className={cx(
            "panel relative flex min-h-32 flex-col p-3 text-left transition-colors md:min-h-36 md:p-3.5",
            official ? "!border-blue/60" : free ? "hover:border-line-strong" : "",
            atWeekend && running ? "!border-orange" : "",
          )}
        >
          <span className="flex items-center justify-between gap-2">
            <span className="kicker">{dayText(C, s, 3)}</span>
            {next.kind ? <TrophyIcon className={cx("h-5 w-5", official ? "text-blue-bright" : "text-sub")} /> : <HomeNavIcon className="h-5 w-5 text-faint" />}
          </span>
          <span className="display mt-1.5 text-[17px] font-semibold leading-tight text-ink">{next.kind ? eventName(C, next.kind) : C.HOME.free}</span>
          <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-2 text-xs text-sub">
            {official ? <Badge tone="blue">{C.HOME.official}</Badge> : null}
            {next.bench ? <Badge tone={named ? "good" : "orange"}>{named ? C.HOME.named : C.HOME.bench}</Badge> : null}
            {next.kind && !official ? (
              <span>
                {C.HOME.fieldLevel(Math.round(cupLevel(s, next.kind as CupId)))}, {C.HOME.yours(Math.round(myTeamStrength(s)))}
              </span>
            ) : next.kind ? null : (
              <span>{s.team ? C.HOME.freeDesc : C.UI.noTeam}</span>
            )}
          </span>
        </button>
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]!" role="group" aria-label={C.HOME.routines}>
        {(Object.keys(ROUTINES) as RoutineId[]).map((r) => (
          <button
            key={r}
            type="button"
            disabled={running}
            aria-pressed={routine === r}
            onClick={() => {
              sfx.click();
              playerActions.setBlocks(ROUTINES[r] as readonly [ActivityId, ActivityId, ActivityId]);
            }}
            className={cx("display min-h-11 shrink-0 rounded-lg border px-3 text-[13px] font-semibold sm:min-h-9", routine === r ? "border-line-strong bg-white/[0.06] text-ink" : "border-line text-sub hover:text-ink")}
          >
            {C.ROUTINE[r]}
          </button>
        ))}
      </div>

      <BlockModal C={C} s={s} i={block} onClose={() => setBlock(null)} />
      <WeekendModal C={C} s={s} open={weekend} onClose={() => setWeekend(false)} />

      <div className="action-dock mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
        <Button variant="primary" size="lg" disabled={running} onClick={play} className="max-sm:flex-1 max-sm:!px-2 max-sm:!text-[15px]">
          {cta}
        </Button>
        <Button size="lg" disabled={running || (enters && stopAt(s, true) !== null)} onClick={skip} title={C.HOME.skipHint} className="max-sm:flex-1 max-sm:!px-2 max-sm:!text-[15px]">
          {C.HOME.skip}
        </Button>
        <span className="hidden text-xs text-faint lg:inline">{C.HOME.skipHint}</span>
      </div>
    </section>
  );
}

function LastWeek({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (!s.lastLog.length || s.log.length) return null;
  const g: BlockLog["g"] = {};
  for (const b of s.lastLog) for (const [k, v] of Object.entries(b.g)) g[k as keyof typeof g] = (g[k as keyof typeof g] ?? 0) + (v ?? 0);
  return (
    <section className="panel p-4">
      <h2 className="card-title">{C.HOME.lastWeek}</h2>
      <ul className="mt-2 divide-y divide-line">
        {s.lastLog.map((b, i) => {
          const l = blockLines(C, b);
          return (
            <li key={i} className="flex items-center gap-3 py-2">
              <ActIcon a={b.a} className="h-4 w-4 shrink-0 text-faint" />
              <span className="min-w-0 flex-1 truncate text-sm text-sub">
                {C.ACT[b.a].n}
                {b.auto ? `, ${C.LOG.auto.toLowerCase()}` : ""}
              </span>
              <span className="text-right text-sm">
                <span className={cx("display font-semibold tabular-nums", l.good ? "text-good" : "text-ink")}>{l.big}</span>
                {l.small && !b.auto ? <span className="ml-2 text-xs text-faint">{l.small}</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
      <Gains C={C} g={g} className="mt-3" />
    </section>
  );
}

function News({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [all, setAll] = useState(false);
  const list = s.news.filter((n) => newsText(C, n));
  const shown = all ? list : list.slice(0, 5);
  return (
    <section className="panel p-4">
      <h2 className="card-title">{C.HOME.news}</h2>
      {list.length ? (
        <ul className="mt-2 divide-y divide-line">
          {shown.map((n) => (
            <li key={n.id} className="flex gap-3 py-2 text-sm">
              <span className="w-8 shrink-0 text-xs leading-5 tabular-nums text-faint">{C.UI.weekShort(n.w)}</span>
              <span className="min-w-0 text-ink">{newsText(C, n)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-sub">{C.HOME.noNews}</p>
      )}
      {list.length > 5 && !all ? (
        <Button variant="ghost" size="sm" className="mt-1" onClick={() => setAll(true)}>
          {C.UI.all}
        </Button>
      ) : null}
    </section>
  );
}

function Condition({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const next = nextOfficial(s);
  return (
    <section className="panel space-y-3.5 p-4">
      <Meter label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
      <Meter label={C.UI.form} value={(s.me.form + 10) * 5} right={C.UI.formWord[formTone(s.me.form)]} tone={s.me.form >= 2 ? "good" : s.me.form <= -2 ? "orange" : "blue"} />
      {s.team ? <Meter label={C.UI.chemistry} value={s.team.chem} /> : null}
      <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3 text-xs">
        <span className="text-sub">{C.HOME.nextEvent}</span>
        <span className="text-right text-ink">{rlcsReady(s) ? (next ? `${C.EVENT[next.kind]}, ${C.HOME.inWeeks(next.w - s.clock.w)}` : C.UI.none) : ageAt(s.clock.s) < PC_TIME.rlcsAge ? C.HOME.tooYoung : C.HOME.noRlcsTeam}</span>
      </div>
    </section>
  );
}

function IdleCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section className="panel p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="card-title">{C.IDLE.card}</h2>
        <Button size="sm" role="switch" aria-checked={s.idle.on} onClick={() => playerActions.setIdle(!s.idle.on)}>
          {s.idle.on ? C.IDLE.on : C.IDLE.off}
        </Button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-sub">{s.idle.on ? C.IDLE.cardOn : C.IDLE.cardOff}</p>
    </section>
  );
}

export function HomeTab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (s.phase === "event") return <EventScreen C={C} s={s} />;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-6">
      <div className="min-w-0 space-y-5">
        {s.offers.length ? <OffersBanner C={C} s={s} /> : null}
        <StoryCard C={C} s={s} />
        <WeekBoard C={C} s={s} />
        <RoadPanel C={C} s={s} />
        <LastWeek C={C} s={s} />
        <div className="lg:hidden">
          <Condition C={C} s={s} />
        </div>
        <News C={C} s={s} />
        <div className="lg:hidden">
          <IdleCard C={C} s={s} />
        </div>
      </div>
      <aside className="hidden space-y-4 lg:block">
        <button type="button" onClick={() => goTab("training")} className="block w-full text-left">
          <PlayerCard C={C} me={s.me} team={s.team?.name} org={s.team?.org} />
        </button>
        <Condition C={C} s={s} />
        <IdleCard C={C} s={s} />
      </aside>
    </div>
  );
}
