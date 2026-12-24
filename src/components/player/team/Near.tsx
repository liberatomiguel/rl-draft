"use client";

/** Player Career: the three clubs closest to calling him, on one strip that opens the interest view. */

import type { PlayerCopy } from "@/content/playerCopy";
import { radar } from "@/engine/player/scouts";
import type { PlayerSave } from "@/engine/player/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Crest } from "../compete/bits";
import { go } from "../shared";
import { refOfOrg } from "./parts";

export function Near({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const near = radar(s).slice(0, 3);
  if (!near.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.SCOUT.title}</h2>
      <ul className="mt-2 grid gap-x-3 gap-y-1 sm:grid-cols-3">
        {near.map((x) => (
          <li key={x.org.ref} className="min-w-0">
            <button type="button" onClick={() => go("team", "interest")} className="group flex min-h-16 w-full items-center gap-3 rounded-lg px-2 text-left transition-colors hover:bg-white/[0.05]">
            <Crest t={refOfOrg(s, x.org.ref, x.org.n)} size="md" />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[15px] font-semibold text-ink">{x.org.n}</span>
                <span className="font-bold tabular-nums text-ink">{x.interest}</span>
              </span>
              <ProgressBar value={x.interest / 100} tone="blue" className="mt-1.5 !h-1.5" label={`${C.SCOUT.interest}: ${x.org.n}`} />
            </span>
            <ChevronRightIcon className="size-4 shrink-0 text-faint group-hover:text-ink" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
