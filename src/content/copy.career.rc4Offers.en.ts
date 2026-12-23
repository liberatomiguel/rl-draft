/**
 * rc4 F4: the market front's strings (the fee offer that takes days, the
 * opening window's real moves, the market card, the overall at the buyer).
 * Spread into the career copy as `rc4Offers` (one line). PT twin:
 * copy.career.rc4Offers.pt.ts, keyed identically.
 */

type P = Record<string, string | number>;

const days = (n: number) => (n === 1 ? "1 day" : `${n} days`);

export const CAREER_RC4_OFFERS_EN = {
  /** The fee stage of the offer sheet (Market). */
  offer: {
    kicker: "Fee to his club",
    title: "Make an offer",
    ask: (fee: string) => `Asking ${fee}`,
    share: (pct: number) => `${pct}% of the asking fee`,
    /** What the manager can expect (the org's floor is hidden, its range is not). */
    outlook: {
      sure: "They will accept",
      likely: "Likely yes",
      even: "Could go either way",
      counter: "Expect a counter at best",
      refuse: "Too low: they will refuse",
    } as Record<string, string>,
    answerIn: (lo: number, hi: number) => (lo === hi ? `Answer in ${days(lo)}` : `Answer in ${lo} to ${hi} days`),
    answerTomorrow: "Last day of the window: the answer comes when the day turns, and an agreed deal still completes.",
    send: "Send offer",
    triesLeft: (n: number) => (n <= 0 ? "Your last offer for him this window" : n === 1 ? "1 more offer for him this window after this one" : `${n} more offers for him this window after this one`),
    noHold: "Nothing is held while you wait: the money is checked again when he signs.",
    viewOffer: "View offer",
    waiting: (org: string, date: string) => `Offer sent. ${org} answer by ${date}.`,
    agreed: (org: string, fee: string) => `${org} accepted ${fee}. Now agree his terms.`,
    countered: (org: string, fee: string, offered: string) => `${org} want ${fee}. You offered ${offered}.`,
    acceptCounter: (fee: string) => `Accept ${fee}`,
    walkAway: "Walk away",
    withdraw: "Withdraw offer",
    talkTerms: "Agree his terms",
    /** An answered deal holds the clock like a bid (R110). */
    answerDue: "The clock waits for your answer.",
    afterClose: "The window has closed: this deal can still complete.",
    agreedFee: "Agreed fee",
    theirPrice: "Their price",
    offered: "Your offer",
  },
  /** The Deals tab: the offers out. */
  deals: {
    title: "Your offers",
    empty: "No offers out. Pick a player under contract and make one.",
    status: { waiting: "Waiting", agreed: "Agreed", countered: "Countered" } as Record<string, string>,
    answerBy: (date: string) => `Answer by ${date}`,
    yourAnswer: "Your answer is due",
    of: (n: number, max: number) => `${n} of ${max}`,
  },
  /** The market card (item 3): the fee to his club leads, the wage second. */
  card: {
    fee: "Fee",
    wage: "Weekly wage",
    offerTag: { waiting: "Offer sent", agreed: "Fee agreed", countered: "Countered" } as Record<string, string>,
  },
  /** HQ's decision card and its "Also" line. */
  decision: {
    title: "Transfer offer",
    label: (player: string) => `Fee for ${player}`,
    /** rc4 integration: the answered offer as HQ's one decision card (gains and costs). */
    contextCountered: (offered: string) => `You offered ${offered}. Accept their price and agree his terms next, or walk away.`,
    contextAgreed: "The fee is settled. His wage, length and bonus are agreed in the Market.",
    feeOnSigning: "Fee, paid when he signs",
    feeSettled: "The fee is settled: his terms come next",
    overOffer: (amount: string) => `${amount} above your offer`,
    joinsOnTerms: (player: string) => `${player} joins once his terms are agreed`,
    wageToAgree: "His wage is still to agree",
    nothingPaid: "Nothing is paid",
    lapsed: "the deal lapses and nothing is paid",
  },
  /** The sale confirm: the overall the buyer fields him at (R404). */
  sale: {
    atBuyer: (org: string) => `His overall at ${org}`,
  },
  /** Flow refusals (MarketScreen reads them after career.market.errors). */
  errors: {
    feeOfferFirst: "Make his club an offer first: the fee comes before his terms.",
    feeOfferOpen: "You already have an offer out for him.",
    feeOfferMax: "Your offers are at the limit: wait for an answer or withdraw one.",
    feeOfferTries: "No more offers for him this window.",
    feeOfferDisabled: "Offers are switched off.",
    feeOfferFreeAgent: "He is a free agent: there is no fee to agree.",
    feeOfferLapsed: "That deal has lapsed.",
    feeOfferTerms: "The fee is agreed: complete the deal with his terms in the Market.",
  } as Record<string, string>,
  /** News and inbox templates (resolved after the news and mail groups). */
  mail: {
    tpl: {
      openingMove: (p: P) => `Off-season: ${p.player} joins ${p.to} from ${p.from}`,
      openingMoves: (p: P) => `Off-season: ${p.n} players changed teams for the new season`,
      feeOfferAgreed: (p: P) => `${p.org} accept ${p.fee} for ${p.player}`,
      feeOfferCountered: (p: P) => `${p.org} want ${p.fee} for ${p.player}`,
      feeOfferRefused: (p: P) => `${p.org} refuse your offer for ${p.player}`,
      feeOfferLapsed: (p: P) => `Your deal for ${p.player} has lapsed`,
      feeOfferGone: (p: P) => `Your offer for ${p.player} is off`,
    } as Record<string, (p: P) => string>,
    body: {
      openingMove: (p: P) => `${p.player} leaves ${p.from} for ${p.to}. He is "Just signed": no club can buy him until the winter window.`,
      openingMoves: (p: P) =>
        `${p.n} players moved between teams in the off-season. They all carry "Just signed": no offer for them, from you or any club, until the winter window. The Market shows who.`,
      feeOfferAgreed: (p: P) =>
        `${p.org} accepted your offer of ${p.fee} for ${p.player}. Now agree his terms in the Market (wage, length and bonus), or walk away: the clock waits for your answer. The money is checked when he signs.`,
      feeOfferCountered: (p: P) =>
        `${p.org} will not sell ${p.player} for ${p.offered}. They will for ${p.fee}. Accept their price and go on to his terms, or walk away: the clock waits for your answer.`,
      feeOfferRefused: (p: P) =>
        `${p.org} turned down your offer of ${p.fee} for ${p.player}: it was too far from the ${p.ask} they ask.` +
        (Number(p.n) > 0 ? ` You can offer again while the window is open (${p.n} ${Number(p.n) === 1 ? "try" : "tries"} left).` : " The window allows no other offer for him."),
      feeOfferLapsed: (p: P) => `The deal for ${p.player} with ${p.org} reached its last day without his signature. Nothing was paid.`,
      feeOfferGone: (p: P) => `${p.player} is no longer at ${p.org}, so your offer is off. Nothing was paid.`,
    } as Record<string, (p: P) => string>,
  },
};
