"use client";

// Pick the organization and review its day-one squad before configuring the manager.

import { useEffect, useMemo, useRef, useState } from "react";
import { CAREER_DIFFICULTY, FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { realOrgChoicesFor, takeoverStartsOf, type RealOrgChoice, type TakeoverStart } from "@/engine/career/orgProfile";
import { orgIssuesOf } from "@/engine/career/mandate";
import { takeoverStartEraFor } from "@/engine/career/era";
import { seasonLabelFor } from "@/engine/career/calendar";
import type { CareerDifficulty, MatchView } from "@/engine/career/types";
import { buildWorldAtTakeover, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { sponsorBrandById } from "@/data/career/sponsors";
import { formatMoney } from "@/lib/format";
import { randomSeed } from "@/lib/rng";
import { cx } from "@/lib/util";
import { linkedOrgOf } from "@/lib/careerEntry";
import { SquadCard } from "@/components/career/hub/SquadBlock";
import { CountrySelect } from "@/components/career/wizard/CountrySelect";
import { DifficultyChoices } from "@/components/career/wizard/DifficultyChoices";
import { CareerSetupSummary } from "@/components/career/wizard/CareerSetupSummary";
import { MATCH_VIEW_DEFAULT, MatchViewChoices } from "@/components/career/MatchViewChoices"; // v2.2.16 the match viewer
import { matchViewPrefs } from "@/store/careerFlow";
import { QUICKSTART_MANAGER_NAMES, regionForCountry } from "@/components/career/wizard/countries";
import { formatDateShort } from "@/components/career/dateText";
import { clubEventNameOf, clubTakeoverStatusOf } from "@/components/career/clubEraUi";
import { moneyGapSentenceOf } from "@/components/career/finances/budgetLines";
import { dealViewOf } from "@/components/career/sponsors/dealView";
import { WhistleIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/Panel";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { useCareerStore } from "@/store/careerStore";
import { useAccountStore } from "@/store/accountStore";
import { takeoverPreviewOf, type TakeoverPreview } from "@/store/takeoverPreview";
import { ArrivalSplash } from "./ArrivalSplash";
import { MANAGER_NAME_MAX, managerNameFor, takeoverInputOf } from "./takeoverInput";
import { MandateDossier } from "@/components/career/board/MandateParts";

const REGIONS: Region[] = ["EU", "NA", "SAM", "MENA", "OCE", "APAC", "SSA"];

export { takeoverInputOf } from "./takeoverInput";

/** v2.2 ORGMODE-2027 (E4): the takeover's era: the default, or the staging build's `?era=N`. */
function startEraOfPage(): number {
  try {
    return takeoverStartEraFor(globalThis.location?.search ?? "");
  } catch {
    return takeoverStartEraFor("");
  }
}

/** v2.1.2 (#313): the organization a search-page link names (`&org=<orgId>`), or null. */
function linkedOrgOfPage(): string | null {
  try {
    return linkedOrgOf(globalThis.location?.search ?? "");
  } catch {
    return null;
  }
}

function initialRegion(): Region {
  try {
    const cc = navigator.language?.split("-")[1]?.toUpperCase();
    return (cc && regionForCountry(cc)) || "EU";
  } catch {
    return "EU";
  }
}

/** The org's most pressing problem on day one (the mandate's first issue), as its title; "" when none. */
function topProblemOf(preview: TakeoverPreview, C: CareerCopy): string {
  const issues = preview.mandate?.issues ?? orgIssuesOf(preview.save);
  const first = issues[0];
  return first ? (C.board.mandate.issue[first.kind] ?? "") : "";
}

// ---------------------------------------------------------------------------
// The list
// ---------------------------------------------------------------------------

/**
 * rc9 ORG-UI third pass (Miguel 27/11: "vamos voltar ... times na esquerda, e os dados na
 * direita"): one compact row per org in one list, no grouping by tier. The mark, the name, its
 * standing as a word (tag) and its problem in one line, the squad's level as the figure. The
 * selected row is the orange hairline; the arrow keys move the pick (a radiogroup).
 */
function OrgRow({ c, era, problem, active, focusable, onPick, onKey, C }: {
  c: RealOrgChoice;
  era: number;
  problem: string | undefined;
  active: boolean;
  focusable: boolean;
  onPick: () => void;
  onKey: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  C: CareerCopy;
}) {
  const P = C.takeover.pick;
  // Club era: the org's 2027 road (a partner and its London seed, or the Open it starts at).
  const club = clubTakeoverStatusOf(era, c.region, c.ref);
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      tabIndex={focusable ? 0 : -1}
      data-ref={c.ref}
      onClick={onPick}
      onKeyDown={onKey}
      className={cx(
        "flex min-h-16 w-full items-center gap-3 border-b border-line px-3 py-2.5 text-left transition-colors last:border-b-0",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-bright",
        active ? "bg-white/[0.04] outline outline-1 -outline-offset-1 outline-orange" : "hover:bg-white/[0.03]",
      )}
    >
      <TeamLogo orgId={c.ref} size="md" />
      <span className="min-w-0 flex-1">
        <span className="display block truncate text-[15px] font-bold leading-tight text-ink">{c.name}</span>
        <span className="mt-1 flex min-w-0 items-center gap-2">
          <Badge tone={c.stature === "elite" ? "orange" : c.stature === "contender" ? "blue" : "neutral"} className="shrink-0 whitespace-nowrap">
            {C.board.stature[c.stature]}
          </Badge>
          {club ? (
            <span className={cx("shrink-0 whitespace-nowrap text-xs font-semibold", club.kind === "partner" ? "text-blue-bright" : "text-sub")}>
              {club.kind === "partner" ? C.clubEra.takeover.partnerTag(club.seed) : C.clubEra.takeover.openTag(club.kind)}
            </span>
          ) : null}
          <span className={cx("min-w-0 truncate text-xs", problem ? "text-sub" : "text-faint")}>{problem === undefined ? "" : problem || P.problemNone}</span>
        </span>
      </span>
      <span className="shrink-0 text-right leading-none">
        <span className="display block text-2xl font-bold tabular-nums text-ink">{Math.round(c.rating)}</span>
        <span className="mt-1 block text-[11px] text-faint">{P.squadLabel}</span>
      </span>
    </button>
  );
}

/**
 * R481: nothing is chosen for the player. Until an org is picked, three of the
 * region's orgs stand for three kinds of career, each with what it asks and
 * its most pressing problem (above the list on a phone, in the file's place on
 * a wide screen). Before this the region's strongest was preselected, and one
 * takeover in five went to it.
 */
function StartCards({ starts, problems, difficulty, onPick, C }: {
  starts: { start: TakeoverStart; org: RealOrgChoice }[];
  problems: Record<string, string>;
  difficulty: CareerDifficulty;
  onPick: (ref: string) => void;
  C: CareerCopy;
}) {
  const S = C.takeover.pick.starts;
  return (
    <section aria-label={S.title}>
      <h3 className="card-title">{S.title}</h3>
      <ul className="mt-3 grid gap-3">
        {starts.map(({ start, org }) => {
          const problem = problems[`${org.ref}|${difficulty}`];
          return (
            <li key={org.ref}>
              <button
                type="button"
                onClick={() => onPick(org.ref)}
                className="panel flex w-full items-center gap-4 p-4 text-left transition-colors hover:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-bright"
              >
                <TeamLogo orgId={org.ref} size="lg" />
                <span className="min-w-0 flex-1">
                  <span className="kicker block">{S.label[start]}</span>
                  <span className="display mt-0.5 block truncate text-lg font-bold leading-tight text-ink">{org.name}</span>
                  <span className="mt-1 block text-sm text-sub">{S.body[start]}</span>
                  {problem ? <span className="mt-1 block text-xs text-faint">{S.problem(problem)}</span> : null}
                </span>
                <span className="shrink-0 text-right leading-none">
                  <span className="display block text-2xl font-bold tabular-nums text-ink">{Math.round(org.rating)}</span>
                  <span className="mt-1 block text-[11px] text-faint">{C.takeover.pick.squadLabel}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------
// The dossier
// ---------------------------------------------------------------------------

/** A figure: the number large, its label quiet under it. */
function Figure({ value, label, tone = "text-ink" }: { value: string; label: string; tone?: string }) {
  return (
    <div className="min-w-0">
      <p className={cx("display truncate text-2xl font-bold leading-none tabular-nums sm:text-[1.75rem]", tone)}>{value}</p>
      <p className="mt-1.5 text-xs text-faint">{label}</p>
    </div>
  );
}

/** One line of the structure: its name, its state on the right. */
function StructureRow({ name, value, quiet }: { name: string; value: string; quiet?: boolean }) {
  return (
    <li className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
      <span className="min-w-0 text-sm text-ink">{name}</span>
      <span className={cx("shrink-0 text-right text-sm tabular-nums", quiet ? "text-faint" : "text-sub")}>{value}</span>
    </li>
  );
}

function Dossier({ c, preview }: { c: RealOrgChoice; preview: TakeoverPreview }) {
  const C = useCareerCopy();
  const copy = useCopy();
  const D = C.takeover.dossier;
  const P = C.takeover.pick;
  const O = C.orgmode.org;
  const [dossierTab, setDossierTab] = useState<"squad" | "mandate">("squad");
  const save = preview.save;
  const ceiling = preview.wageCeiling;
  const over = ceiling !== null && preview.weekWages > ceiling;
  const money = preview.money;
  const org = preview.org;
  const deal = preview.sponsor ? dealViewOf(save) : null;
  const brand = deal ? sponsorBrandById.get(deal.sponsorId) : null;
  const staffed = org ? org.departments.filter((d) => d.staffed) : [];

  return (
    <div className="min-w-0">
      {/* Who: the logo, the name, how big the house is, the one line on its pull. */}
      <div className="flex items-center gap-4">
        {/* rc9 ORG-UI (#270): keyed by org, or an org without art kept the previous org's logo on screen. */}
        <TeamLogo key={c.ref} orgId={c.ref} size="xl" loading="eager" className="max-sm:!h-14 max-sm:!w-14" />
        <div className="min-w-0">
          <h2 className="display text-[1.6rem] font-bold uppercase leading-[1.05] text-ink [overflow-wrap:break-word] sm:text-4xl">{c.name}</h2>
          <p className="mt-2 text-sm text-ink">
            {C.board.stature[c.stature]}
            <span className="text-faint"> · {copy.SETUP.regionNames[c.region]} · {P.rank(c.rank, c.teams)}</span>
          </p>
          <p className="mt-0.5 text-sm text-sub">{P.ask[c.stature]}</p>
          {preview.sense ? <p className="mt-0.5 text-xs text-faint">{C.orgmode.sense.pull(preview.sense.signCap)}</p> : null}
          {c.returningFrom !== undefined && <p className="mt-0.5 text-xs text-faint">{P.returning(seasonLabelFor(c.returningFrom))}</p>}
        </div>
      </div>
      {/* Club era: where this org starts 2027 — a partner's London seed and league seat, or its Open and the date. */}
      {(() => {
        const s = save.clock.seasonIndex;
        const club = clubTakeoverStatusOf(s, c.region, c.ref);
        if (!club) return null;
        const year = seasonLabelFor(s).replace(/^RLCS /, "");
        return (
          <div className={cx("mt-5 rounded-lg border px-3 py-2.5", club.kind === "partner" ? "border-blue/40 bg-blue/10" : "border-line bg-white/[0.03]")}>
            <p className="kicker">{C.clubEra.takeover.kicker(year)}</p>
            <p className="mt-1 text-sm leading-snug text-ink">
              {club.kind === "partner"
                ? C.clubEra.takeover.partnerLine(club.seed, clubEventNameOf(C, { kind: "league", region: c.region }))
                : C.clubEra.takeover.openLine(clubEventNameOf(C, club.ref), formatDateShort(C.dates, club.date))}
            </p>
          </div>
        );
      })()}

      {/* Mobile 2-tab switcher inside Dossier (Squad & Money | Structure & Mandate) to halve mobile scroll */}
      <div role="tablist" aria-label={c.name} className="mt-4 flex border-b border-line sm:hidden">
        {(
          [
            { key: "squad" as const, label: C.nav.squad },
            { key: "mandate" as const, label: C.nav.mandate },
          ]
        ).map((item) => {
          const active = dossierTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDossierTab(item.key)}
              className={cx(
                "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* The roster & money (Tab 1 on mobile, always shown on sm+) */}
      <div className={cx(dossierTab !== "squad" && "max-sm:hidden")}>
      {/* The roster: the game's own squad cards, then the coach as one row. */}
      <h3 className="card-title mt-4 sm:mt-7">{D.squad}</h3>
      <div className="mt-2.5 grid gap-2 sm:mt-3 sm:grid-cols-3 sm:gap-2.5">
        {preview.starters.map((p) => (
          <SquadCard key={p.id} save={save} p={p} C={C} />
        ))}
      </div>
      <div className="mt-2.5 flex min-h-12 items-center gap-3 rounded-xl border border-line px-3 py-2">
        <WhistleIcon className="h-5 w-5 shrink-0 text-sub" />
        {preview.coach ? (
          <span className="flex min-w-0 flex-1 items-center justify-between gap-3">
            <span className="min-w-0">
              <span className="display block truncate text-[15px] font-bold text-ink">{preview.coach.name}</span>
              <span className="block text-xs text-faint">{D.coach}</span>
            </span>
            <span className="display shrink-0 text-xl font-bold leading-none tabular-nums text-ink">
              {Math.round(preview.coach.overall)} <span className="text-[11px] font-semibold text-faint">{C.common.ovr}</span>
            </span>
          </span>
        ) : (
          <span className="text-sm text-sub">{D.noCoach}</span>
        )}
      </div>

      {/* The money: cash and the board's budget as figures, the sentence that relates them, the wages against the ceiling. */}
      <h3 className="card-title mt-5 sm:mt-6">{D.inherit}</h3>
      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 sm:mt-4">
        <Figure value={formatMoney(preview.cash)} label={D.cash} />
        <Figure value={formatMoney(money ? money.budget.amount : (preview.proposed?.budget ?? c.money.grant))} label={D.budget} />
      </div>
      {money ? <p className="mt-3 text-sm leading-snug text-sub">{moneyGapSentenceOf(C, money, (n) => formatMoney(n, { compact: true }))}</p> : null}
      <div className="mt-4 sm:mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-xs text-faint">{D.wages}</span>
          <span className="display text-lg font-bold leading-none tabular-nums text-ink">
            {formatMoney(preview.weekWages)}
            {ceiling !== null ? <span className="ml-2 text-xs font-semibold text-faint">{D.ceiling(formatMoney(ceiling))}</span> : null}
          </span>
        </div>
        {ceiling !== null ? (
          <ProgressBar value={preview.weekWages / ceiling} tone={over ? "orange" : "blue"} className="mt-2 h-1.5" label={D.wages} />
        ) : null}
        {over ? <p className="mt-1 text-xs text-orange-bright">{D.overCeiling}</p> : null}
      </div>
      </div>

      {/* The structure & mandate (Tab 2 on mobile, always shown on sm+) */}
      <div className={cx(dossierTab !== "mandate" && "max-sm:hidden")}>
      {/* The structure in the org's own terms, and the deal in force: rows, a state on the right. */}
      {org ? (
        <div className="mt-4 grid gap-x-8 gap-y-4 sm:mt-6 sm:grid-cols-2 sm:gap-y-5">
          <div className="min-w-0">
            <p className="kicker mb-1">{D.structure}</p>
            <ul className="border-t border-line">
              {org.facilities.map((f) => (
                <StructureRow key={f.id} name={O.name[f.id]} value={f.level > 0 ? O.level(f.level, f.maxLevel) : O.notBuilt} quiet={f.level === 0} />
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <p className="kicker mb-1">{D.departments}</p>
            {staffed.length ? (
              <ul className="border-t border-line">
                {staffed.map((d) => (
                  <StructureRow key={d.id} name={O.name[d.id]} value={O.perWeek(formatMoney(d.weekly, { compact: true }))} />
                ))}
              </ul>
            ) : (
              <p className="border-t border-line py-2 text-sm text-faint">{D.noDepartments}</p>
            )}
          </div>
        </div>
      ) : null}
      {org ? (
        <div className="mt-4 sm:mt-5">
          <p className="kicker mb-1">{D.sponsor}</p>
          {deal ? (
            <div className="flex min-h-11 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-t border-line pt-2">
              <span className="display text-[15px] font-bold text-ink">{brand?.name ?? deal.sponsorId}</span>
              <span className="text-sm tabular-nums text-sub">
                {D.sponsorTerms(formatMoney(deal.weekly, { compact: true }), formatDateShort(C.dates, deal.endsOn))}
              </span>
            </div>
          ) : (
            <p className="border-t border-line pt-2 text-sm text-faint">{D.noSponsor}</p>
          )}
        </div>
      ) : null}

      {/* The board: the demand, the house's problems and the three goals, before the player accepts. */}
      {preview.mandate ? (
        <div className="mt-5 sm:mt-8">
          <MandateDossier m={preview.mandate} C={C} />
          <p className="mt-3 text-xs text-faint">{D.grace(c.graceSeasons)}</p>
        </div>
      ) : (
        <p className="mt-5 text-sm text-sub sm:mt-8">{D.noBoard}</p>
      )}
      </div>

    </div>
  );
}

// ---------------------------------------------------------------------------
// The screen
// ---------------------------------------------------------------------------

export function TakeoverPick({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const C = useCareerCopy();
  const copy = useCopy();
  const P = C.takeover.pick;
  const slots = useCareerStore((s) => s.slots);
  const createCareer = useCareerStore((s) => s.createCareer);
  const [seed] = useState(() => randomSeed());
  const [era] = useState(startEraOfPage);
  const [managerDefault] = useState(() => QUICKSTART_MANAGER_NAMES[Math.floor(Math.random() * QUICKSTART_MANAGER_NAMES.length)]);
  // v2.1.2 (#313): a link from the career landing or a team page opens on its org (its region's tab, its file).
  const [linkedOrg] = useState(linkedOrgOfPage);
  const [homeRegion] = useState<Region>(initialRegion);
  // null until the player picks a tab: the linked org's region, else the one the browser's country suggests.
  const [region, setRegion] = useState<Region | null>(null);
  const [difficulty, setDifficulty] = useState<CareerDifficulty>(CAREER_DIFFICULTY.defaultPreset);
  const [matchView, setMatchView] = useState<MatchView>(MATCH_VIEW_DEFAULT);
  // The org whose file is read on the right (null until the player picks: R481, never the region's strongest).
  const [pick, setPick] = useState<string | null>(linkedOrg);
  // A phone reads the list, then the file as its own step.
  // (A linked org opens on its file: the link already made the choice; Back shows the list.)
  const [phoneStep, setPhoneStep] = useState<"list" | "file">(() => (linkedOrg ? "file" : "list"));
  // The manager's name: the account's name when there is one, else empty (the generated name if left blank).
  const accountName = useAccountStore((s) => s.username);
  // null until the player types: the field shows the account's name (it may arrive after the first render).
  const [typed, setManager] = useState<string | null>(null);
  const manager = typed ?? (accountName ?? "").slice(0, MANAGER_NAME_MAX);
  const listRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const [setup, setSetup] = useState(false);
  const [country, setCountry] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const [arrived, setArrived] = useState(false);
  // The cards' problem lines, read one org per idle slice (key: ref|difficulty).
  const [problems, setProblems] = useState<Record<string, string>>({});

  const world = useMemo(() => computeStars(buildWorldAtTakeover(seed, era), { seasonIndex: era, careerSeed: seed, difficulty: "normal" }), [seed, era]);
  // Only the regions with an organization to take over get a tab (APAC and SSA have none in the first season).
  const regionLists = useMemo(
    () => REGIONS.map((r) => ({ region: r, refs: realOrgChoicesFor(r, { careerSeed: seed, seasonIndex: era, difficulty: "normal", world }).map((c) => c.ref) })),
    [seed, era, world],
  );
  const regions = useMemo(() => regionLists.filter((l) => l.refs.length > 0).map((l) => l.region), [regionLists]);
  const linkedRegion = linkedOrg ? (regionLists.find((l) => l.refs.includes(linkedOrg))?.region ?? null) : null;
  const wanted = region ?? linkedRegion ?? homeRegion;
  const regionShown = regions.includes(wanted) ? wanted : (regions[0] ?? wanted);
  const choices = useMemo(
    () => realOrgChoicesFor(regionShown, { careerSeed: seed, seasonIndex: era, difficulty, world }),
    [regionShown, seed, era, difficulty, world],
  );
  const chosen = choices.find((c) => c.ref === pick) ?? null;
  const starts = useMemo(() => takeoverStartsOf(choices), [choices]);

  // The dossier: the save this org's takeover creates (memoized per org, difficulty and seed).
  const preview = useMemo(
    () => (chosen ? takeoverPreviewOf(takeoverInputOf(chosen, difficulty, managerDefault, era), seed) : null),
    [chosen, difficulty, managerDefault, seed, era],
  );

  // The rows' problem lines: each org's day-one file, one per idle slice so the list never stalls.
  useEffect(() => {
    if (setup) return;
    // The three suggestions first: they are read before the list.
    const todo = [...starts.map((s) => s.org), ...choices].filter((c) => problems[`${c.ref}|${difficulty}`] === undefined);
    if (!todo.length) return;
    const c = todo[0];
    const idle = (globalThis as { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback;
    const run = () => {
      let line = "";
      try {
        line = topProblemOf(takeoverPreviewOf(takeoverInputOf(c, difficulty, managerDefault, era), seed), C);
      } catch {
        line = "";
      }
      setProblems((m) => ({ ...m, [`${c.ref}|${difficulty}`]: line }));
    };
    const id = idle ? idle(run) : window.setTimeout(run, 16);
    return () => {
      const cancel = (globalThis as { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback;
      if (idle && cancel) cancel(id);
      else window.clearTimeout(id);
    };
  }, [choices, starts, problems, difficulty, managerDefault, era, seed, C, setup]);

  const go = () => {
    if (!chosen) return;
    const slot = slots.findIndex((s) => !s);
    if (slot === -1) {
      setFull(true);
      return;
    }
    const input = takeoverInputOf(chosen, difficulty, managerNameFor(manager, managerDefault), era, country ?? chosen.country);
    // v2.2.16: the match view chosen here (the viewer's flag on), over the preset's prefs.
    const viewer = FEATURES.matchViewer && FEATURES.matchdayDecisions;
    createCareer(slot, viewer ? { ...input, prefs: { ...(input.prefs ?? {}), ...matchViewPrefs(matchView) } } : input, seed);
    setArrived(true);
  };

  const choose = (ref: string) => {
    setPick(ref);
    setPhoneStep("file");
    // On a phone the file replaces the list: start it at its top.
    if (globalThis.matchMedia?.("(max-width: 1023px)").matches) topRef.current?.scrollIntoView({ block: "start" });
  };

  /** Arrow keys move the pick inside the list (the radiogroup's own keys). */
  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = choices.findIndex((c) => c.ref === e.currentTarget.dataset.ref);
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step || i < 0) return;
    e.preventDefault();
    const next = choices[(i + step + choices.length) % choices.length];
    setPick(next.ref);
    listRef.current?.querySelector<HTMLButtonElement>(`[data-ref="${CSS.escape(next.ref)}"]`)?.focus();
  };

  const showSetup = () => {
    setSetup(true);
    window.scrollTo({ top: 0 });
  };

  if (setup && chosen) {
    const D = C.takeover.dossier;
    return (
      <div className="mx-auto max-w-5xl px-3 py-4 sm:px-4 sm:py-6">
        <SectionTitle title={P.setupTitle} kicker={seasonLabelFor(era)} />
        {/* v2.3.0: the choices on the left, their summary on the right (the classic Play page's shape). */}
        <div className="mt-4 grid items-start gap-5 sm:mt-5 md:grid-cols-[minmax(0,1fr)_19rem] lg:gap-7">
          <div className="min-w-0 space-y-6">
            <div className="panel grid gap-4 p-4 sm:grid-cols-2">
              <label className="block">
                <span className="kicker mb-2 block">{D.manager}</span>
                <input
                  value={manager}
                  maxLength={MANAGER_NAME_MAX}
                  autoComplete="nickname"
                  onChange={(e) => setManager(e.target.value)}
                  placeholder={managerDefault}
                  className="h-11 w-full rounded-lg border border-line-strong bg-white/5 px-3 text-sm text-ink placeholder:text-faint focus:border-orange/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright"
                />
              </label>
              <div>
                <p className="kicker mb-2">{D.nationality}</p>
                <CountrySelect value={country ?? chosen.country} onChange={setCountry} label={D.nationality} />
              </div>
            </div>
            <section>
              <h2 className="card-title mb-2.5">{D.difficulty}</h2>
              <DifficultyChoices C={C} label={D.difficulty} value={difficulty} onChange={setDifficulty} />
            </section>
            {FEATURES.matchViewer && FEATURES.matchdayDecisions ? (
              <section aria-labelledby="takeover-match-view">
                <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 id="takeover-match-view" className="card-title">
                    {C.matchView.label}
                  </h2>
                  <p className="text-sm text-sub">{C.matchView.kicker}</p>
                </div>
                <MatchViewChoices C={C} label={C.matchView.label} value={matchView} onChange={setMatchView} />
              </section>
            ) : null}
          </div>
          <CareerSetupSummary
            C={C}
            head={
              <div className="flex items-center gap-3">
                <TeamLogo orgId={chosen.ref} size="lg" />
                <div className="min-w-0">
                  <p className="display truncate text-xl font-bold leading-tight text-ink">{chosen.name}</p>
                  <p className="text-sm text-sub">{copy.SETUP.regionNames[chosen.region]} · {C.board.stature[chosen.stature]}</p>
                </div>
              </div>
            }
            difficulty={difficulty}
            matchView={FEATURES.matchViewer && FEATURES.matchdayDecisions ? matchView : null}
            footer={full ? <p className="mt-3 text-sm text-bad">{C.takeover.door.slotsFull}</p> : null}
            action={
              <Button variant="primary" size="lg" full disabled={arrived} onClick={go}>
                {P.goShort}
              </Button>
            }
          />
        </div>
        <div className="action-dock mt-5 flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => { setSetup(false); window.scrollTo({ top: 0 }); }}>{P.back}</Button>
          <Button variant="primary" size="lg" className="md:hidden" disabled={arrived} onClick={go}>{P.goShort}</Button>
        </div>
        {arrived ? <ArrivalSplash onDone={onDone} /> : null}
      </div>
    );
  }

  const action = (
    <Button variant="primary" size="lg" disabled={!chosen} onClick={showSetup} className="max-sm:flex-1">
      {C.common.next}
    </Button>
  );

  return (
    <div ref={topRef} className="mx-auto max-w-6xl scroll-mt-16 px-3 py-4 sm:px-4 sm:py-6">
      <SectionTitle title={P.title} kicker={P.kicker(seasonLabelFor(era))} className={cx(phoneStep === "file" && "max-lg:hidden")} />

      <div className={cx("mt-5 grid grid-cols-1 gap-6 lg:mt-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start lg:gap-8", phoneStep === "file" && "max-lg:mt-0")}>
        {/* ---- The list: the region filter, then the region's orgs as rows (a step of its own on a phone) ---- */}
        <div className={cx("min-w-0", phoneStep === "file" && "max-lg:hidden")}>
          <div className="phone-tabs flex border-b border-line" role="tablist" aria-label={P.regions}>
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={regionShown === r}
                title={copy.SETUP.regionNames[r]}
                onClick={() => {
                  setRegion(r);
                  setPick(null);
                }}
                className={cx(
                  "display -mb-px flex min-h-11 flex-1 items-center justify-center border-b-2 px-1 text-[13px] uppercase tracking-[0.05em] transition-colors",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-bright",
                  regionShown === r ? "border-orange font-bold text-ink" : "border-transparent font-semibold text-sub hover:text-ink",
                )}
              >
                {r}
              </button>
            ))}
          </div>

          {starts.length > 1 ? (
            <div className="mt-4 lg:hidden">
              <StartCards starts={starts} problems={problems} difficulty={difficulty} onPick={choose} C={C} />
              <h3 className="card-title mt-6">{P.allOrgs}</h3>
            </div>
          ) : null}

          <div ref={listRef} className="mt-4" role="radiogroup" aria-label={P.orgs}>
            {choices.length === 0 ? <p className="py-6 text-sm text-sub">{P.empty(seasonLabelFor(era))}</p> : null}
            {choices.length > 0 && choices.length < 4 ? <p className="mb-3 text-xs text-sub">{P.fewOrgs(choices.length)}</p> : null}
            {choices.length ? (
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                {choices.map((c) => (
                  <OrgRow
                    key={c.ref}
                    c={c}
                    era={era}
                    C={C}
                    problem={problems[`${c.ref}|${difficulty}`]}
                    active={c.ref === chosen?.ref}
                    focusable={c.ref === (chosen ?? choices[0]).ref}
                    onPick={() => choose(c.ref)}
                    onKey={onKey}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* ---- The selected org's file, always on the right (the next step on a phone) ---- */}
        <div className={cx("min-w-0", phoneStep === "list" && "max-lg:hidden")}>
          <Button variant="ghost" size="sm" className="mb-2 lg:hidden" onClick={() => setPhoneStep("list")}>
            {P.allOrgs}
          </Button>
          {chosen && preview ? (
            <div className="panel p-4 sm:p-6">
              <Dossier c={chosen} preview={preview} />
            </div>
          ) : starts.length > 1 ? (
            <StartCards starts={starts} problems={problems} difficulty={difficulty} onPick={choose} C={C} />
          ) : (
            <div className="panel p-6 text-sm text-sub">{choices.length === 0 ? P.empty(seasonLabelFor(era)) : P.none}</div>
          )}
          <div className="sticky bottom-0 z-10 mt-4 hidden items-center justify-between gap-3 border-t border-line bg-bg py-3 lg:flex">
            <Button variant="ghost" onClick={onBack}>{P.back}</Button>
            {action}
          </div>
        </div>
      </div>

      {/* The action, docked on the phone's bottom edge (the list step has only the way back). */}
      <div className="action-dock mt-6 flex items-center justify-between gap-3 lg:hidden">
        <Button variant="ghost" onClick={phoneStep === "file" ? () => setPhoneStep("list") : onBack}>
          {P.back}
        </Button>
        {phoneStep === "file" ? action : null}
      </div>

    </div>
  );
}
