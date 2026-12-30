"use client";

/** Player Career: the two beside him, one by one: write, train together, and in a team of their own bring somebody else in (PC128). */

import { useState } from "react";
import { PC_TEAM, PC_TIME } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { canWrite } from "@/engine/player/chat";
import { isReal, swapList, swapWait } from "@/engine/player/offers";
import { matesOf } from "@/engine/player/team";
import type { PlayerSave, ScenePlayer } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { FriendCar } from "../friend/FriendCar";
import { go } from "../shared";
import { roomOf } from "./parts";

function Swap({ C, s, out, onClose }: { C: PlayerCopy; s: PlayerSave; out: ScenePlayer; onClose: () => void }) {
  const K = C.CLUB;
  const [pick, setPick] = useState<string | null>(null);
  const list = swapList(s, out.id);
  return (
    <Modal
      open
      title={K.swapT(out.n)}
      onClose={onClose}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            {C.UI.cancel}
          </Button>
          <Button
            variant="primary"
            disabled={!pick}
            onClick={() => {
              sfx.pick();
              playerActions.swapMate(out.id, pick!);
              onClose();
            }}
          >
            {K.swapGo}
          </Button>
        </>
      }
    >
      <p className="text-[15px] text-sub">{K.swapD(PC_TEAM.swap.chem)}</p>
      <div role="radiogroup" aria-label={K.swapT(out.n)} className="mt-4 grid gap-2">
        {list.map(({ p, met }) => (
          <button key={p.id} type="button" role="radio" aria-checked={pick === p.id} onClick={() => (sfx.click(), setPick(p.id))} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${pick === p.id ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]"}`}>
            <span className="display w-9 shrink-0 text-2xl font-bold tabular-nums leading-none text-ink">{Math.floor(p.o)}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-semibold text-ink">{p.n}</span>
              <span className="block text-[13px] text-sub">{[C.ARCH[p.k].n, roomOf(C, p), met ? K.swapMet : isReal(p.id) ? K.realOne : ""].filter(Boolean).join(", ")}</span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  );
}

export function Lineup({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.CLUB;
  const [out, setOut] = useState<ScenePlayer | null>(null);
  const wait = swapWait(s);
  const open = s.phase === "week" && !s.session && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {K.mates}
        {wait === null ? null : <Hint label={K.mates}>{K.swapHint}</Hint>}
      </h2>
      <ul className="mt-2 divide-y divide-line">
        {matesOf(s).map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3 last:pb-0">
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-[#0b1020]">
              <FriendCar name={p.n} className="w-[92%]" />
            </span>
            <span className="min-w-0 flex-1 basis-32">
              <span className="block truncate text-[15px] font-semibold leading-tight text-ink">{p.n}</span>
              <span className="mt-0.5 block text-[13px] leading-tight text-sub">{isReal(p.id) ? K.realOne : roomOf(C, p)}</span>
            </span>
            <span className="flex flex-wrap gap-2 max-sm:w-full max-sm:[&>*]:flex-1">
              <Button variant={canWrite(s, p.id) ? "secondary" : "ghost"} size="sm" onClick={() => (sfx.click(), go("home", `chat-${p.id}`))}>
                {K.write}
              </Button>
              <Button variant="ghost" size="sm" disabled={!open} onClick={() => (sfx.start(), playerActions.play({ a: "team", m: p.id }, null), go("home"))}>
                {K.trainTwo}
              </Button>
              {wait === null ? null : (
                <Button variant="ghost" size="sm" disabled={wait > 0 || s.phase !== "week"} title={wait > 0 ? K.swapIn(wait) : undefined} onClick={() => (sfx.click(), setOut(p))}>
                  {K.swap}
                </Button>
              )}
            </span>
          </li>
        ))}
      </ul>
      {wait ? <p className="mt-3 text-[13px] text-sub">{K.swapIn(wait)}</p> : null}
      {out ? <Swap C={C} s={s} out={out} onClose={() => setOut(null)} /> : null}
    </section>
  );
}
