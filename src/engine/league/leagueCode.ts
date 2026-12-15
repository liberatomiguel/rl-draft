/**
 * v2.3 friends league: the links. Pure and light (no dataset): /league reads
 * them before the game's data loads.
 *
 *   #j=<invite>   the organizer's invite: the room and every rule. A friend can
 *                 draft from it alone (the boards are a function of the rules).
 *   #e=<entry>    a friend's team for a room, to send to the organizer when the
 *                 live room is not available (the organizer opens it to seat it).
 *   #v=<league>   the whole league: the rules and every team. Anyone who opens it
 *                 works out the same results (they are a function of the teams).
 *
 * The fields are dot-separated in the duel link's alphabet ([a-z0-9-], names
 * escaped as `~hhhh`), with the duel's FNV check at the end. Never throws.
 */

import { BALANCE_VERSION, DUEL_MATCH, LEAGUE } from "@/config/balance";
import { check, decodeName, encodeName, encodeTeam, parseTeam } from "../duelLink";
import { DUEL_REGIONS, type DuelMode, type DuelTeamCards } from "../duelRules";
import type { Region } from "../types";
import { normalizeFormat, ROOM_ID, sanitizeLeagueName, type LeagueEntrant, type LeagueFormat, type LeagueSetup } from "./leagueRules";

const INVITE = "L1";
const ENTRY = "E1";
const LEAGUE_FMT = "V1";
const MODES: Record<string, DuelMode> = { c: "classic", q: "quick" };
const MODE_CODE: Record<DuelMode, string> = { classic: "c", quick: "q" };
const B36 = /^[0-9a-z]{1,7}$/;

export type LeagueCodeError = "missing" | "malformed" | "tampered" | "unsupported";
export type LeagueParse<T> = { ok: true; value: T } | { ok: false; reason: LeagueCodeError };

/** The league name in the link alphabet (the duel's escape, with the league's own length). */
function encodeTitle(name: string): string {
  let out = "";
  for (const ch of sanitizeLeagueName(name)) {
    for (let i = 0; i < ch.length; i++) {
      const c = ch.charCodeAt(i);
      const plain = (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 45;
      out += plain ? ch[i] : `~${c.toString(16).padStart(4, "0")}`;
    }
  }
  return out;
}

function decodeTitle(text: string): string | null {
  if (!/^(?:[A-Za-z0-9-]|~[0-9a-f]{4})*$/.test(text)) return null;
  const name = text.replace(/~([0-9a-f]{4})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)));
  return name.length <= LEAGUE.maxNameLength ? name : null;
}

function int36(text: string | undefined, max: number): number | null {
  if (text === undefined || !B36.test(text)) return null;
  const n = parseInt(text, 36);
  return Number.isSafeInteger(n) && n >= 0 && n <= max ? n : null;
}

// --- the setup's fields ---------------------------------------------------------

function setupFields(s: LeagueSetup): string[] {
  const r = s.rules;
  const f = s.format;
  return [
    s.room,
    (r.seed >>> 0).toString(36),
    `${MODE_CODE[r.mode]}${r.showOverall ? 1 : 0}${Math.min(DUEL_MATCH.maxRerolls, Math.max(0, Math.round(r.rerolls))).toString(36)}`,
    r.region ?? "w",
    Math.max(0, Math.round(r.balanceVersion)).toString(36),
    `${f.groups}${f.groupBestOf}${f.playoffTeams}${f.playoffBestOf}${f.finalBestOf}`,
    s.maxTeams.toString(36),
    s.draftMinutes.toString(36),
    encodeTitle(s.name),
  ];
}

const SETUP_FIELDS = 9;

function parseSetup(p: string[]): LeagueSetup | null {
  const [room, seedText, flags, regionText, balanceText, fmt, maxText, minText, nameText] = p;
  if (!ROOM_ID.test(room ?? "")) return null;
  const seed = int36(seedText, 0xffffffff);
  const mode = MODES[flags?.[0] ?? ""];
  const overall = flags?.[1];
  const rerolls = int36(flags?.slice(2), DUEL_MATCH.maxRerolls);
  const region: Region | null | undefined =
    regionText === "w" ? null : (DUEL_REGIONS as readonly string[]).includes(regionText ?? "") ? (regionText as Region) : undefined;
  const balanceVersion = int36(balanceText, 99999);
  if (seed === null || !mode || (overall !== "0" && overall !== "1") || rerolls === null || region === undefined || balanceVersion === null) return null;
  if (!/^[12][0-9][0-9][0-9][0-9]$/.test(fmt ?? "")) return null;
  const raw: LeagueFormat = {
    groups: fmt[0] === "2" ? 2 : 1,
    groupBestOf: Number(fmt[1]),
    playoffTeams: Number(fmt[2]),
    playoffBestOf: Number(fmt[3]),
    finalBestOf: Number(fmt[4]),
  };
  const format = normalizeFormat(raw);
  if (JSON.stringify(format) !== JSON.stringify(raw)) return null;
  const maxTeams = int36(maxText, LEAGUE.maxTeams);
  const draftMinutes = int36(minText, 999);
  const name = decodeTitle(nameText ?? "");
  if (maxTeams === null || maxTeams < LEAGUE.minTeams || draftMinutes === null || !LEAGUE.draftMinutes.includes(draftMinutes) || name === null) return null;
  return {
    room,
    name: sanitizeLeagueName(name),
    rules: { seed, mode, rerolls, showOverall: overall === "1", region, balanceVersion },
    format,
    maxTeams,
    draftMinutes,
  };
}

function seal(fields: string[]): string {
  const body = fields.join(".");
  return `${body}.${check(body)}`;
}

/** Split a code and check its seal; null when the seal is wrong. */
function unseal(code: string): string[] | null {
  const parts = code.split(".");
  if (parts.length < 2) return null;
  return check(parts.slice(0, -1).join(".")) === parts[parts.length - 1] ? parts.slice(0, -1) : null;
}

function precheck(code: string | null | undefined, format: string): LeagueParse<string[]> {
  if (typeof code !== "string" || code.trim() === "") return { ok: false, reason: "missing" };
  const text = code.trim();
  if (text.length > LEAGUE.maxCodeLength) return { ok: false, reason: "malformed" };
  const head = text.split(".", 1)[0];
  if (head !== format) return { ok: false, reason: /^[A-Z]\d+$/.test(head) && head[0] === format[0] ? "unsupported" : "malformed" };
  const parts = unseal(text);
  if (!parts) return { ok: false, reason: "tampered" };
  return { ok: true, value: parts.slice(1) };
}

// --- the invite ----------------------------------------------------------------

export function encodeInvite(setup: LeagueSetup): string {
  return seal([INVITE, ...setupFields(setup)]);
}

export function parseInvite(code: string | null | undefined): LeagueParse<LeagueSetup> {
  const pre = precheck(code, INVITE);
  if (!pre.ok) return pre;
  if (pre.value.length !== SETUP_FIELDS) return { ok: false, reason: "malformed" };
  const setup = parseSetup(pre.value);
  return setup ? { ok: true, value: setup } : { ok: false, reason: "malformed" };
}

// --- a friend's entry ----------------------------------------------------------

export interface LeagueEntry {
  room: string;
  /** The seat id the entry claims (the friend's browser id). */
  id: string;
  name: string;
  team: DuelTeamCards;
}

const SEAT_ID = /^[a-z0-9-]{1,24}$/;

export function encodeEntry(e: LeagueEntry): string {
  return seal([ENTRY, e.room, e.id, encodeName(e.name), encodeTeam(e.team)]);
}

/** An entry for a room of this mode (the room's setup says which). */
export function parseEntry(code: string | null | undefined, mode: DuelMode): LeagueParse<LeagueEntry> {
  const pre = precheck(code, ENTRY);
  if (!pre.ok) return pre;
  const [room, id, nameText, teamText] = pre.value;
  if (pre.value.length !== 4 || !ROOM_ID.test(room) || !SEAT_ID.test(id)) return { ok: false, reason: "malformed" };
  const name = decodeName(nameText);
  const team = parseTeam(teamText, mode);
  if (name === null || !team) return { ok: false, reason: "malformed" };
  return { ok: true, value: { room, id, name, team } };
}

// --- the whole league ----------------------------------------------------------

/** The league as a link: the setup and the locked seats in order (seats with no team are left out). */
export function encodeLeague(setup: LeagueSetup, entrants: readonly LeagueEntrant[]): string {
  const seats = entrants.filter((e) => e.team).flatMap((e) => [`${e.bot ? "b" : "h"}${encodeName(e.name)}`, encodeTeam(e.team!)]);
  return seal([LEAGUE_FMT, ...setupFields(setup), ...seats]);
}

export function parseLeague(code: string | null | undefined): LeagueParse<{ setup: LeagueSetup; entrants: LeagueEntrant[] }> {
  const pre = precheck(code, LEAGUE_FMT);
  if (!pre.ok) return pre;
  const fields = pre.value;
  if (fields.length < SETUP_FIELDS || (fields.length - SETUP_FIELDS) % 2 !== 0) return { ok: false, reason: "malformed" };
  const setup = parseSetup(fields.slice(0, SETUP_FIELDS));
  if (!setup) return { ok: false, reason: "malformed" };
  const entrants: LeagueEntrant[] = [];
  for (let i = SETUP_FIELDS; i < fields.length; i += 2) {
    const head = fields[i];
    const kind = head[0];
    const name = decodeName(head.slice(1));
    const team = parseTeam(fields[i + 1], setup.rules.mode);
    if ((kind !== "b" && kind !== "h") || name === null || !team) return { ok: false, reason: "malformed" };
    entrants.push({ id: `s${entrants.length}`, name, team, ...(kind === "b" ? { bot: true } : {}) });
  }
  if (entrants.length > LEAGUE.maxTeams) return { ok: false, reason: "malformed" };
  return { ok: true, value: { setup, entrants } };
}

// --- the hash ------------------------------------------------------------------

export type LeagueHashKey = "j" | "e" | "v";
const KEYS: readonly LeagueHashKey[] = ["j", "e", "v"];

/**
 * The league code in a URL hash. Tolerant: a hash that holds two codes (a
 * link pasted after another) reads as its LAST one, the most recent.
 */
export function readLeagueHash(hash: string): { key: LeagueHashKey; code: string } | null {
  const text = hash.replace(/^#/, "");
  let found: { key: LeagueHashKey; code: string } | null = null;
  for (const pair of text.split(/[#&]/)) {
    const eq = pair.indexOf("=");
    const key = pair.slice(0, eq) as LeagueHashKey;
    if (eq <= 0 || !KEYS.includes(key)) continue;
    try {
      found = { key, code: decodeURIComponent(pair.slice(eq + 1)) };
    } catch {
      // A broken escape: keep any earlier code.
    }
  }
  return found;
}

export const leaguePath = (key: LeagueHashKey, code: string): string => `/league#${key}=${code}`;

/** True when the setup was made on another balance (the boards or the results may differ). */
export const isStaleLeague = (setup: LeagueSetup): boolean => setup.rules.balanceVersion !== BALANCE_VERSION;
