/** Player Career strings (EN): his inbox and the call with his friend. */

import type { MailKind } from "@/engine/player/types";

type P = Record<string, string | number>;
type Letter = { t: (p: P) => string; d: (p: P) => string };

const K: Record<MailKind, Letter> = {
  hello: {
    t: () => "Good to have you here",
    d: (p) =>
      [
        "I put you on my friends list, so call me whenever you want to play.",
        p.aim === 0 ? "If you mean it about going pro, tell me when you hit Champion. That is when teams start to look." : p.aim === 2 ? "And keep climbing. You said you would beat me one day, and I want to see it." : "Tell me when you hit Champion. I want to be there for it.",
      ].join("\n\n"),
  },
  friendChamp: {
    t: () => "Champion!",
    d: (p) => ["I saw your rank and had to check twice.", p.aim === 0 ? "Remember what you told me on that first day? Now it can happen. Answer the people who write to you." : p.aim === 2 ? "Fine, you may be able to beat me now. We will find out." : "People will want you on their team now. Do not forget who called you first."].join("\n\n"),
  },
  friendSigned: { t: (p) => `You signed for ${p.team}?`, d: (p) => [`A real contract, with ${p.team}. I told everybody I know.`, p.aim === 0 ? "You said it before our first game together: go pro. You did it." : "It feels like yesterday that we played that first 2v2."].join("\n\n") },
  friendWon: { t: () => "Good series", d: (p) => [`${p.b} to ${p.a} for us, but you made it hard.`, p.aim === 2 ? "You still owe me that win. Next cup?" : "I had to tell my team how you play, and it still was not enough half of the time. See you in the next one."].join("\n\n") },
  friendLost: { t: () => "You got me", d: (p) => [`${p.a} to ${p.b}. My team wanted to know who you are.`, p.aim === 2 ? "You said you would beat me one day. I did not think you would do it in front of people." : "I told them I taught you everything. Next time I win."].join("\n\n") },
  friendTitle: { t: (p) => `Champion of the ${p.event}`, d: () => "I watched every game. I will be saying I played with you before all this.\n\nCall me when you are home." },
  offer: { t: (p) => `An offer from ${p.team}`, d: (p) => `We would like you to play for ${p.team}. ${p.whyText}.\n\nThese are our terms.` },
  renewal: { t: () => "A new contract", d: (p) => `Your contract is coming to an end, and ${p.team} wants you to stay.\n\nThese are our terms.` },
  trial: { t: (p) => `A trial with ${p.team}`, d: (p) => `We are one player short. ${p.a} and ${p.b} saw you on the ladder and would like two games with you.\n\nCan you make it this week?` },
  trialYes: { t: () => "You passed the trial", d: (p) => `We talked it over, and everybody liked how you played. We want you at ${p.team}.\n\nThe roster is not closed yet. Keep climbing in ranked and we will call you when we start.` },
  trialNo: { t: () => "About your trial", d: (p) => `Thank you for the two games. We talked it over, and this time you did not pass the trial at ${p.team}.\n\nKeep climbing in ranked. Other teams are looking for a player.` },
  tryoutNo: { t: () => "About your tryout", d: (p) => `Thank you for the day with us. ${p.team} will not make an offer now.\n\nOur scouts will keep following your results.` },
  signed: { t: (p) => `Welcome to ${p.team}`, d: (p) => (p.end === -1 ? `You are part of ${p.team} now. See you at practice this week.` : `The contract is signed, and you are now a player of ${p.team}, as a ${p.roleName}.${p.goalName ? `\n\nOur goal for the season: ${p.goalName}.` : ""}`) },
  renewed: { t: () => "Your contract is renewed", d: (p) => `Thank you for staying. ${p.team} counts on you.${p.goalName ? `\n\nOur goal for the season: ${p.goalName}.` : ""}` },
  left: { t: () => "Thank you for everything", d: (p) => `Your time at ${p.team} is over. Thank you for the work, and good luck with what comes next.` },
  benched: { t: () => "Your place in the lineup", d: () => "The coaching staff has decided to start somebody else for now. You stay with us as a substitute.\n\nTrain well and the place can be yours again." },
  promoted: { t: () => "You are starting", d: () => "The coaching staff wants you in the starting lineup from now on. You earned it." },
  asks: { t: () => "What we need from you this split", d: () => "The coaching staff has three requests for this split." },
  goalMet: { t: () => "Goal met", d: (p) => `The team did what we asked for this season. Your bonus of ${p.money} has been paid.` },
  goalMissed: { t: () => "The season's goal", d: () => "We did not reach the goal of the season. We expect more from the next one: two missed goals in a row can end a contract." },
  mateLeft: { t: (p) => `${p.name} is leaving`, d: (p) => `${p.name} has signed for ${p.by} and does not play for ${p.team} any more. There will be somebody new in the lineup.` },
  meet: { t: () => "Will you be our third?", d: () => "You play well, and we are looking for somebody who takes this seriously. There are two of us, and one seat left.\n\nIt is yours if you want it." },
  deal: { t: (p) => `Sponsorship: ${p.payText}`, d: () => `We follow your career, and we would like you with us.\n\nThese are our terms.` },
  dealDone: { t: () => "Your bonus is paid", d: (p) => `You did what we agreed on. The bonus of ${p.money} is in your account.` },
  eligible: { t: () => "You can play in the RLCS", d: () => "You are now 15, the minimum age to compete in the RLCS.\n\nRegister with your team for the next Open Qualifier." },
  noRenewal: { t: () => "Your contract", d: (p) => `Your contract ends with the season, and ${p.team} has decided not to renew it.\n\nThank you for the work. You are free to listen to other clubs.` },
  released: { t: () => "The end of your contract", d: (p) => `Two seasons went by without the goal we set. ${p.team} is ending your contract at the end of this one.\n\nThe ${p.money} of the settlement is in your account.` },
  promise: { t: (p) => `See you next season, ${p.team}`, d: (p) => `The contract is signed. You join ${p.team} at the start of the season you turn 15.\n\nUntil then, keep playing with your team. Your signing bonus has been paid.` },
  promiseOff: { t: () => "About your contract", d: (p) => `${p.team} has closed its Rocket League roster, so your contract no longer stands. The signing bonus is yours to keep.\n\nGood luck out there.` },
  shortlist: {
    t: (p) => (p.mine ? "You are nominated for the Golden Boost" : "The nominees for the Golden Boost"),
    d: (p) => (p.mine ? "Congratulations. You are one of the ten nominees for the best player of the season.\n\nThe vote closes after Worlds, and the winner is called on the awards night." : "These are the ten nominees for the best player of the season.\n\nThe vote closes after Worlds, and the winner is called on the awards night."),
  },
  award: { t: (p) => String(p.awardName), d: (p) => `Congratulations. You won an award of the season: ${p.awardName}.` },
};

export const MAIL_EN = {
  title: "Inbox",
  empty: "No messages yet",
  unread: (n: number) => (n === 1 ? "1 unread message" : `${n} unread messages`),
  filter: { all: "All", unread: "Unread", reply: "To answer" },
  none: { unread: "You have read everything.", reply: "Nothing is waiting for an answer." },
  reply: "Waiting for your answer",
  closed: "This one is already answered or has expired.",
  compare: (n: number): string => `Compare the ${n} offers`,
  details: "See the club from inside",
  wait: (n: number): string => (n === 1 ? "An offer waits for your answer" : `${n} offers wait for your answer`),
  read: "Read",
  readAll: "Mark all as read",
  more: "Show older",
  hi: (n: string) => `Hi, ${n}.`,
  terms: { wage: "Wage", role: "Role", term: "Contract", goal: "Goal", mates: "Teammates", pay: "Payment", weeks: "Length", bonus: "Bonus" },
  week: (v: string) => `${v} a week`,
  weeks: (n: number) => `${n} weeks`,
  rlcs: "RLCS",
  k: K,
};

export const TALK_EN = {
  label: (f: string) => `Call with ${f}`,
  you: "Your answer",
  typing: (f: string) => `${f} is typing`,
  hello: {
    open: (me: string) => `hey ${me}, Diamond at last!`,
    first: {
      ask: "now we can queue together. was it hard?",
      list: [
        { t: "It took a while", back: "I know, I watched half of those games" },
        { t: "It was easy", back: "sure. then you carry us today" },
      ],
    },
    aim: {
      ask: "so what do you want out of this?",
      list: [
        { t: "To go pro", back: "then get to Champion. that is where teams start calling" },
        { t: "To play with you", back: "deal. but keep climbing with me, or we stop getting the same lobbies" },
        { t: "To beat you", back: "one day, maybe. today you are on my side" },
      ],
    },
    last: "2v2? I pass, you score",
    go: "Let's go",
    skip: "Not today",
  },
  /** After their game: how the career works, in three answers. */
  after: {
    open: (a: number, b: number) => `${a}-${b}! told you that you were good`,
    first: {
      ask: "want me to show you how it goes from here?",
      list: [
        { t: "Show me", back: "it is quick" },
        { t: "I know my way", back: "ok, just one thing then" },
      ],
    },
    week: {
      ask: ["your week has three days and a weekend. each day you pick one thing", "ranked takes your rank up, training takes your overall up. both cost energy, so rest when it gets low"],
      list: [
        { t: "What comes first?", back: "queue a night, train the next day. you need both" },
        { t: "When do teams call?", back: "at Champion. get there and they come to you" },
      ],
    },
    watch: {
      ask: "that one we saw from start to finish. for the next ones you can watch only the highlights",
      list: [
        { t: "Only the highlights", back: "done. you can change it under any game" },
        { t: "Full games", back: "done. you can change it under any game" },
      ],
    },
    last: "that is it. go climb",
    go: "Let's go",
  },
};
