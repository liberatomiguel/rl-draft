/**
 * v2.2 FRENCH (docs/FRENCH-PLAN.md §5): French is a partial dictionary over
 * English. It may miss keys (they read in English) but never has a key English
 * lacks, never changes a leaf's kind, and never uses an em dash.
 *
 * The coverage line is a report, not a failure. Tools:
 *   FR_REPORT=1   list every missing and stale key per tier
 *   FR_BASELINE=1 record the English source of every translated key in
 *                 src/content/fr/fr-baseline.json (run after a translation batch,
 *                 so later English edits show up as "stale")
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { BEATS_FR } from "./fr/career.news";
import { SPONSOR_FLAVOR_FR } from "./fr/career.money";
import { FR_CAREER_TIERS, FR_CORE_TIERS, FR_PLAYER_TIERS } from "./fr/tiers";
import { CAREER_EN } from "./copy.career.en";
import { CAREER_FR, CAREER_FR_PARTIAL, FR_CAREER_FRAGMENTS } from "./copy.career.fr";
import { EN } from "./copy.en";
import { PLAYER_EN } from "./copy.player.en";
import { FR_PLAYER_FRAGMENTS, PLAYER_FR, PLAYER_FR_PARTIAL } from "./copy.player.fr";
import { FR, FR_CORE_FRAGMENTS, FR_PARTIAL } from "./copy.fr";
import { frenchTypography, frenchValue, isPlainObject, withFallback } from "./i18n/fallback";
import { lazyDictionaries } from "./i18n/lazyDictionaries";
import { CAREER_BEATS } from "@/data/career/beats";
import { SPONSOR_BRANDS } from "@/data/career/sponsors";

const HERE = dirname(fileURLToPath(import.meta.url));
const FR_DIR = resolve(HERE, "fr");
const BASELINE = resolve(FR_DIR, "fr-baseline.json");

type Kind = "string" | "function" | "array" | "object" | "other";
const kindOf = (v: unknown): Kind =>
  typeof v === "string" ? "string" : typeof v === "function" ? "function" : Array.isArray(v) ? "array" : isPlainObject(v) ? "object" : "other";

/** Every leaf path of a dictionary (strings, functions, arrays, other scalars). */
function leaves(o: unknown, prefix = ""): Map<string, unknown> {
  const out = new Map<string, unknown>();
  if (!isPlainObject(o)) {
    out.set(prefix, o);
    return out;
  }
  for (const [k, v] of Object.entries(o)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (isPlainObject(v)) for (const [p, x] of leaves(v, path)) out.set(p, x);
    else out.set(path, v);
  }
  return out;
}

/** Paths in `over` that `base` lacks, and paths whose kind differs. */
function compare(base: unknown, over: unknown, prefix = ""): { extra: string[]; kind: string[] } {
  const extra: string[] = [];
  const kind: string[] = [];
  if (!isPlainObject(over)) return { extra, kind };
  for (const [k, v] of Object.entries(over)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (!isPlainObject(base) || !(k in base)) {
      extra.push(path);
      continue;
    }
    const b = (base as Record<string, unknown>)[k];
    if (isPlainObject(v) && isPlainObject(b)) {
      const r = compare(b, v, path);
      extra.push(...r.extra);
      kind.push(...r.kind);
    } else if (kindOf(v) !== kindOf(b)) kind.push(`${path} (${kindOf(b)} → ${kindOf(v)})`);
  }
  return { extra, kind };
}

/** FNV-1a: a short fingerprint of an English leaf's source. */
function fingerprint(v: unknown): string {
  const text = typeof v === "function" ? v.toString() : JSON.stringify(v);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

/** A probe argument: prints as its name in text, reads as 7 in arithmetic, and
 *  answers property reads with nested probes ("Zq0_org"), so a translated
 *  template can be checked for every value the English one prints. */
const TOKEN = /zq\d+(?:_[a-z0-9]+)*/g; // matched on lower-cased text: French may lower-case a label it prints
function tokenArg(name: string): unknown {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === Symbol.toPrimitive) return (hint: string) => (hint === "number" ? 7 : name);
        if (prop === "valueOf") return () => 7;
        if (prop === "toString" || prop === "toLocaleString" || prop === "toFixed" || prop === "toPrecision") return () => name;
        if (typeof prop === "symbol" || prop === "then") return undefined;
        const strFn = (String.prototype as unknown as Record<string, unknown>)[prop];
        if (typeof strFn === "function") return (...a: unknown[]) => (strFn as (...x: unknown[]) => unknown).apply(name, a);
        return tokenArg(`${name}_${prop}`);
      },
    },
  );
}

/** French that prints a value differently on purpose (the probe reads it as missing). */
const PROBE_ALLOWED: Record<string, string> = {
  "career:finances.loanRule": "the breach count is a French ordinal word (ordinalWordFr), English prints it with a suffix",
  "career:news.tpl.clubTableFinal": "a rank is an ordinal in French (12e), which glues an e to the probe",
  "career:news.tpl.clubLeaderboard": "a rank is an ordinal in French (12e), which glues an e to the probe",
  "career:news.body.clubTableFinal": "a rank is an ordinal in French (12e), which glues an e to the probe",
  "player:CLUB.strength": "a rank reads with the region's \"of\" form (5e force d'Europe), English with \"in\"",
  "player:WIRE.k.eve.t": "after a colon the event stands without its article (evName for ev)",
  "player:WIRE.k.soon.t": "evName for ev, and the region with its article",
  "player:WIRE.k.cupEve.t": "evName for ev",
  "player:WIRE.k.meResult.b": "evName for ev",
  "career:board.mail.body.boardMandateReport": "the confidence change is printed through Number() with gagne / perd",
};

/** Every string a copy value holds or returns, joined. */
function textOf(v: unknown): string {
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.map(textOf).join(" ");
  if (isPlainObject(v)) return Object.values(v).map(textOf).join(" ");
  return "";
}

describe("withFallback and the French typography", () => {
  it("merges plain objects key by key, takes leaves whole, drops keys the base lacks", () => {
    const base = { a: "A", g: { x: "X", y: (n: number) => `Y${n}` }, list: ["1", "2"] };
    const merged = withFallback(base, { g: { y: (n: number) => `y${n}` }, list: ["un"], nope: "?" } as never);
    expect(merged.a).toBe("A");
    expect(merged.g.x).toBe("X");
    expect(merged.g.y(2)).toBe("y2");
    expect(merged.list).toEqual(["un"]);
    expect("nope" in merged).toBe(false);
  });

  it("French spacing: no-break before : and narrow no-break before ; ! ? % » and after «", () => {
    expect(frenchTypography("Prochain match : Vitality")).toBe("Prochain match : Vitality");
    expect(frenchTypography("Prêt ? Oui ! 50 %")).toBe("Prêt ? Oui ! 50 %");
    expect(frenchTypography("« Bien joué »")).toBe("« Bien joué »");
    // Only an existing space changes: times, ratios and URLs stay.
    expect(frenchTypography("18:00, 3:1, https://rocketdraft.app/?a=1")).toBe("18:00, 3:1, https://rocketdraft.app/?a=1");
  });

  it("one full stop after an abbreviated month, and an ellipsis stays", () => {
    expect(frenchTypography("Il commence le 7 janv..")).toBe("Il commence le 7 janv.");
    expect(frenchTypography("Si près...")).toBe("Si près...");
  });

  it("frenchValue reaches strings returned by functions, arrays and nested objects", () => {
    const f = frenchValue((n: number) => `Score : ${n}`) as (n: number) => string;
    expect(f(3)).toBe("Score : 3");
    expect(frenchValue({ a: ["Prêt ?"] })).toEqual({ a: ["Prêt ?"] });
  });
});

describe("lazyDictionaries", () => {
  it("English until the chunk lands, then the lazy language; version moves once", async () => {
    let calls = 0;
    const d = lazyDictionaries<{ hi: string }>({ en: { hi: "Hello" } }, { fr: async () => (calls++, { hi: "Bonjour" }) });
    expect(d.get("fr")).toBeUndefined();
    const seen: number[] = [];
    d.subscribe(() => seen.push(d.version()));
    await Promise.all([d.ensure("fr"), d.ensure("fr")]);
    expect(d.get("fr")?.hi).toBe("Bonjour");
    expect(calls).toBe(1);
    expect(seen).toEqual([1]);
    await d.ensure("en");
    expect(d.version()).toBe(1);
  });

  it("a failed load stays in English and the next ensure tries again", async () => {
    let fail = true;
    const d = lazyDictionaries<{ hi: string }>({}, { fr: async () => { if (fail) throw new Error("offline"); return { hi: "Bonjour" }; } });
    await d.ensure("fr");
    expect(d.get("fr")).toBeUndefined();
    fail = false;
    await d.ensure("fr");
    expect(d.get("fr")?.hi).toBe("Bonjour");
  });
});

describe("the French dictionaries", () => {
  const sets = [
    { name: "core", base: EN as unknown, partial: FR_PARTIAL as unknown, full: FR as unknown, fragments: FR_CORE_FRAGMENTS as Record<string, unknown> },
    { name: "career", base: CAREER_EN as unknown, partial: CAREER_FR_PARTIAL as unknown, full: CAREER_FR as unknown, fragments: FR_CAREER_FRAGMENTS as Record<string, unknown> },
    { name: "player", base: PLAYER_EN as unknown, partial: PLAYER_FR_PARTIAL as unknown, full: PLAYER_FR as unknown, fragments: FR_PLAYER_FRAGMENTS as Record<string, unknown> },
  ];

  for (const s of sets) {
    it(`${s.name}: French never has a key English lacks, and never changes a leaf's kind`, () => {
      // PAGE_TITLES is an open record (tab titles by path; English has none).
      const { PAGE_TITLES: titles, ...rest } = s.partial as Record<string, unknown>;
      if (titles !== undefined) {
        expect(Object.entries(titles as object).filter(([k, v]) => !k.startsWith("/") || typeof v !== "string")).toEqual([]);
      }
      const r = compare(s.base, rest);
      expect(r.extra).toEqual([]);
      expect(r.kind).toEqual([]);
    });

    it(`${s.name}: fragments own disjoint top-level groups`, () => {
      const owner = new Map<string, string>();
      const clashes: string[] = [];
      for (const [file, frag] of Object.entries(s.fragments)) {
        for (const key of Object.keys(frag as object)) {
          if (owner.has(key)) clashes.push(`${key}: ${owner.get(key)} and ${file}`);
          owner.set(key, file);
        }
      }
      expect(clashes).toEqual([]);
    });

    it(`${s.name}: the merged dictionary has every English key with the English kind`, () => {
      const en = leaves(s.base);
      const fr = leaves(s.full);
      const missing = [...en.keys()].filter((k) => !fr.has(k));
      expect(missing).toEqual([]);
      const kinds = [...en].filter(([k, v]) => kindOf(fr.get(k)) !== kindOf(v)).map(([k]) => k);
      expect(kinds).toEqual([]);
    });
  }

  it("every French function prints the values its English twin prints, and never throws where English does not", () => {
    const dropped: string[] = [];
    const throws: string[] = [];
    let checked = 0;
    for (const s of sets) {
      const en = leaves(s.base);
      for (const [path, fr] of leaves(s.partial)) {
        const base = en.get(path);
        if (typeof fr !== "function" || typeof base !== "function") continue;
        const n = Math.max(3, base.length, fr.length);
        const args = Array.from({ length: n }, (_, i) => tokenArg(`Zq${i}`));
        let enText: string;
        try {
          enText = textOf((base as (...a: unknown[]) => unknown)(...args));
        } catch {
          continue; // English itself cannot run on these probes: nothing to compare.
        }
        let frText: string;
        try {
          frText = textOf((fr as (...a: unknown[]) => unknown)(...args));
        } catch (e) {
          throws.push(`${s.name}:${path} (${(e as Error).message})`);
          continue;
        }
        checked++;
        const want = new Set(enText.toLowerCase().match(TOKEN) ?? []);
        const got = new Set(frText.toLowerCase().match(TOKEN) ?? []);
        const lost = [...want].filter((t) => !got.has(t));
        if (lost.length && !PROBE_ALLOWED[`${s.name}:${path}`]) dropped.push(`${s.name}:${path} drops ${lost.join(", ")}`);
      }
    }
    console.log(`[FR probes] ${checked} French functions checked against English`);
    expect(throws).toEqual([]);
    expect(dropped).toEqual([]);
    expect(checked).toBeGreaterThan(0);
  });

  it("every French template string keeps the English {slot} names (filled in later by the engine)", () => {
    const SLOT = /\{([A-Za-z0-9_]+)\}/g;
    const slots = (t: string) => new Set([...t.matchAll(SLOT)].map((m) => m[1]));
    const broken: string[] = [];
    let checked = 0;
    for (const s of sets) {
      const en = leaves(s.base);
      for (const [path, fr] of leaves(s.partial)) {
        const base = en.get(path);
        if (typeof fr !== "string" || typeof base !== "string") continue;
        const want = slots(base);
        if (want.size === 0) continue;
        checked++;
        const got = slots(fr);
        const lost = [...want].filter((x) => !got.has(x));
        const extra = [...got].filter((x) => !want.has(x));
        if (lost.length || extra.length) broken.push(`${s.name}:${path} lost {${lost.join(",")}} extra {${extra.join(",")}}`);
      }
    }
    console.log(`[FR slots] ${checked} French templates checked against English`);
    expect(broken).toEqual([]);
  });

  it("every English top-level group has exactly one tier", () => {
    const tierOf = (tiers: Record<string, readonly string[]>, base: object) => {
      const placed = Object.values(tiers).flat();
      const dupes = placed.filter((k, i) => placed.indexOf(k) !== i);
      const unplaced = Object.keys(base).filter((k) => !placed.includes(k));
      const unknown = placed.filter((k) => !(k in base));
      return { dupes, unplaced, unknown };
    };
    expect(tierOf(FR_CORE_TIERS, EN)).toEqual({ dupes: [], unplaced: [], unknown: [] });
    expect(tierOf(FR_CAREER_TIERS, CAREER_EN)).toEqual({ dupes: [], unplaced: [], unknown: [] });
    expect(tierOf(FR_PLAYER_TIERS, PLAYER_EN)).toEqual({ dupes: [], unplaced: [], unknown: [] });
  });

  it("news beats and sponsor flavours are keyed by real ids", () => {
    const beatIds = new Set(CAREER_BEATS.map((b) => b.id));
    expect(Object.keys(BEATS_FR).filter((id) => !beatIds.has(id))).toEqual([]);
    const brandIds = new Set(SPONSOR_BRANDS.map((b) => b.id));
    expect(Object.keys(SPONSOR_FLAVOR_FR).filter((id) => !brandIds.has(id))).toEqual([]);
  });

  it("no em dash (and no spaced en dash) anywhere in the French files", () => {
    const offenders: string[] = [];
    for (const file of readdirSync(FR_DIR).filter((f) => f.endsWith(".ts"))) {
      readFileSync(resolve(FR_DIR, file), "utf8")
        .split(/\r?\n/)
        .forEach((line, i) => {
          if (line.includes("—") || line.includes(" – ")) offenders.push(`${file}:${i + 1}`);
        });
    }
    expect(offenders).toEqual([]);
  });

  it("no hand-typed no-break spaces in the French files (the loader adds them)", () => {
    const offenders = readdirSync(FR_DIR)
      .filter((f) => f.endsWith(".ts"))
      .filter((f) => /[  ]/.test(readFileSync(resolve(FR_DIR, f), "utf8")));
    expect(offenders).toEqual([]);
  });

  it("coverage report (not a failure)", () => {
    const baseline: Record<string, string> = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, "utf8")) : {};
    const nextBaseline: Record<string, string> = {};
    const lines: string[] = [];
    const detail: string[] = [];
    const report = (label: string, base: Record<string, unknown>, partial: Record<string, unknown>, tiers: Record<string, readonly string[]>, ns: string) => {
      for (const [tier, groups] of Object.entries(tiers)) {
        if (tier === "enOnly") continue;
        let total = 0;
        let done = 0;
        const missing: string[] = [];
        const stale: string[] = [];
        for (const g of groups) {
          const en = leaves(base[g], g);
          const fr = leaves(partial[g] ?? {}, g);
          for (const [path, value] of en) {
            total++;
            if (fr.has(path) && fr.get(path) !== undefined && !(path === g && !(g in partial))) {
              done++;
              const fp = fingerprint(value);
              nextBaseline[`${ns}:${path}`] = fp;
              const was = baseline[`${ns}:${path}`];
              if (was && was !== fp) stale.push(path);
            } else missing.push(path);
          }
        }
        lines.push(`${tier} ${label} ${total ? Math.round((100 * done) / total) : 100}% (${done}/${total}, stale ${stale.length})`);
        if (missing.length) detail.push(`${tier} ${label} missing (${missing.length}):\n  ${missing.join("\n  ")}`);
        if (stale.length) detail.push(`${tier} ${label} stale (${stale.length}):\n  ${stale.join("\n  ")}`);
      }
    };
    report("draft", EN as unknown as Record<string, unknown>, FR_PARTIAL as Record<string, unknown>, FR_CORE_TIERS, "core");
    report("career", CAREER_EN as unknown as Record<string, unknown>, CAREER_FR_PARTIAL as Record<string, unknown>, FR_CAREER_TIERS, "career");
    report("player", PLAYER_EN as unknown as Record<string, unknown>, PLAYER_FR_PARTIAL as Record<string, unknown>, FR_PLAYER_TIERS, "player");
    const beats = CAREER_BEATS.filter((b) => BEATS_FR[b.id]).length;
    const brands = SPONSOR_BRANDS.filter((b) => SPONSOR_FLAVOR_FR[b.id]).length;
    lines.push(`beats ${beats}/${CAREER_BEATS.length}, sponsor flavours ${brands}/${SPONSOR_BRANDS.length}`);
    console.log(`[FR coverage] ${lines.join(" · ")}`);
    if (process.env.FR_REPORT === "1") console.log(detail.join("\n"));
    if (process.env.FR_BASELINE === "1") writeFileSync(BASELINE, `${JSON.stringify(nextBaseline, null, 1)}\n`);
    expect(lines.length).toBeGreaterThan(0);
  });
});
