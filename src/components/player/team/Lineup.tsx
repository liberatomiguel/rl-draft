"use client";

/** Player Career: the two beside him, one by one: write, and train together. */

import { PC_TIME } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { canWrite } from "@/engine/player/chat";
import { isReal } from "@/engine/player/offers";
import { coachOf, matesOf } from "@/engine/player/team";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { WhistleIcon } from "@/components/ui/icons";
import { CountryChip } from "@/components/ui/Badge";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { FriendCar } from "../friend/FriendCar";
import { go } from "../shared";
import { roomOf } from "./parts";

export function Lineup({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.CLUB;
  const coach = coachOf(s);
  const open = s.phase === "week" && !s.session && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{coach ? K.staff : K.mates}</h2>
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
            </span>
          </li>
        ))}
        {coach ? (
          <li className="flex items-center gap-x-4 py-3 last:pb-0">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#0b1020] text-ink">
              <WhistleIcon className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 text-[15px] font-semibold leading-tight text-ink">
                <span className="truncate">{coach.n}</span>
                {coach.c ? <CountryChip code={coach.c} /> : null}
              </span>
              <span className="mt-0.5 block text-[13px] leading-tight text-sub">{K.coachRole}</span>
            </span>
          </li>
        ) : null}
      </ul>
    </section>
  );
}
