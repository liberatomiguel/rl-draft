import { describe, expect, it } from "vitest";
import { MAIL_EN, TALK_EN } from "@/content/player/mail.en";
import { MAIL_PT, TALK_PT } from "@/content/player/mail.pt";
import { botSeason } from "./bot";
import { createSave } from "./create";
import { endLesson, endTalk, talkOf } from "./early";
import { endSession, openSession, sessionGame } from "./flow";
import { heal } from "./heal";
import { MAIL_FROM, mailOf, post, unreadMail } from "./mail";
import type { Mail, MailKind, PlayerSave } from "./types";

const fresh = (seed = 9): PlayerSave => createSave({ seed, now: 0, name: "Tag", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
const today = (s: PlayerSave) => ((s.path.fresh = null), s);

describe("the inbox (PC90)", () => {
  it("writes every letter once, and never about what the home asks", () => {
    const seen = new Map<number, Mail>();
    const s = today(fresh());
    endTalk(s, 0);
    for (let i = 0; i < 4; i++)
      botSeason(s, "good", undefined, (x) => {
        for (const m of mailOf(x)) seen.set(m.id, structuredClone(m));
      });
    const all = [...seen.values()];
    const about = all.filter((m) => m.ref !== undefined).map((m) => `${m.k}:${m.ref}`);
    expect(new Set(about).size).toBe(about.length);
    for (const k of ["hello", "signed"] as MailKind[]) expect(all.some((m) => m.k === k), k).toBe(true);
    // What is answered on the home is not written about again (PC152).
    for (const k of ["trial", "meet", "offer", "renewal", "deal"]) expect(all.some((m) => m.k === k), k).toBe(false);
    // Only facts of the save: a letter reads the same from the disk.
    for (const m of all) expect(JSON.parse(JSON.stringify(m))).toEqual(m);
    for (const m of all)
      for (const M of [MAIL_EN, MAIL_PT]) expect(`${M.k[m.k].t({ ...m.p, whyText: "", event: "", payText: "", roleName: "", goalName: "", money: "", brandName: "", awardName: "" })} ${M.k[m.k].d({ ...m.p, whyText: "", roleName: "", goalName: "", money: "", brandName: "", awardName: "" })}`).not.toMatch(/undefined|NaN|—/);
  });

  it("keeps a full box to its size, the newest first", () => {
    const s = fresh();
    for (let i = 0; i < 90; i++) post(s, "eligible");
    expect(mailOf(s).length).toBeLessThanOrEqual(40);
    expect(mailOf(s)[0].id).toBeGreaterThan(mailOf(s)[1].id);
    expect(unreadMail(s)).toBe(mailOf(s).length);
  });

  it("a save from before gets a box", () => {
    const s = fresh();
    delete s.mail;
    expect(mailOf(heal(s))).toEqual([]);
  });

  it("knows who writes each letter", () => {
    expect(Object.keys(MAIL_EN.k).sort()).toEqual(Object.keys(MAIL_FROM).sort());
    expect(Object.keys(MAIL_PT.k).sort()).toEqual(Object.keys(MAIL_FROM).sort());
  });
});

describe("the chat with his friend (PC91)", () => {
  it("opens after the chapter's card, once, and what he said is remembered", () => {
    const s = fresh();
    expect(talkOf(s)).toBeNull();
    today(s);
    expect(talkOf(s)).toBe("hello");
    endTalk(s, 2);
    expect(talkOf(s)).toBeNull();
    expect(s.friend!.aim).toBe(2);
    expect(mailOf(s).map((m) => m.k)).toEqual(["hello"]);
    endTalk(s, 1);
    expect(s.friend!.aim).toBe(2);
  });

  it("comes back after their game, always a win, and shows him around once (PC95)", { timeout: 60_000 }, () => {
    for (let seed = 1; seed <= 40; seed++) {
      const s = today(fresh(seed * 131));
      expect(openSession(s, "friend", {})).toBe(true);
      endTalk(s, 0);
      sessionGame(s);
      const [a, b] = s.session!.games[0].line.score;
      expect(a, `seed ${seed}`).toBeGreaterThan(b);
      endSession(s);
      expect(talkOf(s)).toBe("after");
      endLesson(s, "full");
      expect(talkOf(s)).toBeNull();
      expect(s.done).toBeNull();
      expect(s.view.cup).toBe("full");
      // The game is not there to be played again.
      expect(openSession(s, "friend", {})).toBe(false);
    }
  });

  it("has the same answers in both languages", () => {
    expect(TALK_PT.after.week.ask).toHaveLength(TALK_EN.after.week.ask.length);
    for (const k of ["first", "week", "watch"] as const) expect(TALK_PT.after[k].list).toHaveLength(TALK_EN.after[k].list.length);
    expect(TALK_PT.hello.first.list).toHaveLength(TALK_EN.hello.first.list.length);
    expect(TALK_PT.hello.aim.list).toHaveLength(TALK_EN.hello.aim.list.length);
  });
});
