"use client";

/** The careers worth keeping, both kinds, with the stars each one made. */

import { useState } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useSagaCopy } from "@/content/sagaCopy";
import { bookStars, type BookEntry } from "@/engine/sagas";
import { UserOrgMark } from "@/components/career/OrgMark";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon, StarIcon } from "@/components/ui/icons";
import { useProfileStore } from "@/store/profileStore";

const FIRST = 6;

function Mark({ e }: { e: BookEntry }) {
  if (e.mode === "manager" && e.crestId && e.colors)
    return <UserOrgMark identity={{ crestId: e.crestId, colors: { ...e.colors, tertiary: e.colors.tertiary ?? "#f5f7fa" }, abbrev: e.abbrev ?? "", ...(e.realOrgRef ? { realOrgRef: e.realOrgRef } : {}) }} size="lg" />;
  return <span aria-hidden className="display grid size-12 shrink-0 place-items-center rounded-lg text-xl font-bold uppercase text-[#0b1020]" style={{ background: e.colors?.primary ?? "#e9eef8" }}>{e.name.slice(0, 1)}</span>;
}

export function CareerBook() {
  const S = useSagaCopy();
  const B = S.book;
  const { SETUP } = useCopy();
  const book = useProfileStore((s) => s.careerBook);
  const [all, setAll] = useState(false);
  if (!FEATURES.careerSagas || !book?.length) return null;
  const shown = all ? book : book.slice(0, FIRST);
  return (
    <section className="mt-8">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="section-title flex items-center gap-1.5">{B.title}<Hint label={B.title}>{B.hint}</Hint></h2>
        <span className="flex items-center gap-1.5 text-amber-300" role="img" aria-label={S.card.stars(bookStars(book))}><StarIcon className="size-5" /><span className="display text-2xl font-bold leading-none tabular-nums text-ink">{bookStars(book)}</span></span>
      </div>
      <ul className="grid gap-3 max-sm:gap-2 md:grid-cols-2">
        {shown.map((e) => {
          const won = ([["worlds", e.worlds], ["majors", e.majors], ["regionals", e.regionals]] as const).filter(([, n]) => n > 0);
          return (
            <li key={e.id} className="panel flex min-w-0 items-center gap-4 p-4 max-sm:gap-3 max-sm:p-3">
              <Mark e={e} />
              <div className="min-w-0 flex-1">
                <p className="display truncate text-xl font-bold leading-tight text-ink">{e.name}</p>
                <p className="text-sm text-sub">{B.modes[e.mode]}, {SETUP.regionNames[e.region]}, {B.seasons(e.seasons)}</p>
                {won.length ? <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-ink">{won.map(([k, n]) => <span key={k}>{B[k]} <span className="font-bold tabular-nums">{n}</span></span>)}</p> : null}
                {e.story ? <p className="mt-1 flex items-center gap-1.5 text-sm text-ink">{S.story[e.story.id].n}{e.story.done ? <><CheckIcon className="size-4 text-good" /><span className="sr-only">{S.start.kept}</span></> : null}</p> : null}
              </div>
              {e.stars ? <span className="flex shrink-0 items-center gap-1 text-amber-300" role="img" aria-label={S.card.stars(e.stars)}><StarIcon className="size-4" /><span className="display text-xl font-bold leading-none tabular-nums text-ink">{e.stars}</span></span> : null}
            </li>
          );
        })}
      </ul>
      {!all && book.length > FIRST ? <Button className="mt-3 max-sm:w-full" onClick={() => setAll(true)}>{B.more}</Button> : null}
    </section>
  );
}
