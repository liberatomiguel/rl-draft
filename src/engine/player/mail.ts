/**
 * Player Career: his inbox (PC90). What is sent to him: a team that wants him, a brand, his club, the RLCS, his friend.
 * A letter holds only facts of the save; its words are the copy's. An answer is given where the decision is, so a
 * letter knows whether one still waits. Pure (a draft save is changed).
 */

import { PC_MAIL, PC_RANKED } from "@/config/playerCareer";
import type { Mail, MailKind, NewsKind, Offer, PlayerSave } from "./types";

type Params = Mail["p"];
export type MailFrom = "friend" | "team" | "brand" | "rlcs" | "player";

export const MAIL_FROM: Record<MailKind, MailFrom> = {
  hello: "friend",
  friendChamp: "friend",
  friendSigned: "friend",
  friendWon: "friend",
  friendLost: "friend",
  friendTitle: "friend",
  offer: "team",
  renewal: "team",
  trial: "team",
  trialYes: "team",
  trialNo: "team",
  tryoutNo: "team",
  signed: "team",
  renewed: "team",
  left: "team",
  benched: "team",
  promoted: "team",
  asks: "team",
  goalMet: "team",
  goalMissed: "team",
  mateLeft: "team",
  meet: "player",
  deal: "brand",
  dealDone: "brand",
  eligible: "rlcs",
  award: "rlcs",
  noRenewal: "team",
  released: "team",
  promise: "team",
  promiseOff: "team",
  shortlist: "rlcs",
};

export const mailOf = (s: PlayerSave): readonly Mail[] => s.mail ?? [];
export const unreadMail = (s: PlayerSave): number => mailOf(s).filter((m) => !m.read).length;

/** A letter arrives. The same one never comes twice: `ref` is what it is about. */
export function post(s: PlayerSave, k: MailKind, p: Params = {}, ref?: string): void {
  const list = (s.mail ??= []);
  if (ref !== undefined && list.some((m) => m.k === k && m.ref === ref)) return;
  list.unshift({ id: (list[0]?.id ?? 0) + 1, k, s: s.clock.s, w: s.clock.w, p, ...(ref === undefined ? {} : { ref }) });
  if (list.length > PC_MAIL.keep) list.length = PC_MAIL.keep;
}

const orgOf = (s: PlayerSave, name: string): string => Object.values(s.scene.orgs).find((o) => o.n === name)?.ref ?? "";
const fromTeam = (s: PlayerSave, team: string, more: Params = {}): Params => ({ team, org: orgOf(s, team), ...more });
const fromFriend = (s: PlayerSave, more: Params = {}): Params => ({ friend: s.friend!.name, aim: s.friend!.aim ?? -1, ...more });
const terms = (o: Offer): Params => ({ team: o.name, org: o.org ?? "", why: o.why, role: o.role, wage: o.wage, seasons: o.seasons, goal: o.goal ?? "", mates: o.mates.map((m) => m.n).join(", ") });

/** Everything that waits for his answer has its letter. */
export function postOpen(s: PlayerSave): void {
  for (const o of s.offers) post(s, o.why === "renewal" ? "renewal" : "offer", terms(o), o.id);
  if (s.invite) post(s, "trial", fromTeam(s, s.invite.team, { a: s.invite.mates[0]?.n ?? "", b: s.invite.mates[1]?.n ?? "" }), s.invite.team);
  if (s.meet) post(s, "meet", { name: s.meet.partner.n }, `${s.meet.partner.id}:${s.meetAgain ?? 0}`);
  for (const d of s.deals.offers) post(s, "deal", { brand: d.brand, pay: d.pay, weeks: d.weeks, goal: d.goal, to: d.to, bonus: d.bonus }, d.id);
}

/** The letters an answer can still be given to. */
export function mailWaits(s: PlayerSave, m: Mail): boolean {
  switch (m.k) {
    case "offer":
    case "renewal":
      return s.offers.some((o) => o.id === m.ref);
    case "trial":
      return s.invite?.team === m.ref;
    case "meet":
      return s.meet !== null && mailOf(s).find((x) => x.k === "meet") === m;
    case "deal":
      return s.deals.offers.some((d) => d.id === m.ref);
    default:
      return false;
  }
}
/** Letters that once asked for an answer. */
export const mailAsks = (m: Mail): boolean => m.k === "offer" || m.k === "renewal" || m.k === "trial" || m.k === "meet" || m.k === "deal";

/** What a piece of his own news writes to him. */
export function mailOfNews(s: PlayerSave, k: NewsKind, p: Params): void {
  const team = String(p.team ?? "");
  switch (k) {
    case "offers":
    case "meet":
    case "deal":
      return postOpen(s);
    case "signed":
      post(s, p.renewal ? "renewed" : "signed", fromTeam(s, team, { role: s.team?.role ?? "starter", end: s.team?.endSeason ?? -1, goal: s.team?.goal?.id ?? "" }));
      if (s.team?.kind === "org" && s.friend && !s.friend.told) {
        s.friend.told = true;
        post(s, "friendSigned", fromFriend(s, { team }));
      }
      return;
    case "left":
      return post(s, "left", fromTeam(s, team));
    case "noRenewal":
    case "released":
    case "promise":
    case "promiseOff":
      return post(s, k, fromTeam(s, team, p.v === undefined ? {} : { v: p.v }));
    case "benched":
    case "promoted":
      return post(s, k, fromTeam(s, team));
    case "matePoached":
      return s.team ? post(s, "mateLeft", fromTeam(s, s.team.name, { name: p.name, by: p.by })) : undefined;
    case "clubGoal":
      return post(s, p.done ? "goalMet" : "goalMissed", fromTeam(s, team, { v: p.v }));
    case "trial":
      return post(s, p.won ? "trialYes" : "trialNo", fromTeam(s, team));
    case "tryout":
      return p.won ? undefined : post(s, "tryoutNo", fromTeam(s, team));
    case "dealDone":
      return post(s, "dealDone", { brand: p.brand, v: p.v });
    case "eligible":
      return post(s, "eligible");
    case "award":
      return post(s, "award", { award: p.award });
    case "rank":
      // Champion is what his friend told him to go for.
      return s.friend && s.path.ch === 1 && Number(p.rank) >= PC_RANKED.partner.rank ? post(s, "friendChamp", fromFriend(s), "champ") : undefined;
    case "friend":
      return s.friend ? post(s, p.won ? "friendLost" : "friendWon", fromFriend(s, { crew: team, a: p.a, b: p.b })) : undefined;
    case "cup":
    case "official":
      if (!s.friend || p.place !== 1 || !p.played) return;
      if (s.titles.length <= 1 || p.kind === "major" || p.kind === "worlds") post(s, "friendTitle", fromFriend(s, { kind: p.kind, split: p.split }));
      return;
    default:
      return;
  }
}
