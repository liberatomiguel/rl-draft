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
      <button type="button" onClick={() => go("team", "interest")} className="group min-h-11 text-left sm:min-h-0">
        <h2 className="card-title flex items-center gap-1.5">
          {C.SCOUT.title}
          <ChevronRightIcon className="size-4 text-faint group-hover:text-ink" />
        </h2>
      </button>
      <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-3">
        {near.map((x) => (
          <li key={x.org.ref} className="flex min-w-0 items-center gap-3">
            <Crest t={refOfOrg(s, x.org.ref, x.org.n)} size="md" />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[15px] font-semibold text-ink">{x.org.n}</span>
                <span className="font-bold tabular-nums text-ink">{x.interest}</span>
              </span>
              <ProgressBar value={x.interest / 100} tone="blue" className="mt-1.5 !h-1.5" label={`${C.SCOUT.interest}: ${x.org.n}`} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
