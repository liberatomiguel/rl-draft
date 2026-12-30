"use client";

/** Player Career: what he does by himself, set in one place (PC117, PC120): the queues, the trainings, the order they come in, and the way to start. */

import { useState, type ReactNode } from "react";
import { PROGRAM_IDS, PROGRAMS, QUEUES, STATS, type ProgramId, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { comingUp, planOf, planPrograms, type IdlePlan } from "@/engine/player/idle";
import { programKnown, programOpen } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { RankBadge } from "@/components/ui/RankBadge";
import { Toggle } from "@/components/ui/Toggle";
import { ChevronRightIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { DrillArt } from "../profile/DrillArt";
import { colorOf, nextStep, num, RankBar, rankFull, rankOf, Tick } from "../shared";

/** The next things he does, as many as fit in a line. */
const AHEAD = 6;

/** The trainings he can repeat by himself: the ones he has done. */
export const knownPrograms = (s: PlayerSave): ProgramId[] => PROGRAM_IDS.filter((p) => programOpen(s, p) && programKnown(s, p));
const statsOf = (C: PlayerCopy, p: ProgramId): string =>
  STATS.filter((k) => PROGRAMS.find((x) => x.id === p)?.stats[k]).map((k) => C.ATTR[k]).join(", ");

/** One half of the plan: on or off, and what to pick in it. */
function Part({ label, on, onChange, children }: { label: string; on: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <section aria-label={label}>
      <div className="[&_label>span:first-child>span]:!text-xl [&_label>span:first-child>span]:!font-bold [&_label>span:first-child>span]:!leading-none [&_label]:items-center">
        <Toggle label={label} checked={on} onChange={(v) => (sfx.click(), onChange(v))} />
      </div>
      <div inert={!on} className={cx("mt-3 transition-opacity", !on && "opacity-30")}>
        {children}
      </div>
    </section>
  );
}

const CARD = "relative min-w-0 overflow-hidden rounded-xl text-left transition-colors";
const card = (on: boolean) => (on ? "picked text-ink" : "bg-white/[0.04] text-sub hover:bg-white/[0.08] hover:text-ink");

function QueueCard({ C, s, q, on, onClick }: { C: PlayerCopy; s: PlayerSave; q: QueueId; on: boolean; onClick: () => void }) {
  const { mmr } = s.me.q[q];
  const r = rankOf(q, mmr);
  const step = nextStep(C, r, mmr);
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={onClick} className={cx(CARD, card(on), "p-3 sm:p-4")}>
      <span className="absolute right-2.5 top-2.5 sm:right-3.5 sm:top-3.5">
        <Tick on={on} />
      </span>
      <span className="flex items-center gap-3 max-sm:flex-col max-sm:items-start max-sm:gap-2">
        <RankBadge rank={r.badge} variant="menu" size="md" className="!size-14 shrink-0 sm:!size-[4.5rem]" />
        <span className="min-w-0">
          <span className="display block text-[1.75rem] font-bold leading-none text-ink sm:text-[2.25rem]">{C.QUEUE[q]}</span>
          <span className="mt-1.5 block text-[13px] font-semibold leading-tight max-sm:min-h-[2.5em]">{rankFull(C, r)}</span>
        </span>
      </span>
      <RankBar C={C} r={r} className="mt-3" />
      <span className="mt-1.5 block text-[13px] tabular-nums leading-tight max-sm:hidden">{step ? C.DAY.toRank(num(C, step.v), step.to) : `${num(C, mmr)} MMR`}</span>
    </button>
  );
}

function DrillCard({ art, name, note, on, off, onClick }: { art: ReactNode; name: string; note: string; on: boolean; /** Not done yet: only shown. */ off?: boolean; onClick?: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={on} disabled={off} onClick={onClick} className={cx(CARD, off ? "bg-white/[0.03] text-sub" : card(on), "flex flex-col p-1.5")}>
      <span className={cx("relative block aspect-[16/9] w-full overflow-hidden rounded-lg", off && "opacity-40 grayscale")}>{art}</span>
      <span className="block px-1.5 pb-1.5 pt-2.5">
        <span className="block text-[15px] font-semibold leading-tight">{name}</span>
        <span className="mt-1 block text-[13px] leading-tight text-sub">{note}</span>
      </span>
    </button>
  );
}

/** The order it all comes in: what the choices above turn into. */
function Order({ C, s, plan, tone }: { C: PlayerCopy; s: PlayerSave; plan: IdlePlan | null; tone: string }) {
  const D = C.DAY;
  return (
    <div className="min-w-0 max-sm:mb-1.5 max-sm:!basis-full sm:flex-1">
      {plan ? (
        <>
          <p className="text-[13px] leading-none text-sub">{D.order}</p>
          <ol className="mt-2 flex h-9 min-w-0 items-center gap-1 overflow-hidden">
            {comingUp(s, plan, AHEAD).map((x, i) => (
              <li key={i} className="flex min-w-0 shrink-0 items-center gap-1 max-sm:[&:nth-child(n+5)]:hidden">
                {i ? <ChevronRightIcon aria-hidden className="size-3.5 shrink-0 text-faint" /> : null}
                {x.a === "ranked" ? (
                  <span className="display grid h-9 min-w-12 place-items-center rounded-md bg-white/[0.07] px-2 text-base font-bold text-ink">{C.QUEUE[x.q]}</span>
                ) : (
                  <span role="img" aria-label={C.PROGRAM[x.p].n} title={C.PROGRAM[x.p].n}>
                    <DrillArt p={x.p} tone={tone} className="h-9 w-16 rounded-md" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </>
      ) : (
        <p className="flex h-[3.625rem] items-center text-[15px] text-sub">{D.pickOne}</p>
      )}
    </div>
  );
}

export function PlanModal({ C, s, qs, train, onClose }: { C: PlayerCopy; s: PlayerSave; /** Opened from ranked: the queues picked there. */ qs?: readonly QueueId[]; /** Opened from training. */ train?: boolean; onClose: () => void }) {
  const D = C.DAY;
  const list = knownPrograms(s);
  const later = PROGRAM_IDS.filter((p) => programOpen(s, p) && !list.includes(p));
  const [x, setX] = useState<{ ranked: boolean; train: boolean; qs: QueueId[]; p: ProgramId | null }>(() => {
    const was = planOf(s);
    return { ranked: was.mix !== "train" || Boolean(qs), train: was.mix !== "ranked" || Boolean(train), qs: qs ? [...qs] : was.qs, p: was.p && list.includes(was.p) ? was.p : null };
  });
  const plan: IdlePlan | null = x.ranked || x.train ? { mix: x.ranked && x.train ? "both" : x.ranked ? "ranked" : "train", qs: x.qs, p: x.p } : null;
  const flip = (q: QueueId) => {
    const next = QUEUES.filter((k) => (k === q ? !x.qs.includes(k) : x.qs.includes(k)));
    if (!next.length) return;
    sfx.click();
    setX({ ...x, qs: next });
  };
  const start = () => {
    if (!plan) return;
    sfx.start();
    onClose();
    playerActions.leaveAlone("hand", plan);
  };
  const tone = colorOf(s).accent;
  const round = planPrograms(s, { mix: "train", qs: x.qs, p: null });
  return (
    <Modal
      open
      wide
      className="!max-w-4xl"
      title={D.live}
      onClose={onClose}
      summary={<p className="mb-4 text-[15px] leading-snug text-sub max-sm:mb-3">{D.planNote}</p>}
      actions={
        <>
          <Order C={C} s={s} plan={plan} tone={tone} />
          <Button variant="primary" size="lg" className="self-end sm:min-w-48" disabled={!plan} onClick={start}>
            {D.startAlone}
          </Button>
        </>
      }
    >
      <div className="space-y-6 max-sm:space-y-5">
        <Part label={D.ranked} on={x.ranked} onChange={(v) => setX({ ...x, ranked: v })}>
          <div role="group" aria-label={D.pickQueues} className="grid grid-cols-3 gap-3 max-sm:gap-2">
            {QUEUES.map((q) => (
              <QueueCard key={q} C={C} s={s} q={q} on={x.qs.includes(q)} onClick={() => flip(q)} />
            ))}
          </div>
        </Part>
        <Part label={D.train} on={x.train} onChange={(v) => setX({ ...x, train: v })}>
          <div role="radiogroup" aria-label={D.train} className="grid grid-cols-2 gap-3 max-sm:gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {list.length > 1 ? (
              <DrillCard
                art={
                  <span className="flex h-full gap-0.5">
                    {round.map((p) => (
                      <DrillArt key={p} p={p} tone={tone} className="h-full min-w-0 flex-1" />
                    ))}
                  </span>
                }
                name={D.inTurn}
                note={D.inTurnNote}
                on={x.p === null}
                onClick={() => (sfx.click(), setX({ ...x, p: null }))}
              />
            ) : null}
            {list.map((p) => (
              <DrillCard
                key={p}
                art={<DrillArt p={p} tone={tone} className="size-full" />}
                name={C.PROGRAM[p].n}
                note={statsOf(C, p)}
                on={x.p === p || list.length === 1}
                onClick={() => (sfx.click(), setX({ ...x, p }))}
              />
            ))}
            {later.map((p) => (
              <DrillCard key={p} art={<DrillArt p={p} tone={tone} className="size-full" />} name={C.PROGRAM[p].n} note={D.playOnce} on={false} off />
            ))}
          </div>
        </Part>
      </div>
    </Modal>
  );
}
