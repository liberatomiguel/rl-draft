"use client";

/** Player Career: the orgs that look at him, why, and the door he can knock on. */

import { useState } from "react";
import { PC_SCOUT, PC_SETS } from "@/config/playerPlays";
import type { PlayerCopy } from "@/content/playerCopy";
import { radar, scoutOf, tryoutLock, tryoutNeed, tryoutSet, type Scouted } from "@/engine/player/people";
import type { PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { openSession } from "./live";
import { Fig, TeamMark, compact, num } from "./shared";

function Reason({ label, now, want }: { label: string; now: [string, number]; want: [string, number] }) {
  return (
    <div className="flex justify-between gap-2">
      <dt className="text-sub">{label}</dt>
      <dd className={cx("tabular-nums", now[1] >= want[1] ? "text-good" : "text-ink")}>{`${now[0]} / ${want[0]}`}</dd>
    </div>
  );
}

function OrgCard({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Scouted }) {
  const lock = s.phase === "week" ? tryoutLock(s, x) : "wait";
  const need = tryoutNeed(x.interest);
  return (
    <article className="panel flex h-full flex-col p-4">
      <div className="flex items-start gap-3">
        <TeamMark id={x.org.ref} name={x.org.n} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="display truncate text-lg font-semibold leading-tight text-ink">{x.org.n}</h3>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {x.kind === "academy" ? <Badge>{C.TEAM.academy}</Badge> : null}
            {x.dream ? <Badge tone="gold">{C.SCOUT.dream}</Badge> : null}
          </div>
        </div>
        <Fig label={C.UI.strength} value={Math.round(x.strength)} className="text-right" />
      </div>
      <div className="mt-4 flex items-baseline justify-between text-xs">
        <span className="text-sub">{C.SCOUT.interest}</span>
        <span className="display text-base font-bold tabular-nums text-ink">{x.interest}%</span>
      </div>
      <ProgressBar value={x.interest / 100} tone={x.interest >= PC_SCOUT.open ? "good" : "blue"} className="mt-1 !h-1.5" label={C.SCOUT.interest} />
      <dl className="mt-3 space-y-1 text-xs">
        <Reason label={C.SCOUT.level} now={[num(C, x.level[0]), x.level[0]]} want={[num(C, x.level[1]), x.level[1]]} />
        <Reason label={C.SCOUT.rating} now={[num(C, x.rating[0], 1), x.rating[0]]} want={[num(C, x.rating[1], 1), x.rating[1]]} />
        <Reason label={C.SCOUT.fans} now={[compact(C, x.fans[0]), x.fans[0]]} want={[compact(C, x.fans[1]), x.fans[1]]} />
      </dl>
      <div className="mt-auto pt-4">
        <Button full disabled={lock !== null} onClick={() => (sfx.start(), openSession({ k: "tryout", org: x.org.ref, name: x.org.n, need, set: tryoutSet(s, x) }))}>
          {C.SCOUT.ask}
        </Button>
        <p className="mt-1.5 text-center text-xs text-faint">{lock ? C.SCOUT.lock[lock] : C.SCOUT.need(need, PC_SETS.tryout.plays)}</p>
      </div>
    </article>
  );
}

export function Radar({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [open, setOpen] = useState(false);
  const list = radar(s);
  const all = Object.values(s.scene.orgs)
    .filter((o) => o.r === s.me.region && o.ref !== s.team?.org)
    .map((o) => scoutOf(s, o))
    .sort((a, b) => b.strength - a.strength || a.org.n.localeCompare(b.org.n));
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="title-slab text-xl md:text-2xl">{C.SCOUT.title}</h2>
        <Button size="sm" onClick={() => setOpen(true)}>
          {C.SCOUT.pickDream}
        </Button>
      </div>
      <p className="mt-2 text-sm text-sub">{list.length ? C.SCOUT.note : C.SCOUT.none}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {list.map((x) => (
          <OrgCard key={x.org.ref} C={C} s={s} x={x} />
        ))}
      </div>
      <Modal open={open} title={C.SCOUT.dream} onClose={() => setOpen(false)} wide>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {all.map((x) => (
            <button
              key={x.org.ref}
              type="button"
              aria-pressed={x.dream}
              onClick={() => {
                sfx.pick();
                playerActions.dream(x.dream ? null : x.org.ref);
                setOpen(false);
              }}
              className={cx("panel flex min-h-14 items-center gap-2.5 p-2.5 text-left transition-colors", x.dream ? "!border-orange" : "hover:border-line-strong")}
            >
              <TeamMark id={x.org.ref} name={x.org.n} size="sm" />
              <span className="display min-w-0 flex-1 truncate text-sm font-semibold text-ink">{x.org.n}</span>
              <span className="display text-sm font-semibold tabular-nums text-sub">{Math.round(x.strength)}</span>
            </button>
          ))}
        </div>
      </Modal>
    </section>
  );
}
