/**
 * rc4 F3: the one decision card and the inbox's categories. Spread into the
 * career copy as `rc4Decisions` (one line). PT twin: copy.career.decisions.pt.ts,
 * keyed identically.
 *
 * A squad player may be a real pro, so no sentence is put in his mouth: the
 * staff report what the save proves (R201).
 */

type P = Record<string, string | number>;

const plural = (n: number, one: string, many: string): string => (n === 1 ? one : many);

export const CAREER_DECISIONS_EN = {
  /** "the 1v1 cup" / "the 2v2 cup" when the size is known, else "the cup". */
  cupOf: (size: number) => (size === 1 || size === 2 ? `the ${size}v${size} cup` : "the cup"),
  /** One label per inbox category (the kicker beside its icon, the inbox's filters). */
  category: {
    player: "Locker room",
    event: "Events",
    league: "League",
    transfer: "Transfers",
    contract: "Contracts",
    sponsor: "Sponsors",
    media: "Media and fans",
    finance: "Finances",
    board: "Board",
    staff: "Staff",
    unlock: "Unlocked",
    club: "Club",
  } as Record<string, string>,
  /** The pager's short name for the new kinds. */
  kind: {
    talk: (player: string) => `${player} wants a word`,
    media: (player: string) => `Media day: ${player}`,
  },
  /** The card. */
  ui: {
    gains: "Gains",
    costs: "Costs",
    nothing: "Nothing changes",
    more: (n: number) => `+${n} more`,
    first: "Back to the first",
    clockWaits: "The clock waits for your answer.",
    lapse: (date: string, what: string) => `No answer by ${date}: ${what}`,
    lapseTag: "If you do not answer",
    staffAnswer: (answer: string) => `the staff answer "${answer}"`,
    decided: "Done",
  },
  /** The gains and costs, in plain words. A figure (+4, +$1.5k) sits beside its line in the side's colour. */
  fx: {
    mood: (player: string) => `${player}'s mood`,
    cash: "Cash",
    reputation: "Reputation",
    chemistryUp: "Chemistry up",
    chemistryDown: "Chemistry down",
    practice: "Practice for the squad",
    weeks: (w: number) => `${w > 0 ? "+" : "−"}${Math.abs(w)} wk`,
    noFee: (amount: string) => `No fee (${amount})`,
    noCost: (amount: string) => `Saves ${amount}`,
    noReputation: "No reputation gain",
    noChemistry: "No chemistry gain",
    keepsPractice: "No practice lost",
    noExtraPractice: "No extra practice",
    // A talk's answers.
    noCalm: "Your word is damaged: the promise calms nothing",
    promiseMinutes: (need: number, of: number) => `A promise: ${need} starts in his next ${of} events`,
    promiseBroken: (his: number, squad: number) => `Broken, his mood −${his} and the squad's −${squad}`,
    promiseStay: (date: string) => `A promise: not sold or listed before ${date}`,
    noPromise: "No promise to keep",
    nothingForHim: "Nothing changes for him",
    noListingHit: "Listing him costs no mood",
    listed: "On the transfer list at his value",
    heStays: (player: string) => `${player} stays`,
    noRequest: (weeks: number) => `No new request for ${weeks} weeks`,
    lighter: "Light load until the block ends: he wears less",
    slower: "He grows a little slower",
    fullLoad: "His load stays: growth as planned",
    tiring: "He keeps tiring",
    heavier: "Heavy load until the block ends: he grows faster",
    wear: "More wear: a higher risk of missing an event",
    balanced: "His load stays balanced",
    playsCup: (cup: string) => `He plays ${cup}`,
    ownRating: "The result rests on his own rating",
    noExtraMatch: "No extra matchday",
    startsIn: (event: string) => `He starts ${event}`,
    nextEvent: "the next event",
    newTrio: "A new trio: less chemistry for that event",
    lineupStays: "The lineup stays",
    // A media day.
    range: (from: string, to: string) => `${from} to ${to}`,
    away: (days: number) => `Away ${days} ${plural(days, "day", "days")}`,
    misses: (events: string) => `Misses ${events}`,
    staysWithSquad: (player: string) => `${player} stays with the squad`,
    // An invite.
    prizePool: "Prize pool",
    freeWeekend: "A free weekend for the squad",
    noPrize: "No prize money",
    playsOn: (date: string) => `The squad plays on ${date}`,
    // A bid, a trade.
    fee: "Transfer fee",
    wageBill: "Wage bill",
    perWeek: "/wk",
    leaves: (player: string) => `${player} leaves now`,
    squadDown: (n: number) => `Squad down to ${n}`,
    shortSquad: "Under three: sign a player before the next event",
    renewalAsks: (pct: number) => `His next renewal asks ${pct}% more`,
    mayTalk: (player: string) => `${player} may ask where he stands`,
    joins: (player: string) => `${player} joins`,
    noDeal: (player: string) => `No ${player}`,
  },
  /** A talk's one line: why he asks (the staff's report). */
  talk: {
    bench: (n: number) => `He has been on the bench for ${n} events in a row and expects to start.`,
    bid: "You turned down a bid for him, and he wants to know where he stands.",
    request: "Unhappy for weeks, he asks to leave.",
    load: "His training load has been heavy for weeks and he feels it.",
    more: "He feels sharp and asks for a heavier load.",
    side: (cup: string, date: string) => (date ? `He asks to play ${cup} on ${date}.` : `He asks to play ${cup}.`),
    start: (out: string) => `He has sat out and asks to start the next event in ${out}'s seat.`,
  },
  media: {
    title: (brand: string, player: string) => `${brand} wants ${player} for a media day`,
    context: (brand: string, cash: string, days: number) => `${brand} pays ${cash} for ${days} ${plural(days, "day", "days")} of his time away from the club.`,
    accept: (player: string) => `Send ${player}`,
    decline: "Decline",
    lapsed: "it lapses as declined",
  },
  invite: {
    context: (date: string, away: string) => `The club is invited to play on ${date} (${away}).`,
    contextAsked: (date: string, away: string, player: string, cup: string) => `${date}, ${away}. ${player} asks to play ${cup}.`,
    accept: "Enter the cup",
    acceptWith: (player: string) => `Enter with ${player}`,
    acceptWithout: "Enter with another lineup",
    pass: "Pass",
    lapsed: "the cup goes on without you",
  },
  bid: {
    title: (org: string, player: string) => `${org} bid for ${player}`,
    context: (org: string, fee: string) => `${org} offer ${fee} to take him now.`,
    contextCounter: (fee: string, ask: string) => `${fee} offered against your ask of ${ask}.`,
    accept: "Accept the bid",
    decline: "Turn it down",
  },
  trade: {
    context: (give: string, take: string, cash: string | null) => (cash ? `${give} for ${take}, plus ${cash} from you.` : `${give} for ${take}, no cash.`),
    accept: "Make the trade",
    decline: "Call it off",
    counteredTag: "Counter",
  },
  /** The mail of a decision whose own source sends none (store/decisionInbox, `decision_<kind>`). */
  mail: {
    tpl: {
      decision_invite: (p: P) => `Invite: ${p.event}`,
      decision_training: (p: P) => (p.coach ? `${p.coach} proposes the next training block` : "The next training block needs your call"),
      decision_post: (p: P) => (Number(p.won) ? `A post after the win over ${p.opponent}?` : `A post after the loss to ${p.opponent}?`),
      decision_squadShort: (p: P) => `Squad short for ${p.event}`,
      decision_contractReview: (p: P) => `Contract review: ${p.count} ${plural(Number(p.count), "player leaves", "players leave")} at the rollover`,
    } as Record<string, (p: P) => string>,
    body: {
      decision_insert: () => "A decision for the week waits in HQ, with what each answer gains and costs.",
      decision_invite: (p: P) => `${p.event} has invited the club. Enter or pass in HQ; each answer shows what it gains and costs.`,
      decision_training: () => "The coach has a plan for the next training block. Approve it, adjust it or keep the base in HQ.",
      decision_post: () => "The fans are talking about the result. Write a post or let it pass in HQ.",
      decision_squadShort: (p: P) => `Fewer than three players can play ${p.event}. Sign a player or sit the event out in HQ.`,
      decision_contractReview: () => "Before the new season, review who leaves at the rollover in HQ.",
    } as Record<string, (p: P) => string>,
  },
  /** The inbox: a decision mail's state and its way to HQ. */
  inbox: {
    answered: "Answered",
    lapsed: "Lapsed",
    openInHq: "Answer in HQ",
    seeInHq: "Open HQ",
    waitingLine: "This decision waits for you in HQ, with what each answer gains and costs.",
    answeredLine: "You answered this one.",
    lapsedLine: "No answer came in time, so it took its default.",
    all: "All",
  },
  /** Squad: a player's request goes to HQ's card (no other screen answers). */
  squad: {
    asks: "Waiting for your answer",
    answerInHq: "Answer in HQ",
    by: (date: string) => `Answer by ${date}`,
  },
};

export type CareerDecisionsCopy = typeof CAREER_DECISIONS_EN;
