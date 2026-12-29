"use client";

/**
 * Club: who the club is and what it has won. Its field leads (crest, name,
 * reputation), then the trophies, the seasons played beside the records and
 * what reputation opens next, and a founded club's achievements.
 */

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { CAREER_BOARD, FEATURES } from "@/config/balance";
import { CAREER_ACHIEVEMENTS } from "@/data/career/achievements";
import { establishedOf, standingOf, standingSenseOf } from "@/engine/career/established";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { AchievementIcon } from "@/components/AchievementIcon";
import { achievementStyle } from "@/components/achievementStyle";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { unlockTrack, useCareerSave } from "@/components/career/careerUi";
import { ClubCar } from "@/components/career/club/ClubCar";
import { ClubIdentity } from "@/components/career/club/ClubIdentity";
import { TrophyCabinet } from "@/components/career/club/TrophyCabinet";
import { Line } from "@/components/career/finances/Line";
import { useOrgCareerCopy } from "@/components/career/orgCopy";
import { CareerShareButton } from "@/components/career/share/CareerShareButton";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";

const PAGE = "mx-auto max-w-6xl max-sm:grid max-sm:grid-cols-[minmax(0,1fr)] max-sm:gap-3 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-6";
const SHOWN = 6;
/** The screen's views on a phone. */
const VIEWS = ["club", "seasons", "car", "achievements"] as const;
const compact = (n: number) => formatMoney(n, { compact: true });

/** The seasons finished, newest first. */
function Seasons({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const [all, setAll] = useState(false);
  const rows = [...save.history].reverse();
  const placements = C.common.placement as Record<string, string>;
  const head = "pb-2 text-[13px] font-normal leading-tight text-sub";
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={C.club.seasonHistory} />
      <table className="w-full text-[15px] tabular-nums">
        <thead>
          <tr>
            <th scope="col" className={cx(head, "text-left")}>{C.finances.chartColSeason}</th>
            <th scope="col" className={cx(head, "text-right")}>{C.club.region}</th>
            <th scope="col" className={cx(head, "text-right")}>{C.finances.desk.points}</th>
            <th scope="col" className={cx(head, "text-right")}>{C.common.tier.worlds}</th>
            <th scope="col" className={cx(head, "text-right max-sm:hidden")}>{C.common.prize}</th>
          </tr>
        </thead>
        <tbody>
          {(all ? rows : rows.slice(0, SHOWN)).map((h) => (
            <tr key={h.seasonIndex}>
              <th scope="row" className="py-2 text-left font-semibold text-ink">{h.label}</th>
              <td className="py-2 pl-3 text-right text-ink">#{h.userRegionRank}</td>
              <td className="py-2 pl-3 text-right text-ink">{h.userSeasonPoints}</td>
              <td className={cx("py-2 pl-3 text-right", h.userWorldsPlacement === "champion" ? "font-semibold text-amber-300" : h.userWorldsPlacement ? "text-ink" : "text-faint")}>
                {h.userWorldsPlacement ? (placements[h.userWorldsPlacement] ?? h.userWorldsPlacement) : "–"}
              </td>
              <td className="py-2 pl-3 text-right text-ink max-sm:hidden">{compact(h.earnings)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > SHOWN ? (
        <Button variant="ghost" size="sm" className="-ml-3.5 mt-1" aria-expanded={all} onClick={() => setAll((v) => !v)}>{all ? C.achievements.showLess : C.common.showMore}</Button>
      ) : null}
    </section>
  );
}

function Records({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const s = save.stats;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={C.club.records} />
      <dl>
        <Line label={C.finances.desk.seriesWon} value={s.seriesWins} />
        <Line label={C.finances.desk.seriesLost} value={s.seriesLosses} />
        <Line label={C.club.recordPrize} value={compact(s.totalPrize)} />
        {s.biggestSigningFee > 0 ? <Line label={C.club.recordBiggestFee} value={compact(s.biggestSigningFee)} /> : null}
      </dl>
    </section>
  );
}

/** A founded club: what is still ahead of its reputation. */
function Unlocks({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const names = C.club.unlockables as Record<string, string>;
  const ahead = unlockTrack(save).filter((e) => !e.unlocked && !e.future).sort((a, b) => a.gate - b.gate).slice(0, SHOWN);
  if (ahead.length === 0) return null;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={C.finances.desk.unlocks} right={<span className="text-[13px] text-sub">{C.club.reputation}</span>} />
      <dl>{ahead.map((e) => <Line key={e.key} label={names[e.key] ?? e.key} value={e.gate} />)}</dl>
    </section>
  );
}

/** An established org: which way its standing moves and what the next tier changes. */
function StandingNotes({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const st = standingOf(save);
  const sense = standingSenseOf(save);
  if (!st || !sense) return null;
  const step = CAREER_BOARD.standing.budgetStep;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      {/* A phone reads this under the standing itself, which the club's field names. */}
      <BoardHead title={C.board.standing.title} className="max-sm:hidden" />
      <div className="space-y-2 text-[15px] leading-snug text-sub max-sm:space-y-1 max-sm:text-sm">
        <p className={sense.drift === "rising" ? "text-good" : sense.drift === "slipping" ? "text-bad" : "text-ink"}>{C.orgmode.sense.drift[sense.drift]}</p>
        <p>{st.next ? C.orgmode.club.promotes(Math.round((step.up - 1) * 100), CAREER_BOARD.profiles[st.next.tier].signCap) : C.orgmode.club.top(Math.round((1 - step.down) * 100))}</p>
      </div>
    </section>
  );
}

function Achievements({ C }: { C: CareerCopy }) {
  const unlocked = useCareerStore((s) => s.achievements.unlocked);
  // The achievements' words live in the core copy, one source with the general list.
  const { ACH_UI } = useCopy();
  const [all, setAll] = useState(false);
  const done = CAREER_ACHIEVEMENTS.filter((a) => unlocked[a.id]).length;
  const rows = [...CAREER_ACHIEVEMENTS].sort((a, b) => Number(Boolean(unlocked[b.id])) - Number(Boolean(unlocked[a.id])));
  return (
    <section className="panel p-4 sm:p-5">
      <BoardHead title={C.achievements.title} right={<span className="text-[15px] font-semibold tabular-nums text-ink">{`${done}/${CAREER_ACHIEVEMENTS.length}`}</span>} />
      <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
        {(all ? rows : rows.slice(0, SHOWN)).map((a) => {
          const at = unlocked[a.id];
          const item = ACH_UI.careerItems[a.id] ?? { name: a.id, desc: "" };
          return (
            <li key={a.id} className="flex items-start gap-3 py-2.5 max-sm:py-1.5">
              <span className={cx("flex size-10 shrink-0 items-center justify-center rounded-lg", at ? achievementStyle({ id: a.id, category: a.tier }).chip : "bg-white/[0.06] text-faint")}>
                <AchievementIcon group="career" id={a.id} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className={cx("flex items-center gap-1.5 text-[15px] font-semibold leading-tight", at ? "text-ink" : "text-sub")}>
                  {item.name}
                  {at ? <CheckIcon className="size-4 shrink-0 text-good" /> : null}
                </span>
                <span className="mt-1 block text-[13px] leading-snug text-sub">{item.desc}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <Button variant="ghost" size="sm" className="-ml-3.5 mt-1" aria-expanded={all} onClick={() => setAll((v) => !v)}>{all ? C.achievements.showLess : C.common.showMore}</Button>
    </section>
  );
}

export function ClubScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useOrgCareerCopy(save);
  const phone = usePhoneView(VIEWS);

  if (!mounted || !save) {
    return (
      <div className={PAGE} aria-busy>
        <div className="h-9 w-56 animate-pulse rounded-lg bg-white/5" />
        <div className="h-48 animate-pulse rounded-2xl bg-white/5" />
        <div className="h-72 animate-pulse rounded-xl bg-white/5" />
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="h-64 animate-pulse rounded-xl bg-white/5 lg:col-span-3" />
          <div className="h-64 animate-pulse rounded-xl bg-white/5 lg:col-span-2" />
        </div>
      </div>
    );
  }

  const established = establishedOf(save);
  const played = save.history.length > 0;
  const V = C.club.views;
  return (
    <div className={PAGE}>
      <CareerPageTitle />
      <PhoneTabs
        className="!-mb-1.5"
        label={C.nav.club}
        value={phone.view}
        onChange={phone.setView}
        items={[
          { value: "club", label: V.club },
          ...(played ? [{ value: "seasons" as const, label: V.seasons }] : []),
          ...(FEATURES.matchViewer ? [{ value: "car" as const, label: V.car }] : []),
          ...(established ? [] : [{ value: "achievements" as const, label: V.achievements }]),
        ]}
      />
      <div className={phone.only("club")}><ClubIdentity save={save} C={C} established={established} /></div>
      <div className={phone.only("club")}><TrophyCabinet stats={save.stats} C={C} right={<CareerShareButton save={save} size="sm" className="whitespace-nowrap max-sm:!px-2.5 max-sm:!text-xs max-sm:!tracking-normal" />} /></div>
      <div className={cx("grid items-start gap-3 sm:gap-4", played ? "lg:grid-cols-5" : "lg:grid-cols-2")}>
        {played ? <div className={cx("min-w-0 lg:col-span-3", phone.only("seasons"))}><Seasons save={save} C={C} /></div> : null}
        <div className={cx("grid min-w-0 items-start gap-3 sm:gap-4 max-sm:empty:hidden", played ? "lg:col-span-2" : "lg:col-span-2 lg:grid-cols-2")}>
          <div className={phone.only(played ? "seasons" : "club")}><Records save={save} C={C} /></div>
          {FEATURES.matchViewer ? <div className={phone.only("car")}><ClubCar save={save} C={C} /></div> : null}
          <div className={cx("empty:hidden", phone.only("club"))}>{established ? <StandingNotes save={save} C={C} /> : <Unlocks save={save} C={C} />}</div>
        </div>
      </div>
      {/* An established org earns none of them. */}
      {established ? null : <div className={phone.only("achievements")}><Achievements C={C} /></div>}
    </div>
  );
}
