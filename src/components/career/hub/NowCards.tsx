"use client";

/**
 * Road to Worlds hub — the "Needs you" cards (v2.0 hub rebuild, R26). Each
 * card is one decision or one stop the clock cannot pass on its own: a
 * season stop, an event today, an incoming bid, a Community Cup invite.
 * Extracted from HubScreen so the hub itself reads as layout. (rc.34
 * review: the sponsor offers render as `SponsorDecision` in HQ's decision
 * block; rc.33's NowSponsorChoice is gone.)
 */

import { EventBrand } from "../event/EventBrand";
import { EventRewardsTable } from "../event/EventRewardsTable";
import { CommunityLineup } from "../CommunityLineup";
import { useRouter } from "next/navigation";
import { CAREER_EMERGENCY_SALE, CAREER_SALARY, CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { breachesToEndFor, insertMoneyFor, loanBreachesOf } from "@/engine/career/economy";
import { emergencyLoanViewOf, nextBreachParamsOf, ruledOutFor, tradeCashOf, uncoveredAbsenceOf } from "@/store/careerFlow";
import { deadlineDateText } from "@/components/career/finances/loanDates";
import { isWindowWeek, regionalForQualifier, seasonModelOf, weekOfDay } from "@/engine/career/calendar";
import type { CareerEventDef, CareerSave, TradeProposal, TransferOffer } from "@/engine/career/types";
import { insertById, type InsertEffects } from "@/data/career/inserts";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import { dateOfDay, nameOfRef, squadAge } from "@/components/career/careerUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { TeamStars } from "@/components/career/TeamStars";
import { DECISION_TITLE, TierChip, maxPointsOf, prizePoolOf } from "@/components/career/hub/hubShared";
import { formatLineOf } from "@/components/career/event/WeekendPlan";
import { Badge } from "@/components/ui/Badge";
import { MarketValueTag } from "@/components/career/MarketValueTag";
import { Button } from "@/components/ui/Button";
import { clubOpponentOf, clubPointsOf, eventNameOf } from "@/components/career/clubEraUi";
import { useCopy } from "@/content/copy";
import { eventDayViewOf } from "@/components/career/hub/eventDayView";

type DatesCopy = CareerCopy["dates"];

/** v2.0 (R33): the mid-week insert — one question, two clear options. rc.2:
 *  every consequence is an ICON row (cash · reputation · chemistry · training)
 *  with a signed value, so the trade-off reads at a glance. */
export function NowInsert({
  C,
  id,
  onChoose,
  seasonIndex = 0,
}: {
  C: CareerCopy;
  id: string;
  onChoose: (key: "a" | "b") => void;
  /** rc.32 (M1): the catalogue's money is season-0 money — shown on the money index, as booked. */
  seasonIndex?: number;
}) {
  const def = insertById.get(id);
  const item = C.inserts.items[id];
  if (!def || !item) return null;
  return (
    <div>
      <EventBrand name={id} size="lg" className="mb-3" />
      <p className="kicker mb-1">{C.inserts.kinds[def.kind]}</p>
      <h2 className={DECISION_TITLE}>{item.title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-sub">{item.body}</p>
      {/* rc9 HQ: two equal answers, so two equal outlines (option A's orange tint read as the recommended one). */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {def.options.map((o) => (
          <button
            key={o.key}
            type="button"
            onClick={() => onChoose(o.key)}
            className="flex min-h-24 flex-col rounded-lg border border-line px-4 py-3 text-left transition-colors hover:border-orange/60"
          >
            <span className="display text-[15px] font-semibold leading-snug text-ink">{o.key === "a" ? item.a : item.b}</span>
            <InsertEffectRows fx={o.effects} C={C} seasonIndex={seasonIndex} />
          </button>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-faint">{C.inserts.expires}</p>
    </div>
  );
}

function InsertEffectRows({ fx, C, seasonIndex }: { fx: InsertEffects; C: CareerCopy; seasonIndex: number }) {
  const rows: { key: string; icon: React.ReactNode; label: string; value: string; good: boolean }[] = [];
  const money = fx.money ? insertMoneyFor(fx.money, seasonIndex) : 0;
  if (money) rows.push({ key: "money", icon: <CoinGlyph />, label: C.inserts.fx.money, value: formatMoneyDelta(money, { compact: true }), good: money > 0 });
  if (fx.rep) rows.push({ key: "rep", icon: <RepGlyph />, label: C.inserts.fx.repLabel, value: `${fx.rep > 0 ? "+" : ""}${fx.rep}`, good: fx.rep > 0 });
  if (fx.chemistry) rows.push({ key: "chem", icon: <ChemGlyph />, label: C.inserts.fx.chemLabel, value: `${fx.chemistry > 0 ? "+" : "−"}`, good: fx.chemistry > 0 });
  if (fx.trainingWeeks)
    rows.push({
      key: "train",
      icon: <TrainGlyph />,
      label: C.inserts.fx.trainingLabel,
      value: C.inserts.fx.trainingWeeks(fx.trainingWeeks),
      good: fx.trainingWeeks > 0,
    });
  if (rows.length === 0) {
    return <span className="mt-2 text-[11px] text-faint">{C.inserts.fx.none}</span>;
  }
  return (
    <ul className="mt-2 space-y-1">
      {rows.map((r) => (
        <li key={r.key} className="flex items-center gap-2 text-xs">
          {/* rc9 HQ: the icon names the subject, so it sits plain; the signed value carries the colour. */}
          <span className="flex h-5 w-5 items-center justify-center text-faint">{r.icon}</span>
          <span className="text-sub">{r.label}</span>
          <span className={cx("display ml-auto font-bold", r.good ? "text-good" : "text-bad")}>{r.value}</span>
        </li>
      ))}
    </ul>
  );
}

const glyphProps = { viewBox: "0 0 24 24", className: "h-3.5 w-3.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const CoinGlyph = () => (
  <svg {...glyphProps}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v9M9.5 10c0-1 1-1.6 2.5-1.6s2.5.6 2.5 1.5c0 2.2-5 1.4-5 3.6 0 .9 1 1.5 2.5 1.5s2.5-.6 2.5-1.6" />
  </svg>
);
const RepGlyph = () => (
  <svg {...glyphProps}>
    <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9l-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8Z" />
  </svg>
);
const ChemGlyph = () => (
  <svg {...glyphProps}>
    <path d="M10 14a4 4 0 0 1 0-5.6l2.3-2.3a4 4 0 0 1 5.6 5.6L16.5 13" />
    <path d="M14 10a4 4 0 0 1 0 5.6l-2.3 2.3a4 4 0 0 1-5.6-5.6L7.5 11" />
  </svg>
);
const TrainGlyph = () => (
  <svg {...glyphProps}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" />
  </svg>
);

/** v2.0: a pending Community Cup / Invitational invite the player has not committed to. */
export function NowInvite({
  save,
  C,
  D,
  def,
  onAccept,
  onPass,
}: {
  save: CareerSave;
  C: CareerCopy;
  D: DatesCopy;
  def: CareerEventDef;
  onAccept: () => void;
  onPass: () => void;
}) {
  const router = useRouter();
  const daysAway = def.day - save.clock.day;
  return (
    <div>
      <EventBrand name={def.name} className="mb-2.5" />
      <h2 className={DECISION_TITLE}>{C.hub.inviteTitle(eventNameOf(C, def))}</h2>
      {/* rc9 HQ: one tag (the tier) and one line of facts, in place of four tinted badges. */}
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <TierChip tier={def.tier} club={def.club} />
        <span className="text-sm text-sub">
          {formatDateShort(D, dateOfDay(save.clock.seasonIndex, def.day, save))} · {formatDaysAway(D, daysAway)} ·{" "}
          <span className="display font-semibold text-ink">{formatMoney(prizePoolOf(def, save.difficulty), { compact: true })}</span>
        </span>
      </div>
      <p className="mt-3 max-w-md text-sm text-sub">
        {C.hub.inviteBody(formatDateShort(D, dateOfDay(save.clock.seasonIndex, def.day, save)))}
      </p>
      <EventRewardsTable save={save} def={def} C={C} compact />
      <CommunityLineup save={save} def={def} C={C} />
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="primary" size="md" onClick={onAccept}>
          {C.hub.inviteAccept}
        </Button>
        <Button variant="ghost" size="md" onClick={onPass}>
          {C.hub.invitePass}
        </Button>
        <Button variant="secondary" size="md" onClick={() => router.push("/career/event")}>
          {C.calendar.field}
        </Button>
      </div>
    </div>
  );
}

/**
 * RTW-05 (rc.33): the squad is under three and an event is due — the clock
 * holds on its eve (and the event cannot start) until a third player signs.
 * A free agent can take the empty seat any day; a Community Cup can be passed.
 * rc.34 (Miguel, 31/10): a regional (or the qualifier leading to it) can be
 * skipped — `onSkip` (careerFlow.skipShortSquadEventFlow): no entry, the
 * clock moves on, the next regional asks again.
 */
export function NowSquadShort({
  save,
  C,
  def,
  onPass,
  onSkip,
}: {
  save: CareerSave;
  C: CareerCopy;
  def: CareerEventDef;
  onPass: () => void;
  onSkip?: () => void;
}) {
  const router = useRouter();
  const unofficial = def.tier === "t3" || def.tier === "t2";
  // rc.39 F6 (R103): three under contract, one ruled out, nobody on the bench.
  const absent = save.squad.length >= 3 ? uncoveredAbsenceOf(save) : null;
  return (
    <div>
      <p className="kicker mb-1 text-bad">{C.hub.squadShortKicker}</p>
      <h2 className={DECISION_TITLE}>{absent ? C.hub.squadShortAbsentTitle : C.hub.squadShortTitle}</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-sub">
        {absent ? C.hub.squadShortAbsentBody(absent.name, eventNameOf(C, def), C.hub.absenceReasons[save.pendingUnavailability?.reason ?? "fitness"]) : C.hub.squadShortBody(save.squad.length, eventNameOf(C, def))}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {/* rc.39 F6 (R103): a reserve only signs in a window — the Market is an answer only while one is open. */}
        {!absent || isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save)) ? (
          <Button variant="primary" size="md" className="min-h-11" onClick={() => router.push("/career/market")}>
            {C.hub.squadShortMarket}
          </Button>
        ) : null}
        <Button variant="secondary" size="md" className="min-h-11" onClick={() => router.push("/career/squad")}>
          {C.hub.squadShortSquad}
        </Button>
        {unofficial ? (
          <Button variant="ghost" size="md" className="min-h-11" onClick={onPass}>
            {C.hub.invitePass}
          </Button>
        ) : null}
        {onSkip ? (
          <Button variant={absent ? "primary" : "ghost"} size="md" className="min-h-11" onClick={onSkip}>
            {absent ? C.hub.squadShortAbsentSkip : C.hub.squadShortSkip}
          </Button>
        ) : null}
      </div>
      {onSkip ? (
        <p className="mt-2 max-w-xl text-xs text-faint">
          {(absent ? C.hub.squadShortAbsentSkipHint : C.hub.squadShortSkipHint)(
            def.club ? eventNameOf(C, def) : def.tier === "qualifier" ? (regionalForQualifier(def)?.name ?? def.name) : def.name,
          )}
        </p>
      ) : null}
    </div>
  );
}

export function NowSeason({ save, C, onGo }: { save: CareerSave; C: CareerCopy; onGo: () => void }) {
  const ended = save.phase === "ended";
  return (
    <div>
      <h2 className={DECISION_TITLE}>{ended ? C.ceremonies.legacyTitle : C.ceremonies.seasonReview}</h2>
      <Button variant="primary" size="lg" className="mt-5 w-full sm:w-auto" onClick={onGo}>
        {C.hub.continue}
      </Button>
    </div>
  );
}

export function NowEvent({
  save,
  C,
  D,
  def,
  daysAway,
  primaryLabel,
  onPrimary,
  onAdvanceDay,
  onPass,
  stage,
  day,
}: {
  save: CareerSave;
  C: CareerCopy;
  D: DatesCopy;
  def: CareerEventDef;
  daysAway: number;
  primaryLabel: React.ReactNode;
  onPrimary: () => void;
  onAdvanceDay?: () => void;
  onPass?: () => void;
  /**
   * v2.0 (R40): the weekend phase, in place of the matchday badge — "Swiss
   * stage" / "Swiss stage complete" (Saturday) / "Championship Sunday".
   */
  stage?: { label: string; tone: "orange" | "good" | "gold"; live?: boolean };
  /** The day the card is about (Sunday of a two-day event); defaults to `def.day`. */
  day?: number;
}) {
  const fieldRegion =
    def.region ?? (def.tier === "t2" || def.tier === "t3" ? save.identity.region : null);
  const fieldOrgs = Object.values(save.world.orgs).filter(
    (o) => !fieldRegion || o.region === fieldRegion,
  );
  const fieldStars = fieldOrgs.length
    ? fieldOrgs.reduce((s, o) => s + o.stars, 0) / fieldOrgs.length
    : 0;
  // Club era: no Season Points; London and the Club Finale pay Club Points (their champion's share).
  const points = def.club ? clubPointsOf(def) : maxPointsOf(def.tier);
  // A league matchday pays at the table's end: the card names this week's opponent instead of a prize pool.
  const opponent = clubOpponentOf(save, def);
  // RTW-05 (rc.33): ruled out only while a reserve covers him.
  const unavailable = daysAway === 0 ? ruledOutFor(save, def) : null;
  // rc4 F1 (R365–R367): the day as the calendar and the bracket have it — a single series reads as a
  // matchup, a day of several as the user's path; the stage in plain words, the event's own mark.
  const T = useCopy().TOURNAMENT_UI;
  const view = eventDayViewOf(save, C, T.roundNames, def, day ?? def.day);
  const dateLine = formatDateShort(D, dateOfDay(save.clock.seasonIndex, day ?? def.day, save));
  // The live stage reads in the bracket's words (Swiss · Round 3, UB Round 2); a finished day ("Saturday complete") and a
  // spectator's day keep the day's own name, the out shows on the path line.
  const badge = stage
    ? { ...stage, label: stage.live && !view.out ? (view.stage ?? stage.label) : stage.label }
    : view.stage
      ? { label: view.stage, tone: "orange" as const }
      : null;
  const recordText = view.record ? T.record(view.record.wins, view.record.losses) : null;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-start gap-3">
          {/* rc4 F1 (R368): a partner's cup wears its mark again (rc.10 dropped it with the old header). */}
          {view.brand ? <EventBrand name={def.name} size="sm" /> : null}
          <div className="min-w-0">
            <h2 className={DECISION_TITLE}>{eventNameOf(C, def)}</h2>
            <p className="mt-1.5 text-sm text-sub">{formatLineOf(C, def)}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {badge ? <Badge tone={badge.tone}>{badge.label}</Badge> : null}
          <TierChip tier={def.tier} club={def.club} />
        </div>
      </div>

      {view.shape === "single" ? (
        // A single series: the two sides face to face (the user on the left), the day and the stakes under them.
        <div className="mt-4 rounded-lg border border-blue/30 bg-blue/10 px-3 py-3 sm:px-4">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <OrgMark orgRef="user" save={save} size="md" className="shrink-0" />
              <div className="min-w-0">
                <p className="display truncate text-base font-bold leading-tight text-ink sm:text-lg">{save.identity.orgName}</p>
                {view.user.line ? <p className="mt-0.5 text-xs tabular-nums text-sub">{view.user.line}</p> : null}
              </div>
            </div>
            <span className="display text-xs font-bold uppercase tracking-widest text-faint">{C.rc4Flows.single.vs}</span>
            {view.opponent ? (
              <div className="flex min-w-0 items-center justify-end gap-2.5 text-right">
                <div className="min-w-0">
                  <p className="display truncate text-base font-bold leading-tight text-ink sm:text-lg">{nameOfRef(save, view.opponent.ref)}</p>
                  {view.opponent.line ? <p className="mt-0.5 text-xs tabular-nums text-sub">{view.opponent.line}</p> : null}
                </div>
                <OrgMark save={save} orgRef={view.opponent.ref} size="md" className="shrink-0" />
              </div>
            ) : (
              <p className="text-right text-sm text-sub">{C.rc4Flows.path.notPaired}</p>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-2.5 text-xs text-sub">
            <span>{dateLine}</span>
            {view.stakes ? (
              <span>
                <span className="kicker mr-1.5">{C.rc4Flows.stakes}</span>
                <span className="font-semibold text-ink">{view.stakes}</span>
              </span>
            ) : null}
          </div>
        </div>
      ) : (
      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-lg border border-blue/30 bg-blue/10 px-3 py-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <OrgMark orgRef="user" save={save} size="md" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{save.identity.orgName}</p>
            <p className="mt-0.5 text-xs text-sub">
              {dateLine}
              {recordText ? <span className="tabular-nums"> · {C.rc4Flows.path.record} {recordText}</span> : null}
              {view.out ? <span className="font-semibold text-bad"> · {C.rc4Flows.stage.out}</span> : null}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-start gap-x-5 gap-y-2">
          {view.opponent && !view.out ? (
            // The user's next series, once paired (a bracket day under way).
            <div className="flex min-w-0 items-center gap-2">
              <OrgMark save={save} orgRef={view.opponent.ref} size="sm" className="shrink-0" />
              <div className="min-w-0">
                <p className="display truncate text-lg font-bold leading-none text-ink">{nameOfRef(save, view.opponent.ref)}</p>
                <p className="mt-1 text-xs text-sub">{C.rc4Flows.path.next}</p>
              </div>
            </div>
          ) : opponent ? (
            <div className="flex min-w-0 items-center gap-2">
              <OrgMark save={save} orgRef={opponent} size="sm" className="shrink-0" />
              <div className="min-w-0">
                <p className="display truncate text-lg font-bold leading-none text-ink">{nameOfRef(save, opponent)}</p>
                <p className="mt-1 text-xs text-sub">{C.clubEra.opponent}</p>
              </div>
            </div>
          ) : def.club?.round || prizePoolOf(def, save.difficulty) <= 0 ? null : (
          // rc4: an Open's Swiss group pays nothing (its finals do), so no "$0 Prize pool" lead figure.
          <div>
            <p className="display text-lg font-bold leading-none tabular-nums text-ink">{formatMoney(prizePoolOf(def, save.difficulty), { compact: true })}</p>
            <p className="mt-1 text-xs text-sub">{C.calendar.prizePool}</p>
          </div>
          )}
          {points !== null ? (
            <div>
              <p className="display text-lg font-bold leading-none tabular-nums text-ink">{points}</p>
              <p className="mt-1 text-xs text-sub">{def.club ? C.clubEra.race.tabs.points : C.common.seasonPoints}</p>
            </div>
          ) : null}
          <div>
            <TeamStars stars={Math.round(fieldStars)} size="sm" className="h-[18px]" />
            <p className="mt-1 text-xs text-sub">{C.calendar.fieldQuality}</p>
          </div>
        </div>
        {view.stakes ? (
          <p className="w-full border-t border-line pt-2 text-xs text-sub">
            <span className="kicker mr-1.5">{C.rc4Flows.stakes}</span>
            <span className="font-semibold text-ink">{view.stakes}</span>
          </p>
        ) : null}
      </div>
      )}

      {unavailable ? (
        <p className="mt-3 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2 text-xs text-bad">
          {C.event.unavailableNotice(unavailable.name)}
        </p>
      ) : null}

      <CommunityLineup save={save} def={def} C={C} />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button variant="primary" size="lg" className="flex-1 sm:flex-none" onClick={onPrimary}>
          {view.cta ?? primaryLabel}
        </Button>
        {onPass ? <Button variant="ghost" size="lg" onClick={onPass}>{C.hub.invitePass}</Button> : null}
        {onAdvanceDay ? (
          <Button variant="ghost" size="md" className="min-h-11" onClick={onAdvanceDay}>
            {C.hub.advanceDay}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function NowBid({
  save,
  C,
  offer,
  onAccept,
  onDecline,
}: {
  save: CareerSave;
  C: CareerCopy;
  offer: TransferOffer;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const orgName = offer.otherRef ? nameOfRef(save, offer.otherRef) : "?";
  const orgStars = offer.otherRef ? (save.world.orgs[offer.otherRef]?.stars ?? 0) : 0;
  const player = save.squad.find((p) => p.id === offer.playerId);

  return (
    <div>
      {/* rc.37 F2: BELOW / ABOVE MARKET VALUE on an emergency offer or a Blockbuster bid. */}
      {offer.blockbuster || offer.emergency ? (
        <div className="mb-2">
          <MarketValueTag offer={offer} />
        </div>
      ) : null}
      {offer.blockbuster ? (
        <>
          <Badge tone="gold" className="mb-2">
            {C.market.blockbuster}
          </Badge>
          {/* rc.32 (Miguel, 30/10): what a Blockbuster is, its price, the cost of refusing. */}
          <p className="mb-3 max-w-xl text-xs leading-relaxed text-sub">
            {blockbusterWhatOf(C, orgName)}
          </p>
        </>
      ) : null}
      {/* rc.37 F2: an emergency-sale offer says what it is (below market, any day, while the books are red). */}
      {offer.emergency ? (
        <>
          <Badge tone="bad" className="mb-2">
            {C.market.emergencyBadge}
          </Badge>
          <p className="mb-3 max-w-xl text-xs leading-relaxed text-sub">
            {C.market.emergencyWhat(CAREER_EMERGENCY_SALE.validDays)}
          </p>
        </>
      ) : null}
      {/* R135 (ECO-06): the offer answers the user's own listing. */}
      {offer.listed ? (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge tone="blue">{C.market.transferList.offerTag}</Badge>
          {offer.ask !== undefined && offer.fee < offer.ask ? (
            <span className="text-xs font-semibold text-orange-bright">{C.market.transferList.counterLine(formatMoney(offer.ask, { compact: true }))}</span>
          ) : null}
        </div>
      ) : null}
      <div className="flex items-center gap-3">
        {offer.otherRef ? <OrgMark save={save} orgRef={offer.otherRef} size="lg" /> : null}
        <div className="min-w-0">
          <p className="display truncate text-lg font-bold uppercase tracking-wide text-ink">
            {orgName} <TeamStars stars={orgStars} size="sm" className="ml-1 align-middle" />
          </p>
          <p className="text-xs text-sub">{C.market.bidFrom(orgName)}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-lg border border-line bg-white/[0.03] p-3">
        <div className="min-w-0">
          <p className="display truncate text-xl font-bold text-ink">{offer.playerName}</p>
          {player ? (
            <p className="text-xs text-sub">
              {C.common.ovrShort(Math.round(player.overall))} · {C.player.age(squadAge(save, player))}{" "}
              · {C.player.archetype[player.archetype]}
            </p>
          ) : null}
        </div>
        <div className="text-right">
          <p className="kicker">{C.market.fee}</p>
          <p className="display text-2xl font-bold tabular-nums text-ink">
            {formatMoney(offer.fee, { compact: true })}
          </p>
        </div>
      </div>

      {/* rc.33 (UX-07): the refusal cost lives in the Blockbuster's own sentence above — a plain bid says nothing. */}

      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="primary" size="lg" onClick={onAccept}>
          {C.market.accept}
        </Button>
        <Button variant="danger" size="lg" onClick={onDecline}>
          {C.market.decline}
        </Button>
      </div>
    </div>
  );
}

/** R135 (ECO-06): an agreed or countered player-for-player trade waits for the manager's yes or no. */
export function NowTrade({
  save,
  C,
  proposal,
  onAccept,
  onDecline,
}: {
  save: CareerSave;
  C: CareerCopy;
  proposal: TradeProposal;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const orgName = nameOfRef(save, proposal.orgRef);
  const orgStars = save.world.orgs[proposal.orgRef]?.stars ?? 0;
  const cash = tradeCashOf(proposal);
  return (
    <div>
      <Badge tone="blue" className="mb-2">
        {C.market.trade.nowTitle}
      </Badge>
      <div className="flex items-center gap-3">
        <OrgMark save={save} orgRef={proposal.orgRef} size="lg" />
        <div className="min-w-0">
          <p className="display truncate text-lg font-bold uppercase tracking-wide text-ink">
            {orgName} <TeamStars stars={orgStars} size="sm" className="ml-1 align-middle" />
          </p>
          <p className="text-xs text-sub">
            {proposal.status === "countered" ? C.market.trade.countered(formatMoney(cash, { compact: true })) : C.market.trade.agreed}
          </p>
        </div>
      </div>
      <div className="mt-4 space-y-1.5 rounded-lg border border-line bg-white/[0.03] p-3 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sub">{C.market.trade.leaves}</span>
          <span className="display min-w-0 truncate font-bold text-ink">{proposal.giveName}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sub">{C.market.trade.arrives}</span>
          <span className="display min-w-0 truncate font-bold text-ink">{proposal.takeName}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sub">{C.market.trade.cash}</span>
          <span className="display font-bold text-ink">{cash > 0 ? formatMoney(cash, { compact: true }) : C.market.trade.noCash}</span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="primary" size="lg" onClick={onAccept}>
          {C.market.accept}
        </Button>
        <Button variant="danger" size="lg" onClick={onDecline}>
          {C.market.decline}
        </Button>
      </div>
    </div>
  );
}

/** rc.32: the renewal surcharge a refused Blockbuster carries, in percent (balance.ts). */
export function refusalPct(): number {
  return Math.round((CAREER_SALARY.blockbusterRefusalRenewalMult - 1) * 100);
}

/** rc.32 (Miguel, 30/10): the Blockbuster explainer, numbers from balance.ts — the HQ card and the Market's deals share it. */
export function blockbusterWhatOf(C: CareerCopy, orgName: string): string {
  return C.market.blockbusterWhat(orgName, String(CAREER_TRANSFER.blockbusterFeeMult), refusalPct());
}

/**
 * rc.32 (ECONOMY-CONTRACT M4): the HQ's debt card. rc.34 (Miguel, 31/10): the
 * bank's emergency loan — what is owed, its deadline (the date and the weeks
 * left, the money notice's own date), what happens on it, and what the next
 * Monday below the floor would do (the flow's nextBreachParamsOf: a top-up,
 * or the end). The breach count shows only where a count still ends a
 * career (CAREER_LOAN.breachesToEnd, null by default).
 */
export function NowBacker({ save, C, owed }: { save: CareerSave; C: CareerCopy; owed: string }) {
  const loan = emergencyLoanViewOf(save);
  const breaches = loanBreachesOf(save.finances);
  const endAt = breachesToEndFor(save.difficulty);
  const nextBreach = nextBreachParamsOf(save);
  return (
    <div className="space-y-1">
      <p>{C.hub.backerOpen(owed)}</p>
      {loan?.deadline ? (
        <>
          <p className={cx("text-xs font-semibold", loan.covered ? "text-orange-bright" : "text-bad")}>
            {C.hub.loanDue(deadlineDateText(C.dates, loan.deadline, save.clock), loan.weeksLeft ?? 0)}
          </p>
          {/* rc9 HQ: the bank's rule is told on Finances (the row opens it), not again on HQ. */}
        </>
      ) : null}
      {endAt !== null && breaches >= 1 ? (
        <p className="text-xs text-faint">{C.finances.breachCount(breaches, endAt)}</p>
      ) : null}
      <p className={cx("text-xs", nextBreach.next === "insolvent" ? "font-semibold text-bad" : "text-sub")}>
        {C.hub.backerNextBreach(nextBreach)}
      </p>
    </div>
  );
}
