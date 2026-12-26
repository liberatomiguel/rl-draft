"use client";

/**
 * The contract talk, for a signing and a renewal: the offer's levers (length,
 * weekly wage, prize share, signing bonus) on one side, his chance of signing
 * and what the deal does to the books on the other, then "Send offer". His
 * answer comes only once it is sent; a refusal raises what he needs and names
 * it, and "Meet his price" sets it.
 *
 * Every number is the engine's answer (`contract.negotiationAnswerFor`,
 * through `careerFlow.signingTalkFor` / `renewalTalkFor`); every move is the
 * engine's (`talkSetFor` for a slider, `talkPressFor` for a ± press).
 */

import { useState, type ReactNode } from "react";
import { talkPressFor, talkSetFor, type ContractOffer, type NegotiationAnswer, type TalkLever } from "@/engine/career/contract";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";

type Talk = CareerCopy["market"]["negotiation"];

const money = (w: number) => formatMoney(w);

/** One lever: its name, his ask and the offer on a line, then − / track / +. */
function LeverSlider({
  label,
  side,
  value,
  display,
  min,
  max,
  step,
  tick,
  onSet,
  down,
  up,
  go,
  labels,
  why,
  disabled,
}: {
  label: string;
  /** What he asks on this lever. */
  side?: string;
  value: number;
  display: ReactNode;
  min: number;
  max: number;
  step: number;
  /** His ask on the track. */
  tick?: number;
  onSet: (v: number) => void;
  down: ContractOffer | null;
  up: ContractOffer | null;
  go: (o: ContractOffer) => void;
  labels: { down: string; up: string };
  /** Why a way is closed (null = open). */
  why: { down: string | null; up: string | null };
  disabled?: boolean;
}) {
  const span = Math.max(1, max - min);
  const pct = (v: number) => Math.max(0, Math.min(100, ((v - min) / span) * 100));
  const step1 = (way: "down" | "up", next: ContractOffer | null, sign: string) => (
    <Button size="sm" aria-label={labels[way]} title={why[way] ?? undefined} className="!min-h-11 w-11 shrink-0 !px-0 !text-lg" onClick={() => next && go(next)} disabled={disabled || !next}>
      {sign}
    </Button>
  );
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-sub">{label}</span>
        <span className="display text-2xl font-bold leading-none tabular-nums text-ink">{display}</span>
      </div>
      <div className="mt-2 flex items-center gap-3 max-sm:mt-0.5">
        {step1("down", down, "−")}
        <div className="relative h-11 min-w-0 flex-1">
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
            <div className="absolute inset-y-0 left-0 rounded-full bg-ink" style={{ width: `${pct(value)}%` }} />
          </div>
          {tick !== undefined ? <div className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 rounded bg-white/50" style={{ left: `calc(${pct(tick)}% - 1px)` }} aria-hidden /> : null}
          <input
            type="range"
            aria-label={label}
            min={min}
            max={Math.max(min + step, max)}
            step={step}
            value={value}
            disabled={disabled || max <= min}
            onChange={(e) => onSet(Number(e.target.value))}
            className="talk-range absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent disabled:cursor-default [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink"
          />
        </div>
        {step1("up", up, "+")}
      </div>
      {side ? <p className="text-center text-[13px] leading-none text-sub max-sm:-mt-1">{side}</p> : null}
    </div>
  );
}

/** What moves his answer: each lever off his ask, with its weekly worth to him. */
export function talkEffectsOf(talk: NegotiationAnswer, N: Talk): { label: string; amount: string }[] {
  const { offer, ask, effects } = talk;
  const share = offer.sharePct - ask.sharePct;
  const bonus = offer.bonus - ask.bonus;
  const row = (label: string, amount: number) => ({ label, amount: N.effectWeekly(formatMoneyDelta(amount)) });
  return [
    ...(share !== 0 ? [row(N.effectShare(share), effects.share)] : []),
    ...(bonus !== 0 ? [row(N.effectBonus(formatMoneyDelta(bonus, { compact: true })), effects.bonus)] : []),
    ...(effects.length > 0 ? [row(N.effectLength(talk.lengthSeasons), effects.length)] : []),
    ...(talk.refusals > 0 ? [row(N.effectRefusals(talk.refusals), effects.refusals)] : []),
  ];
}

/** His chance of signing, and the offer's worth to him against what he signs for. */
function HisChance({ talk, N }: { talk: NegotiationAnswer; N: Talk }) {
  const { zone } = talk;
  const left = Math.max(0, zone.zeroWorth);
  const right = Math.max(left + 1, zone.askWorth);
  const pct = (v: number) => Math.max(0, Math.min(100, ((v - left) / (right - left)) * 100));
  const sure = talk.odds >= 1;
  const oddsPct = Math.round(talk.odds * 100);
  const effects = talkEffectsOf(talk, N);
  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-sub">
        {N.odds}
        <Hint label={N.odds}>
          <span className="grid gap-2">
            <span>{N.sendHint}</span>
            {effects.map((e) => (
              <span key={e.label} className="flex justify-between gap-3">
                <span>{e.label}</span>
                <span className="font-semibold tabular-nums">{e.amount}</span>
              </span>
            ))}
          </span>
        </Hint>
      </div>
      <p
        role="meter"
        aria-label={N.odds}
        aria-valuenow={oddsPct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cx("display mt-1.5 text-[2.75rem] font-bold max-sm:mt-1 max-sm:text-4xl leading-none tabular-nums", sure ? "text-good" : talk.odds >= 0.5 ? "text-ink" : "text-bad")}
      >
        {sure ? N.oddsSure : `${oddsPct}%`}
      </p>
      <div className="relative mt-3 h-4" aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
          <div className={cx("h-full rounded-full transition-[width] duration-200 motion-reduce:transition-none", sure ? "bg-good" : "bg-ink")} style={{ width: `${pct(talk.worth)}%` }} />
        </div>
        <div className="absolute inset-y-0 w-0.5 rounded bg-white/60" style={{ left: `calc(${pct(zone.needWorth)}% - 1px)` }} />
      </div>
      <p className="mt-1 text-[13px] text-sub">{N.sureFrom(money(zone.needWorth))}</p>
    </div>
  );
}

/** What a send came back with: signed (the host closes the sheet), refused, or not sent (the host shows why). */
export type TalkSendResult = "signed" | "refused" | "error";

export function SalaryNegotiator({
  talk,
  onChange,
  onSend,
  length,
  facts,
  blocked,
  disabled,
}: {
  /** The engine's answer to the current offer (`signingTalkFor` / `renewalTalkFor`). */
  talk: NegotiationAnswer;
  /** The next offer (an empty offer = his ask). */
  onChange: (next: ContractOffer) => void;
  /** rc.36: send the offer — the host runs the flow and says how it went. Omitted = no send row. */
  onSend?: () => TalkSendResult;
  /** rc.36: the contract length, a lever of the offer (the host owns it: it reprices his ask). */
  length?: {
    value: 1 | 2 | 3;
    options: readonly (1 | 2 | 3)[];
    onChange: (l: 1 | 2 | 3) => void;
    /** A note under the row (a final-season deal). */
    note?: ReactNode;
  };
  /** What the deal does to the books: `OfferFact` rows. */
  facts?: ReactNode;
  /** rc.36: why the offer cannot be sent (the money checks) — the send is disabled and says so. */
  blocked?: string | null;
  disabled?: boolean;
}) {
  const C = useCareerCopy();
  const N = C.market.negotiation;
  const { zone, offer, ask, limits } = talk;
  /** rc.36: his answer to the last offer sent, when he refused it (the refusal is the save's; this is only the sheet's line). */
  const [refused, setRefused] = useState<number | null>(null);
  const atAsk = offer.sharePct === ask.sharePct && offer.bonus === ask.bonus && offer.weekly >= zone.topWeekly;
  const press = (lever: TalkLever, dir: 1 | -1) => talkPressFor(talk, lever, dir);
  const set = (lever: TalkLever) => (v: number) => onChange(talkSetFor(talk, lever, v));
  const why = N.why;

  const send = () => {
    if (!onSend) return;
    const sent = offer.weekly;
    setRefused(onSend() === "refused" ? sent : null);
  };

  return (
    <div className="grid gap-x-8 gap-y-6 max-sm:gap-y-3 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="space-y-5 max-sm:space-y-2.5">
        <div className="flex min-h-8 items-center justify-between gap-2">
          <h3 className="card-title">{N.groupOffer}</h3>
          <Button variant="ghost" size="sm" onClick={() => onChange({})} disabled={disabled || atAsk}>
            {N.fullAsk}
          </Button>
        </div>
        {length ? (
          <div>
            <span className="text-sm text-sub">{N.length}</span>
            <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${length.options.length}, minmax(0, 1fr))` }}>
              {length.options.map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={length.value === l}
                  disabled={disabled}
                  onClick={() => length.onChange(l)}
                  className={cx("min-h-11 rounded-lg px-1 text-sm font-semibold transition-colors", length.value === l ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}
                >
                  {C.market.seasons(l)}
                </button>
              ))}
            </div>
            {length.note ? <div className="mt-2 text-[13px] text-orange-bright">{length.note}</div> : null}
          </div>
        ) : null}

        <LeverSlider
          label={N.wage}
          value={offer.weekly}
          display={money(offer.weekly)}
          min={zone.minWeekly}
          max={Math.max(zone.minWeekly, zone.topWeekly)}
          step={Math.max(1, Math.min(zone.stepWeekly, 10))}
          onSet={set("wage")}
          down={press("wage", -1)}
          up={press("wage", 1)}
          go={onChange}
          labels={{ down: N.wageDown, up: N.wageUp }}
          why={{ down: limits.wageDown ? why.minimum : null, up: limits.wageUp ? why.ask : null }}
          disabled={disabled}
        />

        {/* The prize share (ECO-10): every player has it (rc.35), his ask is the tick */}
        {zone.shareLever ? (
          <LeverSlider
            label={N.share}
            side={ask.sharePct > 0 ? N.shareAsk(ask.sharePct) : N.shareAskNone}
            value={offer.sharePct}
            display={`${offer.sharePct}%`}
            min={zone.shareMin}
            max={zone.shareMax}
            step={1}
            tick={ask.sharePct}
            onSet={set("share")}
            down={press("share", -1)}
            up={press("share", 1)}
            go={onChange}
            labels={{ down: N.shareDown, up: N.shareUp }}
            why={{
              down: limits.shareDown === "none" ? why.noShare : limits.shareDown ? why.shareLeast : null,
              up: limits.shareUp === "most" ? why.shareMost : limits.shareUp ? why.shareMinimum : null,
            }}
            disabled={disabled}
          />
        ) : null}

        {zone.bonusMax > 0 ? (
          <LeverSlider
            label={N.bonus}
            side={N.bonusAsk(formatMoney(ask.bonus, { compact: true }))}
            value={offer.bonus}
            display={money(offer.bonus)}
            min={0}
            max={zone.bonusMax}
            step={zone.bonusStep}
            tick={ask.bonus}
            onSet={set("bonus")}
            down={press("bonus", -1)}
            up={press("bonus", 1)}
            go={onChange}
            labels={{ down: N.bonusDown, up: N.bonusUp }}
            why={{
              down: limits.bonusDown ? why.noBonus : null,
              up: limits.bonusUp === "most" ? why.bonusMost : limits.bonusUp ? why.shareMinimum : null,
            }}
            disabled={disabled}
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-5 rounded-xl border border-line bg-white/[0.03] p-4 max-sm:gap-3 max-sm:p-3 sm:p-5">
        <HisChance talk={talk} N={N} />
        {facts ? <dl>{facts}</dl> : null}
        {onSend ? (
          <div className="mt-auto">
            {refused !== null ? (
              <div role="status" className="mb-4">
                <p className="text-[15px] font-semibold text-bad">{N.refused(money(refused))}</p>
                <p className="mt-0.5 text-[13px] text-sub">{N.nowWants(money(zone.floorWeekly))}</p>
                {offer.weekly < zone.floorWeekly ? (
                  <Button full className="mt-3" onClick={() => onChange({ ...offer, weekly: zone.floorWeekly })} disabled={disabled}>
                    {N.meetPrice}
                  </Button>
                ) : null}
              </div>
            ) : null}
            {blocked ? <p className="mb-3 text-[13px] text-orange-bright">{blocked}</p> : null}
            <Button variant="primary" full className="!min-h-11" disabled={disabled || Boolean(blocked)} onClick={send}>
              {N.send}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
