"use client";

/** Player Career: something happened this week. Two or three answers, their price in sight. */

import type { PlayerCopy } from "@/content/playerCopy";
import { settleFx, storyOf } from "@/engine/player/story";
import type { PlayerSave, StoryFx } from "@/engine/player/types";
import { STATS } from "@/config/playerCareer";
import { Button } from "@/components/ui/Button";
import { formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { num } from "./shared";

export function Effects({ C, fx, className }: { C: PlayerCopy; fx: StoryFx; className?: string }) {
  const F = C.STORY.fx;
  const list: { t: string; good: boolean }[] = [];
  const add = (v: number | undefined, unit: string, digits = 0) => {
    if (v) list.push({ t: `${v > 0 ? "+" : ""}${num(C, v, digits)} ${unit}`, good: v > 0 });
  };
  add(fx.energy, F.energy);
  if (fx.form) list.push({ t: fx.form > 0 ? C.STORY.formUp : C.STORY.formDown, good: fx.form > 0 });
  add(fx.chem, F.chem);
  add(fx.trust, F.trust);
  add(fx.fans, F.fans);
  add(fx.mmr, F.mmr);
  if (fx.money) list.push({ t: formatMoneyDelta(fx.money), good: fx.money > 0 });
  for (const k of STATS) add(fx.attr?.[k], C.ATTR[k], 1);
  if (fx.lab) list.push({ t: F.lab, good: true });
  return (
    <span className={cx("flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs", className)}>
      {list.map((x) => (
        <span key={x.t} className={x.good ? "text-good" : "text-bad"}>
          {x.t}
        </span>
      ))}
    </span>
  );
}

export function StoryCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { pending, last } = s.story;
  const def = pending ? storyOf(pending.id) : undefined;
  if (pending && def) {
    const t = C.STORY.s[pending.id];
    return (
      <section className="panel-strong p-4 sm:p-5" aria-label={t.t}>
        <h2 className="display text-xl font-semibold leading-tight text-ink">{t.t}</h2>
        <p className="mt-1 text-sm text-sub">{t.d(pending.p)}</p>
        <div className={cx("mt-3.5 grid gap-2", def.choices.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
          {def.choices.map((c, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                sfx.pick();
                playerActions.answer(i);
              }}
              className="panel flex min-h-16 flex-col justify-between gap-1.5 p-3 text-left transition-colors hover:border-line-strong"
            >
              <span className="display text-[15px] font-semibold text-ink">{t.c[i]}</span>
              {c.risk ? <span className="text-xs text-sub">{C.STORY.odds(Math.round(c.risk.p * 100))}</span> : <Effects C={C} fx={settleFx(s, c.fx)} />}
            </button>
          ))}
        </div>
      </section>
    );
  }
  if (!last) return null;
  const t = C.STORY.s[last.id];
  if (!t) return null;
  return (
    <section role="status" className="panel pop-in flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="min-w-0">
        <div className="display text-[15px] font-semibold text-ink">{t.c[last.choice]}</div>
        <div className="mt-1 text-xs text-sub">
          {last.won === undefined ? null : <span className="mr-2">{last.won ? C.STORY.good : C.STORY.bad}</span>}
          <Effects C={C} fx={last.fx} className="!inline-flex" />
        </div>
      </div>
      <Button size="sm" variant="ghost" onClick={playerActions.closeStory}>
        {C.STORY.ok}
      </Button>
    </section>
  );
}
