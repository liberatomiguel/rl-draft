/**
 * rc4 F3 (R392) — the inbox's variety, measured on real seasons (opt-in:
 * INBOX_PROBE=1). Miguel (07/12): "no email vários emails estão vindo com o
 * mesmo ícone e cor, um atrás do outro, quase não tem variedade".
 *
 * Plays one season with the arc bot (a 2027 takeover and a founded club, the
 * career flags on) with the store's after-write hooks the bot does not run
 * (the media days, the decision mail), collects every mail in the order it
 * arrived (the inbox keeps only the last 80), and reports:
 *   - BEFORE: rc.3's look, the mail's `MailKind` (six marks), over the mail
 *     rc.3 would have sent (no decision mail);
 *   - AFTER: the category's look (`mailCategoryOf`, one icon and tone each).
 * For each: the mix, and how often two neighbouring mails look the same.
 *
 *   INBOX_PROBE=1 INBOX_PROBE_OUT=<file.json> <career flags> npx vitest run src/store/inboxVariety.probe.test.ts --testTimeout=1800000
 */

import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { CareerSave, MailItem } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { mailCategoryOf } from "@/components/career/news/mailCategory";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";
import { DECISION_MAIL_PREFIX, decisionMailAfter } from "./decisionInbox";
import { mediaDaysAfter } from "./mediaDaysFlow";

const env = process.env;
const RUN = env.INBOX_PROBE === "1";
const ERA = Number(env.INBOX_PROBE_ERA ?? 6);
const REGION = (env.INBOX_PROBE_REGION ?? "EU") as Region;
const SEED = Number(env.INBOX_PROBE_SEED ?? 7);

function takeover(seed: number): CareerSave | null {
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(REGION, { careerSeed: seed, seasonIndex: ERA, difficulty: "normal", world });
  const pick = list[Math.floor(list.length / 3)];
  if (!pick) return null;
  return createCareerSave(
    { identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region: REGION, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" }, difficulty: "normal", rosterKey: "balanced", realOrgRef: pick.ref, startSeasonIndex: ERA },
    seed,
  );
}

interface Look {
  mix: Record<string, number>;
  total: number;
  sameNeighbours: number;
  sameRate: number;
  longestRun: number;
}

function lookOf(mail: MailItem[], look: (m: MailItem) => string): Look {
  const mix: Record<string, number> = {};
  for (const m of mail) mix[look(m)] = (mix[look(m)] ?? 0) + 1;
  let same = 0;
  let run = 1;
  let longest = mail.length ? 1 : 0;
  for (let i = 1; i < mail.length; i++) {
    if (look(mail[i]) === look(mail[i - 1])) {
      same += 1;
      run += 1;
      longest = Math.max(longest, run);
    } else run = 1;
  }
  return { mix: Object.fromEntries(Object.entries(mix).sort((a, b) => b[1] - a[1])), total: mail.length, sameNeighbours: same, sameRate: mail.length > 1 ? Math.round((same / (mail.length - 1)) * 1000) / 10 : 0, longestRun: longest };
}

function season(label: string, startFrom: CareerSave | undefined) {
  const arrivals: MailItem[] = [];
  const seen = new Set<string>();
  let last: CareerSave | null = null;
  const career = playArcCareer({
    region: REGION,
    difficulty: "normal",
    policy: "tuned",
    seed: SEED,
    seasons: 1,
    budgetMs: 1_500_000,
    ...(startFrom ? { startFrom } : {}),
    // The store's hooks the bot does not run, once a day (prev = the last day's save).
    lockerDay: (s) => {
      const next = structuredClone(s);
      if (last) {
        mediaDaysAfter(last, next);
        decisionMailAfter(last, next);
      }
      last = next;
      return next;
    },
    onDay: (s) => {
      const fresh = s.mail.filter((m) => !seen.has(m.id));
      for (const m of fresh.reverse()) {
        seen.add(m.id);
        arrivals.push(m);
      }
    },
  });
  // The inbox reads newest first.
  const inbox = arrivals.slice().reverse();
  const before = inbox.filter((m) => !m.titleKey.startsWith(DECISION_MAIL_PREFIX));
  const keys: Record<string, number> = {};
  for (const m of inbox) keys[`${mailCategoryOf(m)}:${m.titleKey}`] = (keys[`${mailCategoryOf(m)}:${m.titleKey}`] ?? 0) + 1;
  return {
    label,
    ended: career.ended,
    softlock: career.softlock,
    before: lookOf(before, (m) => m.kind),
    after: lookOf(inbox, (m) => mailCategoryOf(m)),
    decisionMail: inbox.filter((m) => m.titleKey.startsWith(DECISION_MAIL_PREFIX)).length,
    stamped: inbox.filter((m) => m.params?.decision !== undefined).length,
    keys: Object.fromEntries(Object.entries(keys).sort((a, b) => b[1] - a[1])),
  };
}

describe.runIf(RUN)("rc4 F3 probe: the inbox's variety", () => {
  it("one season: a 2027 takeover and a founded club", () => {
    const start = takeover(SEED);
    const rows = [season(`takeover ${REGION} era ${ERA}`, start ?? undefined), season(`founded ${REGION}`, undefined)];
    for (const r of rows) {
      console.log(`\n[INBOX] ${r.label}: ${r.after.total} mails (${r.decisionMail} decision mails, ${r.stamped} stamped)${r.softlock ? ` SOFTLOCK ${r.softlock}` : ""}`);
      console.log(`[INBOX] before (kind): same look as the one above ${r.before.sameRate}% (${r.before.sameNeighbours}/${r.before.total - 1}), longest run ${r.before.longestRun}; mix ${JSON.stringify(r.before.mix)}`);
      console.log(`[INBOX] after (category): same look as the one above ${r.after.sameRate}% (${r.after.sameNeighbours}/${r.after.total - 1}), longest run ${r.after.longestRun}; mix ${JSON.stringify(r.after.mix)}`);
    }
    if (env.INBOX_PROBE_OUT) writeFileSync(env.INBOX_PROBE_OUT, JSON.stringify(rows, null, 1));
    for (const r of rows) expect(r.after.total).toBeGreaterThan(0);
  });
});
