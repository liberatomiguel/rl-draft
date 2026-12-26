"use client";

/**
 * A player in detail, for the squad and the market: his card with the range of
 * his potential, his attributes, his contract and mood, and his season in
 * numbers. The host screen passes the actions; `squadSheetData` fills the sheet
 * for a player of the squad.
 */

import { Fragment } from "react";
import { useCopy } from "@/content/copy";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { baseRarityOf } from "@/engine/cards";
import { avgRatingOf, type PlayerSeasonLine } from "@/engine/career/boxScore";
import { weeklyWage } from "@/engine/career/economy";
import type { ArchetypeId, CareerSave, PotentialBand, SquadPlayer } from "@/engine/career/types";
import type { Stats } from "@/engine/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { agePhase, potBandOfSquad, prizeShareLabelOf, seasonLabelFor, squadAge, statsOfSquad } from "@/components/career/careerUi";
import { UserOrgMark } from "@/components/career/OrgMark";
import { PhaseChip } from "@/components/career/PhaseChip";
import { playerFocusLabel } from "@/components/career/training/TrainingPackageParts";
import { CountryChip } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";

export interface PlayerSheetData {
  name: string;
  overall: number;
  age?: number;
  archetype?: ArchetypeId;
  country?: string;
  region?: string;
  band: PotentialBand;
  stats: Stats;
  /** Squad-only. */
  wage?: number;
  contractLabel?: string;
  /** rc.33 (ECO-10): the contract's prize share, as a label (squad-only). */
  shareLabel?: string;
  /** DEV-04 (rc.33): his phase — "unknown" until a report reveals it (squad and market). */
  phase?: "growing" | "prime" | "declining" | "unknown";
  focusLabel?: string;
  /** The crest of the club he plays for. */
  mark?: React.ReactNode;
  /** The market's facts: his club, the fee, the wage he asks. */
  facts?: { label: string; value: React.ReactNode }[];
  /** Overall points won since the season started (squad-only). */
  gained?: number;
  /** His official series by season, the current one first; empty before his first (squad-only). */
  seasons?: { label: string; line: PlayerSeasonLine }[];
}

/** Everything the sheet shows about a player of the squad. */
export function squadSheetData(save: CareerSave, p: SquadPlayer, C: CareerCopy, statLabels: Record<string, string>): PlayerSheetData {
  return {
    name: p.name,
    overall: p.overall,
    age: squadAge(save, p),
    archetype: p.archetype,
    country: p.country,
    region: p.region,
    band: potBandOfSquad(save, p),
    stats: statsOfSquad(p),
    wage: p.salaryPerSplit,
    contractLabel: seasonLabelFor(p.contractEndSeason),
    shareLabel: prizeShareLabelOf(C, p),
    phase: agePhase(save, p),
    focusLabel: playerFocusLabel(save, p.id, C, statLabels),
    mark: <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="lg" />,
    gained: p.gainedThisSeason,
    seasons: (save.boxStats ?? [])
      .filter((s) => (s.players[p.id]?.games ?? 0) > 0)
      .sort((a, b) => b.seasonIndex - a.seasonIndex)
      .map((s) => ({ label: seasonLabelFor(s.seasonIndex), line: s.players[p.id] })),
  };
}

const STAT_ORDER: (keyof Stats)[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];
const LOW = 60;
const HIGH = 99;
const shareOf = (v: number) => Math.max(0, Math.min(100, ((v - LOW) / (HIGH - LOW)) * 100));

const BOX = "rounded-xl border border-line bg-white/[0.03] p-4 max-sm:p-3";

function AttributeRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_1.75rem] items-center gap-x-3 text-sm max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-x-2 max-sm:gap-y-1">
      <dt className="truncate text-sub">{label}</dt>
      <dd className="contents">
        <ProgressBar value={shareOf(value) / 100} className="max-sm:order-last max-sm:col-span-2" />
        <span className="display text-right text-base font-semibold leading-none tabular-nums text-ink">{value}</span>
      </dd>
    </div>
  );
}

const COLS = ["goals", "assists", "saves", "shots", "score"] as const;

/** His official series: a line per season, then the current one per game. */
function SeasonTable({ seasons, C }: { seasons: NonNullable<PlayerSheetData["seasons"]>; C: CareerCopy }) {
  const B = C.boxScore;
  if (seasons.length === 0) return <p className="text-sm text-sub">{B.seasonEmpty}</p>;
  const cell = "py-2 text-right tabular-nums";
  return (
    <table className="w-full table-fixed text-sm">
      <thead>
        <tr className="text-[13px] text-sub">
          <th scope="col" className="w-[26%] pb-1.5 text-left font-normal sm:w-[22%]">
            <span className="sr-only">{C.boxScore.seasonTitle}</span>
          </th>
          <th scope="col" className="pb-1.5 text-right font-normal">
            <span className="max-sm:hidden">{B.cols.games}</span>
            <abbr title={B.cols.games} className="no-underline sm:hidden">{B.games}</abbr>
          </th>
          {COLS.map((k) => (
            <th key={k} scope="col" className={cx("pb-1.5 text-right font-normal", k === "score" && "max-sm:hidden")}>
              <span className="max-sm:hidden">{B.cols[k]}</span>
              <abbr title={B.cols[k]} className="no-underline sm:hidden">{B[k]}</abbr>
            </th>
          ))}
          <th scope="col" className="pb-1.5 text-right font-normal">
            <span className="max-sm:hidden">{B.cols.rating}</span>
            <abbr title={B.cols.rating} className="no-underline sm:hidden">{B.rating}</abbr>
          </th>
        </tr>
      </thead>
      <tbody className="text-ink">
        {seasons.map(({ label, line }, i) => (
          <Fragment key={label}>
            <tr className="border-t border-line">
              <th scope="row" className="truncate py-2 text-left font-semibold">{label}</th>
              <td className={cell}>{line.games}</td>
              {COLS.map((k) => (
                <td key={k} className={cx(cell, k === "score" && "max-sm:hidden")}>{line[k]}</td>
              ))}
              <td className={cx(cell, "font-semibold")}>{avgRatingOf(line).toFixed(1)}</td>
            </tr>
            {i === 0 ? (
              <tr className="text-sub">
                <th scope="row" className="truncate pb-2 text-left font-normal">{B.perGame}</th>
                <td />
                {COLS.map((k) => (
                  <td key={k} className={cx(cell, "!pt-0", k === "score" && "max-sm:hidden")}>{k === "score" ? Math.round(line[k] / line.games) : (line[k] / line.games).toFixed(1)}</td>
                ))}
                <td />
              </tr>
            ) : null}
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}

export function PlayerSheet({
  data,
  onClose,
  actions,
  children,
}: {
  data: PlayerSheetData | null;
  onClose: () => void;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const t = useCopy();
  const C = useCareerCopy();
  if (!data) return null;

  const ovr = Math.round(data.overall);
  const from = shareOf(Math.max(LOW, data.band.min));
  const to = shareOf(data.band.max);
  const facts = [
    ...(data.facts ?? []),
    ...(data.wage !== undefined
      ? [
          { label: C.squad.wage, value: C.squad.perWeek(formatMoney(weeklyWage(data.wage))) },
          ...(data.contractLabel ? [{ label: C.squad.until, value: data.contractLabel }] : []),
          ...(data.shareLabel ? [{ label: C.player.prizeShare, value: data.shareLabel }] : []),
          ...(data.focusLabel ? [{ label: C.player.trainingFocusLabel, value: data.focusLabel }] : []),
        ]
      : []),
  ];

  const gained = Math.round((data.gained ?? 0) * 10) / 10;
  return (
    <Modal open={Boolean(data)} onClose={onClose} title={data.name} wide className="!max-w-3xl" actions={actions}>
      <div className="grid gap-3 pr-1.5 max-sm:gap-2 max-sm:pr-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className={cx("card-frame p-4 max-sm:p-3 md:col-span-full sm:p-5", `card-${baseRarityOf(ovr)}`)}>
          <div className="relative flex items-center gap-4">
            <span className="w-10 shrink-0 text-center leading-none">
              <span className="display block text-2xl font-bold leading-none tabular-nums text-ink">{ovr}</span>
              <span className="display mt-1 block text-[11px] font-semibold uppercase leading-none text-faint">{C.common.ovr}</span>
            </span>
            <span aria-hidden className="h-11 w-px shrink-0 bg-line-strong" />
            <div className="min-w-0 flex-1">
              {data.archetype ? <p className="text-[15px] font-semibold leading-tight text-ink">{C.player.archetype[data.archetype]}</p> : null}
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-snug text-sub">
                {data.country ? <CountryChip code={data.country} /> : data.region ? <span>{data.region}</span> : null}
                {data.age !== undefined ? <span>{C.player.age(data.age)}</span> : null}
                {data.phase ? <PhaseChip phase={data.phase} /> : null}
              </p>
            </div>
            {data.mark ? <span className="shrink-0">{data.mark}</span> : null}
          </div>
          {/* What he is now, and the range he may reach, on the scale of the attributes. */}
          <div className="relative mt-5 max-sm:mt-3">
            <div className="flex items-baseline justify-between gap-3 text-sm leading-none">
              <span className="text-sub">{C.player.potential}</span>
              {gained > 0 ? <span className="mr-auto font-semibold tabular-nums text-good">{C.player.seasonGain(gained)}</span> : null}
              <span className="display text-base font-semibold tabular-nums text-blue-bright">
                {data.band.min === data.band.max ? data.band.max : `${data.band.min}-${data.band.max}`}
              </span>
            </div>
            <div className="relative mt-2.5 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <span className="absolute inset-y-0 left-0 bg-blue-bright/30" style={{ width: `${to}%` }} />
              <span className="absolute inset-y-0 left-0 bg-blue-bright/50" style={{ width: `${from}%` }} />
              <span className="absolute inset-y-0 left-0 rounded-full bg-ink" style={{ width: `${shareOf(data.overall)}%` }} />
            </div>
          </div>
        </div>

        <section className={BOX}>
          <h4 className="card-title mb-4 max-sm:mb-2">{C.player.attributes}</h4>
          <dl className="grid gap-y-3.5 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-2">
            {STAT_ORDER.map((k) => (
              <AttributeRow key={k} label={t.STAT_LABELS[k]} value={Math.round(data.stats[k])} />
            ))}
          </dl>
        </section>

        <div className="flex min-w-0 flex-col gap-3">
          {facts.length > 0 ? (
            <section className={cx(BOX, "flex-1")}>
              <h4 className="card-title mb-2.5">{C.player.contract}</h4>
              <dl className="divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 py-2 text-sm leading-snug last:pb-0 max-sm:py-1.5">
                    <dt className="shrink-0 text-sub">{f.label}</dt>
                    <dd className="min-w-0 text-right font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
          {children}
        </div>

        {data.seasons ? (
          <section className={cx(BOX, "md:col-span-full")}>
            <h4 className="card-title mb-3">{C.boxScore.seasonTitle}</h4>
            <SeasonTable seasons={data.seasons} C={C} />
          </section>
        ) : null}
      </div>
    </Modal>
  );
}
