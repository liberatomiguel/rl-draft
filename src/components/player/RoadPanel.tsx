"use client";

/** Player Career: the Road. The chapter he is living, what closes it and what it pays. */

import type { PlayerCopy } from "@/content/playerCopy";
import { ROAD, chapterNow, goalDone, type GoalId } from "@/engine/player/road";
import type { PlayerSave } from "@/engine/player/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { compact, goTab, num, type PlayerTab } from "./shared";

/** Where an open goal is worked on (the ones won on a weekend have no other place than Home). */
const PLACE: Partial<Record<GoalId, PlayerTab>> = {
  rankDiamond: "training", rankChamp: "training", rankGc: "training", rankSsl: "training", firstMech: "training", mastery: "training",
  ovr58: "training", ovr68: "training", ovr76: "training", ovr83: "training", ovr88: "training", ovr94: "training",
  trio: "team", sign: "team", prospect20: "world", qualify: "world", major: "world", worlds: "world", fans50k: "life",
};

function goTo(id: GoalId) {
  goTab(PLACE[id]!);
  if (id === "firstMech" || id === "mastery") setTimeout(() => document.getElementById("lab")?.scrollIntoView(), 60);
}

export function rewardText(C: PlayerCopy, r: { money: number; fans: number; energy: number }): string {
  return [`+${formatMoney(r.money)}`, `+${compact(C, r.fans)} ${C.UI.fans.toLowerCase()}`, `+${r.energy} ${C.UI.energy.toLowerCase()}`].join(", ");
}

export function RoadPanel({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const c = chapterNow(s);
  const i = ROAD.indexOf(c);
  const done = c.goals.filter((g) => goalDone(s, g.id)).length;
  const t = C.ROAD.ch[c.id];
  const closed = s.road.chapters >= ROAD.length;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="kicker">{C.ROAD.chapter(i + 1)}</div>
          <h2 className="display mt-0.5 text-2xl font-bold leading-tight text-ink">{t.n}</h2>
          <p className="mt-0.5 text-sm text-sub">{t.d}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="display whitespace-nowrap text-2xl font-bold tabular-nums leading-none text-ink">{C.UI.of(Math.min(done, c.need), c.need)}</div>
          <div className="mt-1 text-xs text-faint">{closed ? C.ROAD.done : C.ROAD.left(Math.max(0, c.need - done))}</div>
        </div>
      </div>
      <div className="mt-3 flex gap-1" aria-hidden>
        {ROAD.map((x, k) => (
          <span key={x.id} className={cx("h-1.5 flex-1 rounded-sm", k < s.road.chapters ? "bg-good" : k === i ? "bg-orange" : "bg-white/10")} />
        ))}
      </div>
      <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
        {c.goals.map((g) => {
          const ok = goalDone(s, g.id);
          const v = Math.min(g.to, g.now(s));
          return (
            <li key={g.id} className="border-t border-line py-2.5">
              <div className="flex items-center gap-2 text-sm">
                <span className={cx("grid h-5 w-5 shrink-0 place-items-center rounded-[4px] border", ok ? "border-good text-good" : "border-line-strong text-transparent")}>
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {ok || !PLACE[g.id] ? (
                  <span className={cx("min-w-0 flex-1", ok ? "text-sub" : "text-ink")}>{C.ROAD.goal[g.id]}</span>
                ) : (
                  <button type="button" onClick={() => goTo(g.id)} className="-my-2.5 min-h-11 min-w-0 flex-1 text-left text-ink underline decoration-line-strong decoration-1 underline-offset-4 hover:decoration-ink sm:min-h-10">
                    {C.ROAD.goal[g.id]}
                  </button>
                )}
                {!ok && !g.flag ? <span className="text-xs tabular-nums text-faint">{`${num(C, v)} / ${num(C, g.to)}`}</span> : null}
              </div>
              {!ok && !g.flag ? <ProgressBar value={v / g.to} className="mt-2 !h-1" /> : null}
            </li>
          );
        })}
      </ul>
      {closed ? null : (
        <p className="border-t border-line pt-3 text-xs text-sub">
          {C.ROAD.reward}: <span className="text-ink">{rewardText(C, c.reward)}</span>
        </p>
      )}
    </section>
  );
}
