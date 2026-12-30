"use client";

/** Player Career: what he recorded some days ago is out (PC145). How it went, on the home, until he looks. */

import type { PlayerCopy } from "@/content/playerCopy";
import { freshReels } from "@/engine/player/studio";
import type { PlayerSave } from "@/engine/player/types";
import { ChevronRightIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { Thumb } from "../social/Thumb";
import { compact, go } from "../shared";

export function ReelOut({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.STUDIO;
  const x = freshReels(s)[0];
  if (!x) return null;
  return (
    <button type="button" onClick={() => (sfx.click(), go("life", "content"))} className="panel flex w-full items-center gap-3.5 p-3 text-left transition-colors hover:border-line-strong sm:gap-5 sm:pr-5">
      <Thumb C={C} s={s} t={x.t} c={x.c} className="w-28 shrink-0 text-[0.6rem] sm:w-40 sm:text-[0.8rem]" />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] leading-tight text-sub">{K.out[x.c]}</span>
        <span className={cx("display mt-1 block text-xl font-bold leading-tight sm:text-2xl", x.tier === 2 ? "text-good" : "text-ink")}>{K.tier[x.tier]}</span>
        <span className="mt-1 block text-[15px] leading-snug text-sub">{`${K.views(compact(C, x.views))}. ${K.got(formatMoney(x.money), compact(C, x.fans))}`}</span>
      </span>
      <ChevronRightIcon className="size-4 shrink-0 text-ink" />
    </button>
  );
}
