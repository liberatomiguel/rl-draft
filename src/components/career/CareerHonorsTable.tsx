"use client";

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { honorsTableOf } from "@/engine/career/honors";
import { startSeasonOf } from "@/engine/career/era";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Tabs } from "@/components/ui/Tabs";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { OrgMark } from "./OrgMark";

const WHO = ["orgs", "players"] as const;
const EVENTS = ["worlds", "major"] as const;
const FIRST = 10;

/** The all-time title race, by organization or player, for the Majors or Worlds. The club's own row always shows. */
export function CareerHonorsTable({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const [mode, setMode] = useUrlState("by", WHO, "orgs");
  const [tier, setTier] = useUrlState("event", EVENTS, "worlds");
  const [all, setAll] = useState(false);
  const field = tier === "major" ? "majors" : "worlds";
  const rows = honorsTableOf(save, mode)
    .filter((r) => r[field] > 0 || (mode === "orgs" && r.id === "user"))
    .sort((a, b) => b[field] - a[field] || a.name.localeCompare(b.name))
    .map((r, i) => ({ ...r, rank: r[field] > 0 ? i + 1 : null }));
  const shown = all ? rows : rows.filter((r, i) => i < FIRST || r.id === "user");
  const hint = `${save.past ? C.club.honorsPast : startSeasonOf(save) > 0 ? C.rc4Ages.honorsHintSince : C.club.honorsHint}${save.honorsComplete ? "" : ` ${C.club.honorsLegacy}`}`;

  return (
    <section className="panel p-4 sm:p-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 max-sm:-mt-2">
        <div className="flex items-center gap-3">
          <Tabs size="sm" label={C.club.honorsEntityFilter} value={mode} onChange={setMode} className="-ml-2" items={[{ value: "orgs", label: C.club.honorsOrgs }, { value: "players", label: C.club.honorsPlayers }]} />
          <Hint label={C.club.honorsTitles}>{hint}</Hint>
        </div>
        <Tabs size="sm" label={C.club.honorsEventFilter} value={tier} onChange={setTier} className="max-sm:-ml-2" items={[{ value: "worlds", label: C.race.worldsToggle }, { value: "major", label: C.race.majorToggle }]} />
      </div>
      {shown.length > 0 ? (
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-line text-[13px] text-faint">
              <th scope="col" className="w-10 pb-2 pr-3 text-right font-normal sm:w-12">#</th>
              <th scope="col" aria-label={mode === "orgs" ? C.club.honorsOrgs : C.club.honorsPlayers} />
              <th scope="col" className="pb-2 pr-4 text-right font-normal">{C.club.honorsTitles}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const user = r.id === "user";
              return (
                <tr key={r.id} className={cx("h-10 border-b border-line last:border-b-0 sm:h-12", user && "[&>*]:bg-picked [&>*:first-child]:rounded-l-lg [&>*:last-child]:rounded-r-lg")}>
                  <td className="display pr-3 text-right text-base font-bold tabular-nums text-faint">{r.rank ?? "–"}</td>
                  <th scope="row" className="w-full max-w-0 text-left font-normal">
                    <span className="flex min-w-0 items-center gap-3">
                      {mode === "orgs" ? <OrgMark save={save} orgRef={r.id} size="sm" /> : null}
                      <span className={cx("min-w-0 truncate text-[15px] text-ink", user && "font-semibold")}>{r.name}</span>
                    </span>
                  </th>
                  <td className="display pr-4 text-right text-xl font-bold tabular-nums text-ink">{r[field]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <p className="py-6 text-[15px] text-sub">{C.club.honorsEmpty}</p>
      )}
      {!all && rows.length > shown.length ? <Button full className="mt-3" onClick={() => setAll(true)}>{C.common.showMore}</Button> : null}
    </section>
  );
}
