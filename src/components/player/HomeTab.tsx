"use client";

/** Player Career: Home. What waits for an answer, what to do now, what is asked of him. */

import { useState } from "react";
import { PC_TIME } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt } from "@/engine/player/calendar";
import { nextOfficial, rlcsReady } from "@/engine/player/events";
import type { BlockLog, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";
import { AsksPanel } from "./Asks";
import { EventScreen } from "./EventScreen";
import { Inbox } from "./Inbox";
import { NowPanel } from "./NowPanel";
import { RoadPanel } from "./RoadPanel";
import { RoutineCard } from "./Routine";
import { ActIcon, Gains, Meter, PlayerCard, blockLines, energyTone, formTone, goTab, newsText } from "./shared";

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

export function HomeTab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (s.phase === "event") return <EventScreen C={C} s={s} />;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-6">
      <div className="min-w-0 space-y-5">
        <Inbox C={C} s={s} />
        <NowPanel key={`${s.clock.s}:${s.clock.w}:${s.clock.step}`} C={C} s={s} />
        <div className="space-y-5 lg:hidden">
          <AsksPanel C={C} s={s} />
          <Condition C={C} s={s} />
        </div>
        <RoadPanel C={C} s={s} />
        <LastWeek C={C} s={s} />
        <News C={C} s={s} />
        <div className="lg:hidden">
          <RoutineCard C={C} s={s} />
        </div>
      </div>
      <aside className="hidden space-y-4 lg:block">
        <AsksPanel C={C} s={s} />
        <Condition C={C} s={s} />
        <RoutineCard C={C} s={s} />
        <button type="button" onClick={() => goTab("training")} className="block w-full text-left">
          <PlayerCard C={C} me={s.me} team={s.team?.name} org={s.team?.org} />
        </button>
      </aside>
    </div>
  );
}
