"use client";

/** Player Career: something happened this week. Two or three answers, their price in sight. */

import type { PlayerCopy } from "@/content/playerCopy";
import { settleFx, storyOf } from "@/engine/player/story";
import type { PlayerSave, StoryFx } from "@/engine/player/types";
import { STATS } from "@/config/playerCareer";
import { CloseIcon } from "@/components/ui/icons";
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
  add(fx.mood, F.mood);
  if (fx.mech) list.push({ t: F.mech, good: true });
  return (
    <span className={cx("flex flex-wrap gap-x-2.5 gap-y-0.5 text-[13px]", className)}>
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
      <section className="panel p-4 sm:p-5" aria-label={t.t}>
        <h2 className="card-title">{t.t}</h2>
        <p className="mt-1.5 text-[15px] text-sub">{t.d(pending.p)}</p>
        <div className={"mt-3.5 grid gap-2"}>
          {def.choices.map((c, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                sfx.pick();
                playerActions.answer(i);
              }}
              className="min-h-14 rounded-lg bg-white/[0.04] px-3 py-2.5 text-left transition-colors hover:bg-white/[0.07]"
            >
              <span className="mb-0.5 block text-[15px] font-semibold text-ink">{t.c[i]}</span>
              {c.risk ? <span className="text-[13px] text-sub">{C.STORY.odds(Math.round(c.risk.p * 100))}</span> : <Effects C={C} fx={settleFx(s, c.fx)} />}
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
    <section role="status" className="panel flex items-start justify-between gap-3 p-4 sm:px-5">
      <div className="min-w-0">
        <h2 className="card-title">{t.t}</h2>
        <div className="mt-1.5 text-[15px] text-ink">{t.c[last.choice]}</div>
        <div className="mt-1 text-[13px] text-sub">
          {last.won === undefined ? null : <span className="mr-2">{last.won ? C.STORY.good : C.STORY.bad}</span>}
          <Effects C={C} fx={last.fx} className="!inline-flex" />
        </div>
      </div>
      <button type="button" aria-label={C.UI.close} onClick={playerActions.closeStory} className="-mr-2 -mt-2.5 grid size-11 shrink-0 place-items-center rounded-lg text-sub transition-colors hover:bg-white/[0.07] hover:text-ink">
        <CloseIcon className="size-4" />
      </button>
    </section>
  );
}
