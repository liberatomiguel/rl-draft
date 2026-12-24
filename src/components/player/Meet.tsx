"use client";

/** Player Career: somebody from ranked wants to start a team. The third player and the name are his to choose. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import type { Meet, PlayerSave } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Slab } from "./Rail";
import { TeamMark, go } from "./shared";

export function MeetPanel({ C, s, m, onLater }: { C: PlayerCopy; s: PlayerSave; m: Meet; onLater: () => void }) {
  const [third, setThird] = useState(1);
  const [name, setName] = useState(0);
  const T = C.MEET;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-start gap-4">
        <TeamMark id={null} name={m.names[name]} size="lg" />
        <div className="min-w-0">
          <h2 className="section-title">{T.title(m.partner.n)}</h2>
          <p className="mt-1.5 text-[15px] text-sub">{T.d(m.partner.n, C.QUEUE[m.q])}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-ink">
        <span className="flex items-center gap-2.5 font-semibold">
          <Slab s={s} className="size-9 text-base" />
          {s.me.name}
        </span>
        <span className="flex items-center gap-2.5 font-semibold">
          <span className="display grid size-9 place-items-center rounded-lg bg-white/[0.08] text-base font-bold tabular-nums">{Math.floor(m.partner.o)}</span>
          {m.partner.c ? <CountryChip code={m.partner.c} /> : null}
          {m.partner.n}
        </span>
      </div>
      <h3 className="mt-5 text-[15px] font-semibold text-ink">{T.third}</h3>
      <div role="radiogroup" aria-label={T.third} className="mt-2 grid gap-2 md:grid-cols-3">
        {m.thirds.map((p, i) => (
          <button key={p.id} type="button" role="radio" aria-checked={third === i} onClick={() => (sfx.pick(), setThird(i))} className={cx("rounded-lg p-3 text-left transition-colors", third === i ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <span className="flex items-center gap-2.5">
              <span className="display text-xl font-bold tabular-nums leading-none text-ink">{Math.floor(p.o)}</span>
              {p.c ? <CountryChip code={p.c} /> : null}
              <span className="min-w-0 truncate text-[17px] font-semibold text-ink">{p.n}</span>
            </span>
            <span className="mt-2 block text-[15px] font-semibold text-ink">{T.kind[i].n}</span>
            <span className="block text-[13px] leading-snug text-sub">{T.kind[i].d}</span>
          </button>
        ))}
      </div>
      <h3 className="mt-5 text-[15px] font-semibold text-ink">{T.name}</h3>
      <div role="radiogroup" aria-label={T.name} className="mt-2 grid gap-2 sm:grid-cols-3">
        {m.names.map((x, i) => (
          <button key={x} type="button" role="radio" aria-checked={name === i} onClick={() => (sfx.click(), setName(i))} className={cx("flex min-h-12 items-center gap-3 rounded-lg px-3 text-left text-[15px] font-semibold text-ink transition-colors", name === i ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <TeamMark id={null} name={x} size="xs" />
            {x}
          </button>
        ))}
      </div>
      <div className="action-dock mt-5 flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="lg"
          className="max-sm:flex-1"
          onClick={() => {
            sfx.unlock();
            playerActions.formTrio(third, name);
            go("home");
          }}
        >
          {T.go}
        </Button>
        <Button size="lg" variant="ghost" onClick={onLater}>
          {T.later}
        </Button>
      </div>
    </section>
  );
}
