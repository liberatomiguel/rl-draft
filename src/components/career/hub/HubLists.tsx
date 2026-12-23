"use client";

/** HQ's mail: the latest letters, each a way into the inbox. */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { MailRow } from "@/components/career/news/MailParts";
import { BoardHead } from "@/components/ui/BoardHead";

const SHOWN = 4;

export function InboxBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const mail = save.mail.slice(0, SHOWN);
  if (mail.length === 0) return null;
  return (
    <section data-tour="hub-inbox" className="panel p-4 sm:p-5">
      <BoardHead title={C.hub.inboxTeaser} href="/career/news" />
      <ul className="-mx-2">
        {mail.map((m) => <MailRow key={m.id} save={save} C={C} item={m} preview={false} />)}
      </ul>
    </section>
  );
}
