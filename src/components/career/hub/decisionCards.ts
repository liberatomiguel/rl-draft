/**
 * rc4 F3 (R383–R386, DESIGN-DECISIONS #339): ONE decision card. Miguel
 * (07/12): "todas as decisões devem ser unificadas, devem aparecer como decisão
 * no card principal do HQ, mostrar as vantagens e desvantagens".
 *
 * Every choice the manager owes reads the same way: who or what it is about,
 * one line of context, two to four options side by side, each with its gains
 * (good colour) and costs (bad colour) in plain words (mood, money, training
 * load, reputation, the squad), and what happens if it lapses and when. One
 * adapter per source turns the save into that model; `DecisionCard` draws it
 * and `DecisionBlock` answers it through the store's existing actions.
 *
 * Sources with an adapter: the weekly insert, a locker-room talk, a media day,
 * an invite (with the 1v1 / 2v2 talk it absorbs, R386), an incoming bid, an
 * agreed or countered trade, and (rc4 integration) the user's own fee offer
 * once the selling org answered it (F4, R399–R402). The other kinds keep their own body in the same
 * block (the matchday and Sunday are F1's event cards, the sponsor offers a
 * pop-up of cards, the board's plan its table, the coach's training proposal
 * its package card, the post its sheet), each still announced by mail and
 * paged with "+N more".
 *
 * Pure: no React, no store writes. Numbers come from the balance files, words
 * from the career copy (`C.rc4Decisions`).
 */

import { CAREER_LOCKER, CAREER_MEDIA, CAREER_SALARY, FEATURES } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { insertById, type InsertEffects } from "@/data/career/inserts";
import { insertMoneyFor, weeklyOf } from "@/engine/career/economy";
import { shownMoodOf, stayDeadlineFrom, wordMultiplierOf, type LockerTalk, type MoodId, type TalkAnswer } from "@/engine/career/lockerRoom";
import type { CareerSave, ClubEventRef, EventTier, FeeOffer, TradeProposal, TransferOffer } from "@/engine/career/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { sideTalkOfInvite, talkLastDayOf, type DecisionKind, type PendingDecision } from "@/store/careerDecisions";
import { feeOffersOf, tradeCashOf, tradeProposalsOf } from "@/store/careerFlow";
import { dateOfDay, nameOfRef } from "@/components/career/careerUi";
import { eventNameOf } from "@/components/career/clubEraUi";
import { formatDateShort, formatDaysAway } from "@/components/career/dateText";
import { prizePoolOf } from "@/components/career/hub/hubShared";
import { decisionCategoryOf, type MailCategory } from "@/components/career/news/mailCategory";

// ---------------------------------------------------------------------------
// The model
// ---------------------------------------------------------------------------

/** One gain or cost: what it is, and its figure when it has one (+4, +$1.5k, −0.3 wk). */
export interface DecisionLine {
  text: string;
  value?: string;
}

/** What an option's button does, through the store's existing actions. */
export type DecisionAct =
  | { type: "insert"; key: "a" | "b" }
  | { type: "talk"; talkId: string; answer: TalkAnswer }
  | { type: "media"; offerId: string; accept: boolean }
  | { type: "invite"; accept: boolean; talk?: { talkId: string; answer: TalkAnswer } }
  | { type: "bid"; offerId: string; accept: boolean }
  | { type: "trade"; proposalId: string; accept: boolean }
  /** rc4 integration: the user's fee offer an org answered (take the counter, go to his terms, or walk away). */
  | { type: "feeOffer"; offerId: string; action: "acceptCounter" | "terms" | "walk" };

export interface DecisionOption {
  key: string;
  label: string;
  pros: DecisionLine[];
  cons: DecisionLine[];
  /** The answer it takes if the manager gives none (the lapse). */
  lapse?: boolean;
  act: DecisionAct;
}

export type DecisionSubject =
  | { type: "player"; playerId: string; name: string; overall: number; mood: MoodId | null; orgRef?: string }
  | { type: "org"; orgRef: string; name: string }
  | { type: "event"; name: string; brand: string; tier?: EventTier; club?: ClubEventRef }
  | { type: "club" };

export interface DecisionCardModel {
  id: string;
  kind: DecisionKind;
  category: MailCategory;
  subject: DecisionSubject;
  title: string;
  context: string;
  /** Two to four. */
  options: DecisionOption[];
  /** What happens if it lapses and when; null when the clock waits for the answer. */
  lapse: string | null;
  /** The clock does not move until it is answered. */
  holds: boolean;
  /** A state the decision is in (a Blockbuster, an emergency sale, an answer to the user's own listing). */
  tags: { label: string; tone: "gold" | "bad" | "blue" }[];
  /** The one number that matters (a bid's fee, a media day's pay, an invite's prize pool), drawn large. */
  figure?: { value: string; label: string };
  /** A quiet way to the screen with the rest (an invite's field). */
  links?: { label: string; href: string }[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type R = CareerCopy["rc4Decisions"];

const signed = (n: number): string => `${n > 0 ? "+" : "−"}${Math.abs(n)}`;
const moneyLine = (text: string, amount: number): DecisionLine => ({ text, value: formatMoneyDelta(amount, { compact: true }).replace("-", "−") });

function dateText(C: CareerCopy, save: CareerSave, seasonIndex: number, day: number): string {
  return formatDateShort(C.dates, dateOfDay(seasonIndex, day, save));
}

/** "the 1v1 cup" / "the 2v2 cup" / "the cup" in the copy's words. */
function cupName(X: R, size: unknown): string {
  return X.cupOf(Number(size));
}

// ---------------------------------------------------------------------------
// The weekly insert (R33)
// ---------------------------------------------------------------------------

function insertLines(X: R, fx: InsertEffects, seasonIndex: number): { pros: DecisionLine[]; cons: DecisionLine[] } {
  const pros: DecisionLine[] = [];
  const cons: DecisionLine[] = [];
  const money = fx.money ? insertMoneyFor(fx.money, seasonIndex) : 0;
  if (money) (money > 0 ? pros : cons).push(moneyLine(X.fx.cash, money));
  if (fx.rep) (fx.rep > 0 ? pros : cons).push({ text: X.fx.reputation, value: signed(fx.rep) });
  if (fx.chemistry) (fx.chemistry > 0 ? pros : cons).push({ text: fx.chemistry > 0 ? X.fx.chemistryUp : X.fx.chemistryDown });
  if (fx.trainingWeeks) (fx.trainingWeeks > 0 ? pros : cons).push({ text: X.fx.practice, value: X.fx.weeks(fx.trainingWeeks) });
  return { pros, cons };
}

/** An option with no effect of its own: it keeps what the other costs and misses what the other gains. */
function insertMirror(X: R, other: InsertEffects, seasonIndex: number): { pros: DecisionLine[]; cons: DecisionLine[] } {
  const pros: DecisionLine[] = [];
  const cons: DecisionLine[] = [];
  const money = other.money ? insertMoneyFor(other.money, seasonIndex) : 0;
  if (money > 0) cons.push({ text: X.fx.noFee(formatMoney(money, { compact: true })) });
  if (money < 0) pros.push({ text: X.fx.noCost(formatMoney(-money, { compact: true })) });
  if (fx(other.rep) > 0) cons.push({ text: X.fx.noReputation });
  if (fx(other.chemistry) > 0) cons.push({ text: X.fx.noChemistry });
  if (fx(other.trainingWeeks) < 0) pros.push({ text: X.fx.keepsPractice });
  if (fx(other.trainingWeeks) > 0) cons.push({ text: X.fx.noExtraPractice });
  return { pros, cons };
}
const fx = (n: number | undefined): number => n ?? 0;

function insertCard(save: CareerSave, d: PendingDecision, C: CareerCopy): DecisionCardModel | null {
  const pending = save.pendingInsert;
  const def = pending ? insertById.get(pending.id) : undefined;
  const item = def ? C.inserts.items[def.id] : undefined;
  if (!def || !item) return null;
  const X = C.rc4Decisions;
  const seasonIndex = save.clock.seasonIndex;
  const empty = (e: InsertEffects) => !e.money && !e.rep && !e.chemistry && !e.trainingWeeks;
  const options: DecisionOption[] = def.options.map((o, i) => {
    const other = def.options[1 - i].effects;
    const lines = empty(o.effects) ? insertMirror(X, other, seasonIndex) : insertLines(X, o.effects, seasonIndex);
    return { key: o.key, label: o.key === "a" ? item.a : item.b, ...lines, act: { type: "insert", key: o.key } };
  });
  return {
    id: d.id,
    kind: "insert",
    category: decisionCategoryOf("insert", def.id),
    subject: { type: "event", name: def.id, brand: def.id },
    title: item.title,
    context: item.body,
    options,
    lapse: null,
    holds: d.holds,
    tags: [],
  };
}

// ---------------------------------------------------------------------------
// A locker-room talk (R216, L3)
// ---------------------------------------------------------------------------

function talkLines(save: CareerSave, C: CareerCopy, talk: LockerTalk, answer: TalkAnswer): { pros: DecisionLine[]; cons: DecisionLine[] } {
  const X = C.rc4Decisions;
  const L = CAREER_LOCKER;
  const player = save.squad.find((p) => p.id === talk.playerId)?.name ?? "?";
  const mood = (n: number): DecisionLine => ({ text: X.fx.mood(player), value: signed(n) });
  const calm = Math.round(L.promise.calm * wordMultiplierOf(save.lockerRoom?.word ?? { kept: 0, broken: 0 }));
  const cup = cupName(X, talk.params?.size);
  switch (answer) {
    case "promiseMinutes":
      return {
        pros: calm > 0 ? [mood(calm)] : [{ text: X.fx.noCalm }],
        cons: [{ text: X.fx.promiseMinutes(L.promise.minutesNeed, L.promise.minutesOf) }, { text: X.fx.promiseBroken(L.promise.broken, L.promise.brokenSquad) }],
      };
    case "promiseStay": {
      const close = stayDeadlineFrom(save.clock, save.clubEraFrom);
      return {
        pros: calm > 0 ? [mood(calm)] : [{ text: X.fx.noCalm }],
        cons: [{ text: X.fx.promiseStay(dateText(C, save, close.seasonIndex, close.day)) }, { text: X.fx.promiseBroken(L.promise.broken, L.promise.brokenSquad) }],
      };
    }
    case "earnIt":
    case "focus":
      return { pros: [{ text: X.fx.noPromise }], cons: [{ text: X.fx.nothingForHim }] };
    case "blunt":
      return { pros: [{ text: X.fx.noPromise }], cons: [mood(-L.bluntDrop)] };
    case "sell":
      return { pros: [mood(L.agreedSaleLift), { text: X.fx.noListingHit }], cons: [{ text: X.fx.listed }] };
    case "refuse":
      return { pros: [{ text: X.fx.heStays(player) }, { text: X.fx.noRequest(L.requestCooldownWeeks) }], cons: [mood(-L.refuseDrop)] };
    case "lighten":
      return { pros: [mood(L.answers.heard), { text: X.fx.lighter }], cons: [{ text: X.fx.slower }] };
    case "keepLoad":
      return { pros: [{ text: X.fx.fullLoad }], cons: [mood(-L.answers.passedOver), { text: X.fx.tiring }] };
    case "pushHim":
      return { pros: [mood(L.answers.heard), { text: X.fx.heavier }], cons: [{ text: X.fx.wear }] };
    case "holdBack":
      return { pros: [{ text: X.fx.balanced }], cons: [mood(-L.answers.heldBack)] };
    case "enterHim":
      return { pros: [mood(L.answers.heard), { text: X.fx.playsCup(cup) }], cons: [{ text: X.fx.ownRating }] };
    case "passCup":
      return { pros: [{ text: X.fx.noExtraMatch }], cons: [mood(-L.answers.passedOver)] };
    case "startHim": {
      const out = save.squad.find((p) => p.id === String(talk.params?.outId ?? ""))?.name ?? "?";
      const next = save.pendingEventDef?.id === String(talk.params?.eventId ?? "") ? save.pendingEventDef : null;
      return {
        pros: [mood(L.answers.started), { text: X.fx.startsIn(next ? eventNameOf(C, next) : X.fx.nextEvent) }],
        cons: [{ text: X.fx.mood(out), value: signed(-L.answers.madeWay) }, { text: X.fx.newTrio }],
      };
    }
    case "notYet":
      return { pros: [{ text: X.fx.lineupStays }], cons: [mood(-L.answers.passedOver)] };
  }
}

/** The talk's one line: why he asks. */
function talkContext(save: CareerSave, C: CareerCopy, talk: LockerTalk): string {
  const X = C.rc4Decisions;
  const p = talk.params ?? {};
  switch (talk.topic) {
    case "bench":
      return X.talk.bench(CAREER_LOCKER.benchRunTalk);
    case "bid":
      return X.talk.bid;
    case "request":
      return X.talk.request;
    case "load":
      return X.talk.load;
    case "more":
      return X.talk.more;
    case "side": {
      const def = save.unofficialOffer?.id === p.eventId ? save.unofficialOffer : save.pendingEventDef?.id === p.eventId ? save.pendingEventDef : null;
      return X.talk.side(cupName(X, p.size), def ? dateText(C, save, def.seasonIndex, def.day) : "");
    }
    case "start": {
      const out = save.squad.find((x) => x.id === String(p.outId ?? ""))?.name ?? "?";
      return X.talk.start(out);
    }
  }
}

function talkCard(save: CareerSave, d: PendingDecision, C: CareerCopy): DecisionCardModel | null {
  const talk = save.lockerRoom?.talks.find((t) => t.id === d.id && t.answer === undefined);
  const player = talk ? save.squad.find((p) => p.id === talk.playerId) : undefined;
  if (!talk || !player) return null;
  const X = C.rc4Decisions;
  const label = (a: TalkAnswer) => C.locker.answers[a]?.({ need: CAREER_LOCKER.promise.minutesNeed, of: CAREER_LOCKER.promise.minutesOf, ...(talk.params ?? {}) }) ?? a;
  const last = talkLastDayOf(talk);
  return {
    id: d.id,
    kind: "talk",
    category: "player",
    subject: { type: "player", playerId: player.id, name: player.name, overall: player.overall, mood: shownMoodOf(save.lockerRoom, player.id) },
    title: C.locker.mail.tpl[`lockerTalk_${talk.topic}`]?.({ player: player.name, ...(talk.params ?? {}) }) ?? player.name,
    context: talkContext(save, C, talk),
    options: talk.answers.map((a) => ({ key: a, label: label(a), ...talkLines(save, C, talk, a), lapse: a === talk.neutral, act: { type: "talk", talkId: talk.id, answer: a } })),
    lapse: X.ui.lapse(dateText(C, save, last.seasonIndex, last.day), X.ui.staffAnswer(label(talk.neutral))),
    holds: false,
    tags: [],
  };
}

// ---------------------------------------------------------------------------
// A media day (v2.3 MEDIA, M1–M5)
// ---------------------------------------------------------------------------

function mediaCard(save: CareerSave, d: PendingDecision, C: CareerCopy): DecisionCardModel | null {
  const offer = save.mediaDays?.offers.find((o) => o.id === d.id && o.status === "open");
  const player = offer ? save.squad.find((p) => p.id === offer.playerId) : undefined;
  if (!offer || !player) return null;
  const X = C.rc4Decisions;
  const brand = C.media.brands[offer.brand % C.media.brands.length];
  const days = offer.to - offer.from + 1;
  const range = X.fx.range(dateText(C, save, offer.seasonIndex, offer.from), dateText(C, save, offer.seasonIndex, offer.to));
  const cons: DecisionLine[] = [{ text: X.fx.away(days), value: range }];
  if (offer.events.length > 0) cons.push({ text: X.fx.misses(offer.events.map((e) => e.name).join(" · ")) });
  if (offer.tired && FEATURES.lockerRoom) cons.push({ text: X.fx.mood(player.name), value: signed(-CAREER_MEDIA.fatigue.morale) });
  return {
    id: d.id,
    kind: "media",
    category: "media",
    subject: { type: "player", playerId: player.id, name: player.name, overall: player.overall, mood: FEATURES.lockerRoom ? shownMoodOf(save.lockerRoom, player.id) : null },
    title: X.media.title(brand, player.name),
    context: X.media.context(brand, formatMoney(offer.cash, { compact: true }), days),
    options: [
      { key: "accept", label: X.media.accept(player.name), pros: [moneyLine(X.fx.cash, offer.cash)], cons, act: { type: "media", offerId: offer.id, accept: true } },
      {
        key: "decline",
        label: X.media.decline,
        pros: [{ text: X.fx.staysWithSquad(player.name) }],
        cons: [{ text: X.fx.noFee(formatMoney(offer.cash, { compact: true })) }],
        lapse: true,
        act: { type: "media", offerId: offer.id, accept: false },
      },
    ],
    lapse: X.ui.lapse(dateText(C, save, offer.seasonIndex, offer.deadline), X.media.lapsed),
    holds: false,
    tags: [],
    figure: { value: formatMoney(offer.cash, { compact: true }), label: X.fx.cash },
  };
}

// ---------------------------------------------------------------------------
// An invite (rc.34), with the 1v1 / 2v2 talk it absorbs (R386)
// ---------------------------------------------------------------------------

function inviteCard(save: CareerSave, d: PendingDecision, C: CareerCopy): DecisionCardModel | null {
  const def = save.unofficialOffer;
  if (!def) return null;
  const X = C.rc4Decisions;
  const when = dateText(C, save, def.seasonIndex, def.day);
  const pool = prizePoolOf(def, save.difficulty);
  const prize: DecisionLine = { text: X.fx.prizePool, value: formatMoney(pool, { compact: true }) };
  const side = sideTalkOfInvite(save);
  const asker = side ? save.squad.find((p) => p.id === side.playerId) : undefined;
  const pass = { text: X.fx.freeWeekend };
  const noPrize = { text: X.fx.noPrize };
  let options: DecisionOption[];
  if (side && asker) {
    const mood = (n: number): DecisionLine => ({ text: X.fx.mood(asker.name), value: signed(n) });
    const L = CAREER_LOCKER.answers;
    options = [
      { key: "with", label: X.invite.acceptWith(asker.name), pros: [mood(L.heard), prize], cons: [{ text: X.fx.ownRating }], act: { type: "invite", accept: true, talk: { talkId: side.id, answer: "enterHim" } } },
      { key: "without", label: X.invite.acceptWithout, pros: [prize], cons: [mood(-L.passedOver)], act: { type: "invite", accept: true, talk: { talkId: side.id, answer: "passCup" } } },
      { key: "pass", label: X.invite.pass, pros: [pass], cons: [noPrize, mood(-L.passedOver)], lapse: true, act: { type: "invite", accept: false, talk: { talkId: side.id, answer: "passCup" } } },
    ];
  } else {
    options = [
      { key: "accept", label: X.invite.accept, pros: [prize], cons: [{ text: X.fx.playsOn(when) }], act: { type: "invite", accept: true } },
      { key: "pass", label: X.invite.pass, pros: [pass], cons: [noPrize], lapse: true, act: { type: "invite", accept: false } },
    ];
  }
  return {
    id: d.id,
    kind: "invite",
    category: "event",
    subject: { type: "event", name: def.name, brand: def.name, tier: def.tier, club: def.club },
    title: C.hub.inviteTitle(eventNameOf(C, def)),
    context: side && asker ? X.invite.contextAsked(when, formatDaysAway(C.dates, def.day - save.clock.day), asker.name, cupName(X, side.params?.size)) : X.invite.context(when, formatDaysAway(C.dates, def.day - save.clock.day)),
    options,
    lapse: X.ui.lapse(when, X.invite.lapsed),
    holds: d.holds,
    tags: [],
    figure: { value: formatMoney(pool, { compact: true }), label: X.fx.prizePool },
    links: [{ label: C.calendar.field, href: "/career/event" }],
  };
}

// ---------------------------------------------------------------------------
// An incoming bid, an agreed or countered trade (R135)
// ---------------------------------------------------------------------------

function bidCard(save: CareerSave, d: PendingDecision, C: CareerCopy, offer: TransferOffer): DecisionCardModel {
  const X = C.rc4Decisions;
  const org = offer.otherRef ? nameOfRef(save, offer.otherRef) : "?";
  const player = save.squad.find((p) => p.id === offer.playerId);
  const left = save.squad.length - 1;
  const accept: DecisionLine[] = [moneyLine(X.fx.fee, offer.fee)];
  if (player) accept.push({ text: X.fx.wageBill, value: `−${formatMoney(weeklyOf(player.salaryPerSplit), { compact: true })}${X.fx.perWeek}` });
  const acceptCons: DecisionLine[] = [{ text: X.fx.leaves(offer.playerName) }, { text: X.fx.squadDown(left) }];
  if (left < 3) acceptCons.push({ text: X.fx.shortSquad });
  const declineCons: DecisionLine[] = [];
  if (offer.blockbuster) declineCons.push({ text: X.fx.renewalAsks(Math.round((CAREER_SALARY.blockbusterRefusalRenewalMult - 1) * 100)) });
  if (FEATURES.lockerRoom && !save.lockerRoom?.promises.some((p) => p.playerId === offer.playerId && p.kind === "stay")) declineCons.push({ text: X.fx.mayTalk(offer.playerName) });
  if (declineCons.length === 0) declineCons.push({ text: X.fx.noFee(formatMoney(offer.fee, { compact: true })) });
  const tags: DecisionCardModel["tags"] = [];
  if (offer.blockbuster) tags.push({ label: C.market.blockbuster, tone: "gold" });
  if (offer.emergency) tags.push({ label: C.market.emergencyBadge, tone: "bad" });
  if (offer.listed) tags.push({ label: C.market.transferList.offerTag, tone: "blue" });
  return {
    id: d.id,
    kind: "bid",
    category: "transfer",
    subject: player
      ? { type: "player", playerId: player.id, name: player.name, overall: player.overall, mood: FEATURES.lockerRoom ? shownMoodOf(save.lockerRoom, player.id) : null, orgRef: offer.otherRef ?? undefined }
      : { type: "org", orgRef: offer.otherRef ?? "", name: org },
    title: X.bid.title(org, offer.playerName),
    context: offer.ask !== undefined && offer.fee < offer.ask ? X.bid.contextCounter(formatMoney(offer.fee, { compact: true }), formatMoney(offer.ask, { compact: true })) : X.bid.context(org, formatMoney(offer.fee, { compact: true })),
    options: [
      { key: "accept", label: X.bid.accept, pros: accept, cons: acceptCons, act: { type: "bid", offerId: offer.id, accept: true } },
      { key: "decline", label: X.bid.decline, pros: [{ text: X.fx.heStays(offer.playerName) }], cons: declineCons, act: { type: "bid", offerId: offer.id, accept: false } },
    ],
    lapse: null,
    holds: d.holds,
    tags,
    figure: { value: formatMoney(offer.fee, { compact: true }), label: C.market.fee },
  };
}

function tradeCard(save: CareerSave, d: PendingDecision, C: CareerCopy, p: TradeProposal): DecisionCardModel {
  const X = C.rc4Decisions;
  const org = nameOfRef(save, p.orgRef);
  const cash = tradeCashOf(p);
  const cons: DecisionLine[] = [{ text: X.fx.leaves(p.giveName) }];
  if (cash > 0) cons.push(moneyLine(X.fx.cash, -cash));
  return {
    id: d.id,
    kind: "bid",
    category: "transfer",
    subject: { type: "org", orgRef: p.orgRef, name: org },
    title: p.status === "countered" ? C.mail.tpl.tradeCountered({ org, take: p.takeName }) : C.mail.tpl.tradeAgreed({ org, take: p.takeName }),
    context: X.trade.context(p.giveName, p.takeName, cash > 0 ? formatMoney(cash, { compact: true }) : null),
    options: [
      { key: "accept", label: X.trade.accept, pros: [{ text: X.fx.joins(p.takeName) }], cons, act: { type: "trade", proposalId: p.id, accept: true } },
      { key: "decline", label: X.trade.decline, pros: [{ text: X.fx.heStays(p.giveName) }], cons: [{ text: X.fx.noDeal(p.takeName) }], act: { type: "trade", proposalId: p.id, accept: false } },
    ],
    lapse: null,
    holds: d.holds,
    tags: p.status === "countered" ? [{ label: X.trade.counteredTag, tone: "blue" }] : [],
    ...(cash > 0 ? { figure: { value: formatMoney(cash, { compact: true }), label: C.market.trade.cash } } : {}),
  };
}

// ---------------------------------------------------------------------------
// The user's own fee offer, once the selling org answered (rc4 F4, R399–R402)
// ---------------------------------------------------------------------------

/**
 * rc4 integration: F4's answered offer is one more source of the one card. A
 * counter is taken (the fee settles at their price) or walked away from; an
 * agreed fee goes on to his terms in the Market, where the negotiator lives.
 * Nothing is paid until he signs (the money is checked then), so the fee is a
 * cost "when he signs". The clock waits for it outside an event; during one it
 * does not, and the deal lapses after its last day.
 */
function feeOfferCard(save: CareerSave, d: PendingDecision, C: CareerCopy, o: FeeOffer): DecisionCardModel {
  const X = C.rc4Decisions;
  const F = C.rc4Offers;
  const org = nameOfRef(save, o.orgRef);
  const fee = formatMoney(o.fee, { compact: true });
  const countered = o.status === "countered";
  const cost = moneyLine(F.decision.feeOnSigning, -o.fee);
  const over = countered && o.offered !== undefined && o.fee > o.offered ? [{ text: F.decision.overOffer(formatMoney(o.fee - o.offered, { compact: true })) }] : [];
  const go: DecisionOption = countered
    ? { key: "acceptCounter", label: F.offer.acceptCounter(fee), pros: [{ text: F.decision.feeSettled }], cons: [cost, ...over], act: { type: "feeOffer", offerId: o.id, action: "acceptCounter" } }
    : { key: "terms", label: F.offer.talkTerms, pros: [{ text: F.decision.joinsOnTerms(o.playerName) }], cons: [cost, { text: F.decision.wageToAgree }], act: { type: "feeOffer", offerId: o.id, action: "terms" } };
  // During an event the clock runs and the deal can lapse: that ends it as walking away does.
  const walk: DecisionOption = { key: "walk", label: F.offer.walkAway, pros: [{ text: F.decision.nothingPaid }], cons: [{ text: X.fx.noDeal(o.playerName) }], ...(d.holds ? {} : { lapse: true }), act: { type: "feeOffer", offerId: o.id, action: "walk" } };
  const params = { org, player: o.playerName, fee };
  return {
    id: d.id,
    kind: "bid",
    category: "transfer",
    subject: { type: "org", orgRef: o.orgRef, name: org },
    title: countered ? F.mail.tpl.feeOfferCountered(params) : F.mail.tpl.feeOfferAgreed(params),
    context: countered ? F.decision.contextCountered(formatMoney(o.offered ?? o.fee, { compact: true })) : F.decision.contextAgreed,
    options: [go, walk],
    lapse: d.holds ? null : X.ui.lapse(dateText(C, save, o.seasonIndex, o.resolveDay), F.decision.lapsed),
    holds: d.holds,
    tags: countered ? [{ label: F.card.offerTag.countered, tone: "blue" }] : [],
    figure: { value: fee, label: countered ? F.offer.theirPrice : F.offer.agreedFee },
  };
}

// ---------------------------------------------------------------------------
// The one entry point
// ---------------------------------------------------------------------------

/** The decision as the one card, or null for a kind that keeps its own body (or a decision already gone). */
export function decisionCardOf(save: CareerSave, d: PendingDecision, C: CareerCopy): DecisionCardModel | null {
  switch (d.kind) {
    case "insert":
      return insertCard(save, d, C);
    case "talk":
      return talkCard(save, d, C);
    case "media":
      return mediaCard(save, d, C);
    case "invite":
      return inviteCard(save, d, C);
    case "bid": {
      // rc4 integration: the user's fee offer an org answered rides the bid's kind (careerDecisions feeOfferDecisionsOf).
      const fee = feeOffersOf(save).find((o) => o.id === d.id && o.status !== "waiting");
      if (fee) return feeOfferCard(save, d, C, fee);
      const offer = save.pendingOffers.find((o) => o.id === d.id);
      if (offer) return bidCard(save, d, C, offer);
      const trade = tradeProposalsOf(save).find((p) => p.id === d.id);
      return trade ? tradeCard(save, d, C, trade) : null;
    }
    default:
      return null;
  }
}

/** The decision's category, for the block's header (a kind without a card has one too). */
export function decisionCategoryFor(save: CareerSave, d: PendingDecision): MailCategory {
  return decisionCategoryOf(d.kind, d.kind === "insert" ? save.pendingInsert?.id : undefined);
}

/** The short name of a decision for the pager and the "also due" line (a talk and a media day by their player). */
export function decisionShortLabelOf(save: CareerSave, d: PendingDecision, C: CareerCopy): string | null {
  const X = C.rc4Decisions;
  if (d.kind === "talk") {
    const talk = save.lockerRoom?.talks.find((t) => t.id === d.id);
    return X.kind.talk(save.squad.find((p) => p.id === talk?.playerId)?.name ?? "?");
  }
  if (d.kind === "media") {
    const offer = save.mediaDays?.offers.find((o) => o.id === d.id);
    return X.kind.media(save.squad.find((p) => p.id === offer?.playerId)?.name ?? "?");
  }
  return null;
}
