"use client";

/** Player Career: what is asked of him in this stretch of the season. */

import type { PlayerCopy } from "@/content/playerCopy";
import { askNow } from "@/engine/player/asks";
import type { PlayerSave } from "@/engine/player/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { num } from "./shared";

export function AsksPanel({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const a = s.asks;
  if (!a?.list.length) return null;
  return (
    <section className="panel p-4">
      <h2 className="card-title">{C.ASKS.by[a.by]}</h2>
      <ul className="mt-2.5 space-y-3">
        {a.list.map((x) => {
          const v = askNow(s, x);
          const digits = x.k === "rating" ? 1 : 0;
          return (
            <li key={x.k}>
              <div className="flex items-center gap-2 text-sm">
                {x.done ? <CheckIcon className="h-4 w-4 shrink-0 text-good" /> : null}
                <span className={cx("min-w-0 flex-1", x.done ? "text-sub" : "text-ink")}>{C.ASKS.k[x.k](x.to)}</span>
                {x.done ? null : <span className="shrink-0 text-xs tabular-nums text-faint">{`${num(C, v, digits)} / ${num(C, x.to, digits)}`}</span>}
              </div>
              {x.done ? null : <ProgressBar value={Math.min(1, v / x.to)} className="mt-1.5 !h-1" />}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 border-t border-line pt-2.5 text-xs text-faint" title={a.by === "coach" ? C.ASKS.miss : undefined}>
        {a.by === "self" ? C.ASKS.paySelf : C.ASKS.pay}. {C.ASKS.all}.
      </p>
    </section>
  );
}
