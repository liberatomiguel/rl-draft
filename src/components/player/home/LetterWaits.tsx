"use client";

/** Player Career: an offer came by email (PC143). One line on the home says who from; it is read and answered there. */

import type { PlayerCopy } from "@/content/playerCopy";
import { mailOf, mailWaits } from "@/engine/player/mail";
import type { PlayerSave } from "@/engine/player/types";
import { ChevronRightIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { Sender, senderOf } from "../mail/Inbox";
import { go } from "../shared";

export function LetterWaits({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const list = mailOf(s).filter((m) => mailWaits(s, m));
  if (!list.length) return null;
  const names = list.map((m) => senderOf(C, s, m));
  return (
    <button type="button" onClick={() => (sfx.click(), go("home", "mail"))} className="panel flex w-full items-center gap-3.5 p-3.5 text-left transition-colors hover:border-line-strong sm:px-5">
      <Sender m={list[0]} name={names[0]} />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-tight text-ink">{C.MAIL.wait(list.length)}</span>
        <span className="mt-0.5 block truncate text-[15px] leading-tight text-sub">{names.join(", ")}</span>
      </span>
      <span className="flex shrink-0 items-center gap-1 text-[15px] font-semibold text-ink">
        {C.MAIL.read}
        <ChevronRightIcon className="size-4" />
      </span>
    </button>
  );
}
