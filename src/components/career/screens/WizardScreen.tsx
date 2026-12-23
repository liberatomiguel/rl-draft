"use client";

/**
 * Road to Worlds — founding a club (design doc §6). One question per step; the
 * club as it stands is beside it on its own field, with the one button
 * (`SetupFrame`). All state is local until the final "Found [ORG]" press, which
 * creates the save via careerStore.createCareer with the SAME seed the roster
 * step used, so the created world matches what was shown.
 */

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useEffectEvent, useMemo, useState } from "react";
import { CAREER_DIFFICULTY, CAREER_ECONOMY, FEATURES } from "@/config/balance";
import { TakeoverPick } from "@/components/career/takeover/TakeoverPick";
import { WayInDoor } from "@/components/career/takeover/WayInDoor";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import { lineups, orgById, orgs, playerCardById } from "@/data";
import { startingBudgetFor, weeklyWage, weeklyWageBill } from "@/engine/career/economy";
import type { CareerColors, CareerDifficulty, MatchView } from "@/engine/career/types";
import type { StarterOffer } from "@/engine/career/worldSim";
import type { Region, StatKey } from "@/engine/types";
import { careerDoorOf, wantsQuickStart } from "@/lib/careerEntry";
import { formatMoney } from "@/lib/format";
import { randomSeed } from "@/lib/rng";
import { cx } from "@/lib/util";
import { CAREER_SLOTS } from "@/components/career/careerUi";
import {
  WIZARD_CREST_IDS,
  WIZARD_PATTERN_IDS,
  WIZARD_SYMBOL_IDS,
  composeCrestId,
  CREST_WIZARD_PALETTE,
  CREST_WIZARD_KITS,
  LAYOUT_IDS,
  UserCrest,
} from "@/components/career/UserCrest";
import type { CrestId, LayoutId, PatternId, SymbolId } from "@/components/career/UserCrest";
import { CrestStep } from "@/components/career/wizard/CrestStep";
import { crestContrastOf } from "@/components/career/wizard/crestContrast";
import { baseRarityOf } from "@/engine/cards";
import { AppLink } from "@/components/ui/AppLink";
import { CountryChip } from "@/components/ui/Badge";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { PageTitle } from "@/components/ui/PageTitle";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { useCareerStore } from "@/store/careerStore";
import { founderPotentialBandFor, foundingWageOf, matchViewPrefs, starterOffersForRegion } from "@/store/careerFlow";
import { useMounted } from "@/store/useMounted";
import { CountrySelect } from "@/components/career/wizard/CountrySelect";
import { FoundingSplash } from "@/components/career/wizard/FoundingSplash";
import { DifficultyChoices } from "@/components/career/wizard/DifficultyChoices";
import { BackButton, ChoiceTile, SetupFrame, type SetupFact } from "@/components/career/wizard/SetupFrame";
import { MATCH_VIEW_DEFAULT, MatchViewChoices } from "@/components/career/MatchViewChoices"; // v2.2.16 the match viewer
import { ProDoor } from "@/components/career/pro/ProDoor";
import {
  QUICKSTART_MANAGER_NAMES,
  QUICKSTART_ORG_NAMES,
  countryByCode,
  regionForCountry,
  suggestAbbrev,
} from "@/components/career/wizard/countries";

const TOTAL_STEPS = 6;
const REGION_ORDER: Region[] = ["NA", "EU", "SAM", "MENA", "OCE", "APAC", "SSA"];
const STAT_KEYS: StatKey[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];
// rc.35 (front C, Miguel): Balanced sits in the middle, between the long game and the ready-now.
const ROSTER_KEYS = ["prospects", "balanced", "journeymen"] as const;
type RosterKey = (typeof ROSTER_KEYS)[number];
/** How deep a region's field is, on the three-bar meter of its card (3 = the hard road). */
const REGION_LEVEL: Record<Region, { bars: 1 | 2 | 3; key: "hard" | "mid" | "easy" }> = {
  NA: { bars: 3, key: "hard" },
  EU: { bars: 3, key: "hard" },
  SAM: { bars: 2, key: "mid" },
  MENA: { bars: 2, key: "mid" },
  OCE: { bars: 2, key: "mid" },
  APAC: { bars: 1, key: "easy" },
  SSA: { bars: 1, key: "easy" },
};
/** null = the "None" tile in the pattern picker / randomizer pool. */
const DEFAULT_CREST_COLORS = CREST_WIZARD_KITS.find((k) => k.id === "navy-gold") ?? CREST_WIZARD_KITS[0];
const PATTERN_OPTIONS = [null, ...WIZARD_PATTERN_IDS] as const;

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Region field-strength copy key (design §6: telegraphed difficulty lever). */

/**
 * Notable Season X rivals per region — elite/strong RLCS X lineups first, then
 * the rest of the Season X field for regions without a marquee tier (OCE).
 * Regions with no Season X dataset presence (MENA/APAC/SSA — they join later)
 * show no rivals row: their career worlds open with filler orgs, and listing
 * later-season real orgs would breach the spoiler horizon (design §11).
 */
let rivalsCache: Record<Region, { orgId: string; name: string }[]> | null = null;
function rivalsByRegion(): Record<Region, { orgId: string; name: string }[]> {
  if (rivalsCache) return rivalsCache;
  const map = Object.fromEntries(
    REGION_ORDER.map((r) => [r, [] as { orgId: string; name: string }[]]),
  ) as Record<Region, { orgId: string; name: string }[]>;
  const rating = (l: (typeof lineups)[number]) => l.playerCardIds.reduce((n, id) => n + (playerCardById.get(id)?.overall ?? 0), 0) / l.playerCardIds.length;
  for (const l of lineups.filter((l) => l.seasonId === "rlcs-x").sort((a, b) => rating(b) - rating(a) || a.orgId.localeCompare(b.orgId))) {
    const bucket = map[l.region];
    if (bucket.length < 3 && !bucket.some((b) => b.orgId === l.orgId)) bucket.push({ orgId: l.orgId, name: orgById.get(l.orgId)?.name ?? l.orgId });
  }
  rivalsCache = map;
  return map;
}


export function WizardScreen() {
  const copy = useCopy();
  const C = useCareerCopy();
  const router = useRouter();
  const mounted = useMounted();
  const slots = useCareerStore((s) => s.slots);
  const createCareer = useCareerStore((s) => s.createCareer);

  // The wizard's world seed: kept for the whole session so the roster step's
  // preview and the created world are the SAME world (passed as customSeed).
  const [seed] = useState(() => randomSeed());
  const [step, setStep] = useState(1);

  // Step 1 — identity
  const [orgName, setOrgName] = useState("");
  const [abbrev, setAbbrev] = useState("");
  const [abbrevTouched, setAbbrevTouched] = useState(false);
  const [managerName, setManagerName] = useState("");
  const [country, setCountry] = useState("US");
  // Step 2 — crest & colors & identity buff (crest v2: shape + symbol + pattern; rc.36: + layout)
  const [crestShape, setCrestShape] = useState<CrestId>("shield");
  const [crestSymbol, setCrestSymbol] = useState<SymbolId | null>(null);
  const [crestPattern, setCrestPattern] = useState<PatternId | null>(null);
  const [iconColor, setIconColor] = useState<"primary" | "secondary" | "tertiary">("secondary");
  const [crestLayout, setCrestLayout] = useState<LayoutId>("emblem");
  const [colors, setColors] = useState<CareerColors>({
    primary: DEFAULT_CREST_COLORS.primary,
    secondary: DEFAULT_CREST_COLORS.secondary,
    tertiary: "#f5f7fa",
  });
  const [buffType, setBuffType] = useState<StatKey>("offense");
  /** The composite crestId written to identity ("shape[:symbol[:pattern[:layout]]]"). */
  const crestId = composeCrestId({ shape: crestShape, symbol: crestSymbol, pattern: crestPattern, layout: crestLayout, iconColor });
  // Step 4 — region (step 3 is the identity buff above) (null = derived from country)
  const [regionPick, setRegionPick] = useState<Region | null>(null);
  // Step 5 — starter roster
  const [rosterKey, setRosterKey] = useState<RosterKey>("balanced");
  // Step 6 — the career preset (rc.32, BAL-02: it replaces the Management Style step)
  const [difficulty, setDifficulty] = useState<CareerDifficulty>(CAREER_DIFFICULTY.defaultPreset);
  const [matchView, setMatchView] = useState<MatchView>(MATCH_VIEW_DEFAULT);

  const [slotsFull, setSlotsFull] = useState(false);
  const [founding, setFounding] = useState(false);
  // v2.2 board front: found a club, or take over a real organization (FEATURES.realOrgStart).
  const [door, setDoor] = useState<"found" | "takeover" | null>(FEATURES.realOrgStart ? null : "found");
  // v2.1.2 (#313): the career landing's two buttons open their road directly (`?start=found|takeover`).
  // Read after mount, not while rendering: on a link followed inside the app the router writes the
  // new URL when the screen commits, so a render-time read still saw the landing's (v2.1.3 fix).
  // Until it is read the screen stays blank, so the door screen never flashes first.
  const [linkRead, setLinkRead] = useState(!FEATURES.realOrgStart);
  const readLinkedDoor = useEffectEvent(() => {
    const linked = careerDoorOf(window.location.search);
    if (linked) setDoor(linked);
    setLinkRead(true);
  });
  useEffect(() => {
    const t = window.setTimeout(readLinkedDoor, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Locale-appropriate country default (design §6: defaults from locale).
  // Deferred a tick — reading navigator is an external-system sync, and the
  // set must not run synchronously inside the effect body (React Compiler rule).
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const cc = navigator.language?.split("-")[1]?.toUpperCase();
        if (cc && countryByCode(cc)) setCountry(cc);
      } catch {
        /* keep the default */
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const nameTrim = orgName.trim();
  const nameLenOk = nameTrim.length >= 2 && nameTrim.length <= 18;
  const nameTaken = orgs.some((o) => o.name.toLowerCase() === nameTrim.toLowerCase());
  const abbrevOk = /^[A-Z0-9]{2,4}$/.test(abbrev);
  const managerOk = managerName.trim().length >= 2;
  const step1Ok = nameLenOk && !nameTaken && abbrevOk && managerOk;

  const region: Region = regionPick ?? regionForCountry(country) ?? "EU";
  const offers = useMemo(() => starterOffersForRegion(region, seed), [region, seed]);
  /** Each founder's per-split wage (the founding deal the flow writes — rc.35: foundingWageOf). */
  const salariesOf = useCallback(
    (offer: StarterOffer, full = false) => offer.players.map((p) => foundingWageOf(p, difficulty, seed, full)),
    [difficulty, seed],
  );
  const wageBillOf = useCallback(
    (offer: StarterOffer) => salariesOf(offer).reduce((sum, w) => sum + w, 0),
    [salariesOf],
  );
  /** rc.34 (BAL-05): the start budget scales with the roster's wage bill (startingBudgetFor, the flow's rule). */
  const budgetOf = useCallback(
    (offer: StarterOffer | undefined) =>
      offer
        ? startingBudgetFor(difficulty, weeklyWageBill(salariesOf(offer, true), null))
        : CAREER_ECONOMY.startingBudget[difficulty],
    [difficulty, salariesOf],
  );

  /** Randomize every crest layer + a legibility-checked color pair (step 2 + quick start). */
  const randomizeCrest = () => {
    setCrestShape(pickRandom(WIZARD_CREST_IDS));
    setCrestSymbol(pickRandom(WIZARD_SYMBOL_IDS));
    setCrestPattern(pickRandom(PATTERN_OPTIONS));
    setCrestLayout(pickRandom(LAYOUT_IDS));
    // rc.36 (UX-04): a random pair the contrast guard is happy with (a few re-rolls at most).
    let pair: CareerColors = { primary: DEFAULT_CREST_COLORS.primary, secondary: DEFAULT_CREST_COLORS.secondary };
    for (let i = 0; i < 12; i++) {
      const primaryIdx = Math.floor(Math.random() * CREST_WIZARD_PALETTE.length);
      const secondaryIdx = (primaryIdx + 1 + Math.floor(Math.random() * (CREST_WIZARD_PALETTE.length - 1))) % CREST_WIZARD_PALETTE.length;
      pair = { primary: CREST_WIZARD_PALETTE[primaryIdx].hex, secondary: CREST_WIZARD_PALETTE[secondaryIdx].hex };
      const guard = crestContrastOf(pair);
      if (guard.pairOk && guard.cardOk) break;
    }
    setColors(pair);
  };

  const quickStart = () => {
    const taken = new Set(orgs.map((o) => o.name.toLowerCase()));
    const free = QUICKSTART_ORG_NAMES.filter((n) => !taken.has(n.toLowerCase()));
    const name = pickRandom(free.length ? free : QUICKSTART_ORG_NAMES);
    setOrgName(name);
    setAbbrev(suggestAbbrev(name));
    setAbbrevTouched(false);
    if (managerName.trim().length < 2) setManagerName(pickRandom(QUICKSTART_MANAGER_NAMES));
    randomizeCrest();
    setBuffType(pickRandom(STAT_KEYS));
    setRosterKey("balanced");
    setDifficulty(CAREER_DIFFICULTY.defaultPreset);
    setStep(TOTAL_STEPS);
    // rc.6 (UI-A): a linked quick start goes through the door to the founding road.
    setDoor("found");
  };

  // v2.0.33: the search pages link here with ?start=quick (through CareerShell):
  // run the Quick start once, as if its button had been pressed. Deferred a tick
  // like the country default above, so the set calls are not in the effect body.
  const runLinkedQuickStart = useEffectEvent(() => quickStart());
  useEffect(() => {
    if (!wantsQuickStart(window.location.search)) return;
    const t = window.setTimeout(runLinkedQuickStart, 0);
    return () => window.clearTimeout(t);
  }, []);

  const found = () => {
    const slot = slots.findIndex((s) => !s);
    if (slot === -1) {
      setSlotsFull(true);
      return;
    }
    createCareer(
      slot,
      {
        identity: {
          orgName: nameTrim,
          abbrev,
          managerName: managerName.trim(),
          country,
          region,
          crestId,
          colors,
          buffType,
        },
        difficulty,
        rosterKey,
        ...(FEATURES.matchViewer && FEATURES.matchdayDecisions ? { prefs: matchViewPrefs(matchView) } : {}),
      },
      seed,
    );
    setFounding(true);
  };

  const onFounded = useCallback(() => router.push("/career"), [router]);

  if (!mounted || !linkRead) return <div className="min-h-[60vh]" />;
  if (door === null) return <WayInDoor onPick={setDoor} slotsFull={slots.every(Boolean)} />;
  if (door === "takeover") return <TakeoverPick onBack={() => setDoor(null)} onDone={onFounded} />;

  const rivals = rivalsByRegion();
  const viewer = FEATURES.matchViewer && FEATURES.matchdayDecisions;
  const rosterNames: Record<RosterKey, string> = { prospects: C.wizard.rosterProspects, balanced: C.wizard.rosterBalanced, journeymen: C.wizard.rosterJourneymen };
  const offer = offers.find((o) => o.key === rosterKey);
  const last = step === TOTAL_STEPS;
  const goTo = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0 });
  };
  const back = () => {
    if (step > 1) goTo(step - 1);
    // rc.6 (UI-A): step 1 goes back to the door.
    else if (FEATURES.realOrgStart) setDoor(null);
    else router.push("/career/saves");
  };
  const titles = [C.wizard.identityTitle, C.wizard.crestTitle, C.wizard.identityBuff, C.wizard.regionTitle, C.wizard.rosterTitle, C.wizard.finalTitle];
  const hints: (string | null)[] = [null, null, C.wizard.identityBuffHint, C.wizard.regionNote, null, null];
  const hint = hints[step - 1];
  // The club so far: what the steps up to this one settled.
  const facts: SetupFact[] = [
    { label: C.wizard.manager, value: <span className="inline-flex items-center gap-2"><CountryChip code={country} />{managerName.trim()}</span> },
    ...(step >= 3 ? [{ label: C.wizard.identityBuff, value: copy.STAT_LABELS[buffType] }] : []),
    ...(step >= 4 ? [{ label: C.wizard.regionTitle, value: copy.SETUP.regionNames[region] }] : []),
    ...(step >= 5
      ? [
          ...(offer ? [{ label: C.wizard.wageBill, value: C.squad.perWeek(formatMoney(weeklyWage(wageBillOf(offer)), { compact: true })) }] : []),
          { label: C.wizard.startBudget, value: formatMoney(budgetOf(offer), { compact: true }) },
        ]
      : []),
  ];

  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <div className="flex items-center justify-between gap-4">
        <BackButton onClick={back} label={C.common.back} />
        {/* The steps: a finished one goes back to it. */}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-1">
          {titles.map((title, i) => {
            const n = i + 1;
            return (
              <button
                key={title}
                type="button"
                disabled={n >= step}
                onClick={() => goTo(n)}
                aria-label={`${C.wizard.step(n, TOTAL_STEPS)}: ${title}`}
                aria-current={n === step ? "step" : undefined}
                className="group flex h-11 !min-w-0 max-w-10 flex-1 items-center disabled:cursor-default"
              >
                <span className={cx("h-1 w-full rounded-sm transition-colors", n === step ? "bg-ink" : n < step ? "bg-white/40 group-hover:bg-white/70" : "bg-white/12")} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <PageTitle title={titles[step - 1]} className="!mb-3 sm:!mb-5" />
          {hint ? <span className="mb-3 inline-flex sm:mb-5"><Hint label={titles[step - 1]}>{hint}</Hint></span> : null}
        </div>
        {step === 1 ? (
          <Button variant="secondary" size="sm" className="shrink-0 whitespace-nowrap" onClick={quickStart} title={C.wizard.quickStartHint}>{C.wizard.quickStart}</Button>
        ) : null}
      </div>

      {/* v2.2 Pro (R150): the player career's door, on the first step only; not when the takeover's door is on. */}
      {step === 1 && !FEATURES.realOrgStart ? <ProDoor compact /> : null}

      <SetupFrame
        identity={{ crestId, colors, abbrev: abbrev || "ORG" }}
        name={nameTrim}
        namePending={C.wizard.orgName}
        facts={facts}
        action={
          last
            ? { label: C.wizard.found(nameTrim), run: found, disabled: !step1Ok || founding }
            : { label: C.common.next, run: () => goTo(step + 1), disabled: step === 1 && !step1Ok }
        }
      >
        <div key={step} className="rise-in">
          {step === 1 ? (
            <div className="panel grid gap-x-5 gap-y-4 p-4 sm:grid-cols-2 sm:p-6">
              <Field label={C.wizard.orgName} error={nameTrim.length > 0 && !nameLenOk ? C.wizard.orgNameLength : nameTaken ? C.wizard.orgNameTaken : undefined}>
                <input
                  value={orgName}
                  onChange={(e) => {
                    setOrgName(e.target.value);
                    if (!abbrevTouched) setAbbrev(suggestAbbrev(e.target.value));
                  }}
                  maxLength={18}
                  placeholder={C.wizard.orgNamePlaceholder}
                  aria-label={C.wizard.orgName}
                  className={inputCls}
                />
              </Field>
              <Field label={C.wizard.abbrev} error={abbrev.length > 0 && !abbrevOk ? C.wizard.abbrevHint : undefined}>
                <input
                  value={abbrev}
                  onChange={(e) => {
                    const next = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
                    setAbbrev(next);
                    setAbbrevTouched(next.length > 0);
                    if (next.length === 0) setAbbrev(suggestAbbrev(orgName));
                  }}
                  maxLength={4}
                  aria-label={C.wizard.abbrev}
                  className={inputCls}
                />
              </Field>
              <Field label={C.wizard.managerName}>
                <input
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  maxLength={24}
                  placeholder={C.wizard.managerNamePlaceholder}
                  aria-label={C.wizard.managerName}
                  className={inputCls}
                />
              </Field>
              <Field label={C.wizard.country}>
                <CountrySelect value={country} onChange={setCountry} label={C.wizard.country} />
              </Field>
            </div>
          ) : null}

          {step === 2 ? (
            <CrestStep
              C={C}
              abbrev={abbrev}
              pick={{ shape: crestShape, symbol: crestSymbol, pattern: crestPattern, layout: crestLayout, iconColor }}
              onPick={(next) => {
                if (next.shape !== undefined) setCrestShape(next.shape);
                if (next.symbol !== undefined) setCrestSymbol(next.symbol);
                if (next.pattern !== undefined) setCrestPattern(next.pattern);
                if (next.layout !== undefined) setCrestLayout(next.layout);
                if (next.iconColor !== undefined) setIconColor(next.iconColor);
              }}
              colors={colors}
              onColors={setColors}
              onRandomize={randomizeCrest}
            />
          ) : null}

          {step === 3 ? (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3" role="radiogroup" aria-label={C.wizard.identityBuff}>
                {STAT_KEYS.map((key) => (
                  <ChoiceTile key={key} active={buffType === key} onPick={() => setBuffType(key)} className="flex min-h-20 items-end sm:min-h-28">
                    <span className="display text-lg font-bold leading-tight text-ink sm:text-2xl">{copy.STAT_LABELS[key]}</span>
                  </ChoiceTile>
                ))}
              </div>
              <p className="mt-4 text-[15px] leading-snug text-sub" role="status">{C.wizard.playstyleHelp[buffType]}</p>
            </>
          ) : null}

          {step === 4 ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3" role="radiogroup" aria-label={C.wizard.regionTitle}>
              {REGION_ORDER.map((r) => (
                <ChoiceTile key={r} active={region === r} onPick={() => setRegionPick(r)} className="flex flex-col gap-3">
                  <span className="flex w-full items-center justify-between gap-3">
                    <span className="display truncate text-xl font-bold leading-none text-ink">{copy.SETUP.regionNames[r]}</span>
                    <span className="flex shrink-0 gap-1">
                      {rivals[r].map((rv) => <TeamLogo key={rv.orgId} orgId={rv.orgId} seasonId="rlcs-x" size="sm" />)}
                    </span>
                  </span>
                  <span className="flex w-full items-center justify-between gap-3 text-sm text-sub">
                    <span className="flex items-center gap-2">
                      <span className="flex gap-0.5" aria-hidden>
                        {[1, 2, 3].map((n) => <span key={n} className={cx("h-1.5 w-4 rounded-sm", n <= REGION_LEVEL[r].bars ? "bg-ink" : "bg-white/15")} />)}
                      </span>
                      {C.wizard.regionLevels[REGION_LEVEL[r].key]}
                    </span>
                    <span>{C.wizard.regionSlots(CAREER_SLOTS.worlds[r])}</span>
                  </span>
                </ChoiceTile>
              ))}
            </div>
          ) : null}

          {step === 5 ? (
            <>
              <div className="grid grid-cols-3 gap-2 sm:gap-3" role="radiogroup" aria-label={C.wizard.rosterTitle}>
                {ROSTER_KEYS.map((key) => {
                  const o = offers.find((x) => x.key === key);
                  if (!o) return null;
                  return (
                    <ChoiceTile key={key} active={rosterKey === key} onPick={() => setRosterKey(key)} className="flex flex-col gap-1 max-sm:px-2.5 max-sm:py-3">
                      <span className="display truncate text-[15px] font-bold leading-tight text-ink max-[359px]:text-[13px] sm:text-xl">{rosterNames[key]}</span>
                      <span className="text-sm text-sub">
                        <span className="font-bold tabular-nums text-ink">{Math.round(o.players.reduce((n, p) => n + p.overall, 0) / o.players.length)}</span> {C.wizard.avgOverall}
                      </span>
                    </ChoiceTile>
                  );
                })}
              </div>
              {offer ? (
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                  {offer.players.map((p) => {
                    // DEV-04: the band HQ shows once the career exists (never one centred on the truth).
                    const band = founderPotentialBandFor(p, seed);
                    const ovr = Math.round(p.overall);
                    return (
                      <div key={p.id} className={cx("card-frame flex min-w-0 items-start gap-3 p-3", `card-${baseRarityOf(ovr)}`)}>
                        <span className="relative w-8 shrink-0 text-center">
                          <span className={cx("display block text-2xl font-bold leading-none tabular-nums", ovr >= 90 ? "text-blue-bright" : ovr >= 80 ? "text-amber-200" : "text-ink")}>{ovr}</span>
                          <span className="mt-1 block text-[11px] leading-none text-faint">{C.common.ovr}</span>
                        </span>
                        <span className="relative min-w-0 flex-1">
                          <span className="flex items-center gap-1.5">
                            <span className="truncate text-[15px] font-semibold leading-tight text-ink">{p.name}</span>
                            <UserCrest crestId={crestId} colors={colors} abbrev={abbrev} size="xs" className="ml-auto shrink-0" />
                          </span>
                          <span className="mt-1 block truncate text-[13px] text-sub">{C.player.archetype[p.archetype]}</span>
                        </span>
                        <span className="relative text-[13px] leading-snug text-sub">{C.player.age(p.age)}</span>
                        <span className="relative mt-2 text-[13px] font-semibold leading-snug tabular-nums text-ink">
                          {band.min === band.max ? C.player.potExact(band.max) : C.player.potBand(band.min, band.max)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </>
          ) : null}

          {step === 6 ? (
            <>
              <DifficultyChoices C={C} label={C.wizard.finalTitle} value={difficulty} onChange={setDifficulty} />
              {viewer ? (
                <section className="mt-7" aria-labelledby="wizard-match-view">
                  <h2 id="wizard-match-view" className="section-title mb-3">{C.matchView.label}</h2>
                  <MatchViewChoices C={C} label={C.matchView.label} value={matchView} onChange={setMatchView} />
                </section>
              ) : null}
              {slotsFull ? (
                <AppLink href="/career/saves" className="row-link panel mt-5 px-4 py-3">
                  <span className="text-[15px] text-bad">{C.saves.slotsFull}</span>
                  <ChevronRightIcon className="row-chevron size-4" />
                </AppLink>
              ) : null}
            </>
          ) : null}
        </div>
      </SetupFrame>

      {founding ? (
        <FoundingSplash
          orgName={nameTrim}
          abbrev={abbrev}
          crestId={crestId}
          colors={colors}
          establishedLabel={C.wizard.founded}
          onDone={onFounded}
        />
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Local presentational bits
// ---------------------------------------------------------------------------

const inputCls =
  "h-11 w-full rounded-lg bg-white/[0.07] px-3 text-base text-ink placeholder:text-faint transition-colors focus:bg-white/[0.1] sm:text-[15px]";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-sm font-semibold text-ink">{label}</p>
      {children}
      {error ? <p className="mt-1.5 text-sm text-bad">{error}</p> : null}
    </div>
  );
}
