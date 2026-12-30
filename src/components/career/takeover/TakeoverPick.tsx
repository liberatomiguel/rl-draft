"use client";

// Taking over a real organization: pick it from its region's grid, read what
// you inherit beside it, then the manager and the difficulty (the same frame
// as founding a club, `SetupFrame`).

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
import { formatMoney } from "@/lib/format";
import { randomSeed } from "@/lib/rng";
import { cx } from "@/lib/util";
import { linkedOrgOf } from "@/lib/careerEntry";
import { useUrlState } from "@/lib/urlState";
import { objectiveText } from "@/components/career/board/briefLines";
import { moneyGoalText, squadGoalText } from "@/components/career/board/MandateParts";
import { ClubField } from "@/components/career/ClubField";
import { clubEventNameOf, clubTakeoverStatusOf } from "@/components/career/clubEraUi";
import { formatDateShort } from "@/components/career/dateText";
import { SquadCard } from "@/components/career/hub/SquadBlock";
import { MATCH_VIEW_DEFAULT, MatchViewChoices } from "@/components/career/MatchViewChoices"; // v2.2.16 the match viewer
import { CountrySelect } from "@/components/career/wizard/CountrySelect";
import { QUICKSTART_MANAGER_NAMES, regionForCountry } from "@/components/career/wizard/countries";
import { DifficultyChoices } from "@/components/career/wizard/DifficultyChoices";
import { BackButton, ChoiceTile, MarkPlate, SetupFrame } from "@/components/career/wizard/SetupFrame";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { Tabs } from "@/components/ui/Tabs";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { useAccountStore } from "@/store/accountStore";
import { matchViewPrefs } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { takeoverPreviewOf, type TakeoverPreview } from "@/store/takeoverPreview";
import { ArrivalSplash } from "./ArrivalSplash";
import { MANAGER_NAME_MAX, managerNameFor, takeoverInputOf } from "./takeoverInput";
import { freePlace } from "@/lib/homeCareers";
import type { StoryId } from "@/config/sagas";
import { storyRegions } from "@/engine/sagas";
import { SagaStartScreen } from "@/components/saga/SagaStartScreen";
import { useSagaStart } from "@/components/saga/useSagaStart";

/** The orgs a region opens on (the strongest first); the rest behind "Show more". */
const FIRST_ORGS = 10;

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

/** The money lines of the club's field: cash, the season's budget, the wages. */
function moneyFactsOf(C: CareerCopy, c: RealOrgChoice, preview: TakeoverPreview) {
  const D = C.takeover.dossier;
  return [
    { label: D.cash, value: formatMoney(preview.cash, { compact: true }) },
    { label: D.budget, value: formatMoney(preview.money ? preview.money.budget.amount : (preview.proposed?.budget ?? c.money.grant), { compact: true }) },
    { label: D.wages, value: formatMoney(preview.weekWages, { compact: true }) },
  ];
}

/** What is wrong with the house on day one, the most pressing first. */
function problemsOf(C: CareerCopy, preview: TakeoverPreview): string[] {
  return (preview.mandate?.issues ?? orgIssuesOf(preview.save)).map((i) => C.board.mandate.issue[i.kind]).filter(Boolean);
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
      <h2 className="section-title">{S.title}</h2>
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

/** What the player inherits: the club on its field with the one action, the three starters, the coach, the board's goals. */
function Dossier({ c, preview, onChoose }: { c: RealOrgChoice; preview: TakeoverPreview; onChoose: () => void }) {
  const C = useCareerCopy();
  const D = C.takeover.dossier;
  const P = C.takeover.pick;
  const save = preview.save;
  const over = preview.wageCeiling !== null && preview.weekWages > preview.wageCeiling;
  // Club era: where this org starts 2027 (a partner's London seed and league seat, or its Open and the date).
  const club = clubTakeoverStatusOf(save.clock.seasonIndex, c.region, c.ref);
  const m = preview.mandate;
  const goals = m ? [objectiveText(C, m.classification.objective), moneyGoalText(C, m.money), squadGoalText(C, m.squad)] : [];

  // What is wrong with the house on day one: the thing that sets this job apart from the next.
  const issues = problemsOf(C, preview).slice(0, 3);

  return (
    <div className="min-w-0">
      <ClubField identity={save.identity} markClassName="-right-10 -top-10 size-56 sm:-right-6 sm:-top-16 sm:size-[24rem]">
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-4">
            <MarkPlate identity={save.identity} className="size-20 sm:size-28" markClassName="max-sm:!size-14" />
            <div className="min-w-0">
              <h2 className="display text-[1.75rem] font-bold uppercase leading-none [overflow-wrap:anywhere] sm:text-[2.75rem]">{c.name}</h2>
              <p className="mt-2 text-[15px] font-semibold">{P.rank(c.rank, c.teams)}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mt-8">
            <dl className="grid min-w-0 grid-cols-3 gap-x-4 max-sm:w-full sm:gap-x-8">
              {moneyFactsOf(C, c, preview).map((f) => (
                <div key={f.label} className="flex min-w-0 flex-col-reverse justify-end gap-1.5">
                  <dt className="text-[13px] leading-tight">{f.label}</dt>
                  <dd className="display text-2xl font-bold leading-none tabular-nums sm:text-[2rem]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" className="club-button max-sm:w-full" onClick={onChoose}>{P.choose(c.name)}</button>
          </div>
        </div>
      </ClubField>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
        {preview.starters.map((p) => <SquadCard key={p.id} save={save} p={p} C={C} />)}
      </div>

      <dl className="mt-4 space-y-2 px-1 text-[15px] leading-snug">
        <Line label={D.coach}>{preview.coach ? `${preview.coach.name}, ${Math.round(preview.coach.overall)} ${C.common.ovr}` : D.noCoach}</Line>
        {issues.length ? (
          <Line label={P.toFix}>
            <ul className="space-y-1">{issues.map((i) => <li key={i}>{i}</li>)}</ul>
          </Line>
        ) : null}
        {over ? <Line label={D.wages}><span className="text-orange-bright">{D.overCeiling}</span></Line> : null}
        {club ? (
          <Line label={C.clubEra.takeover.kicker(seasonLabelFor(save.clock.seasonIndex).replace(/^RLCS /, ""))}>
            {club.kind === "partner"
              ? C.clubEra.takeover.partnerLine(club.seed, clubEventNameOf(C, { kind: "league", region: c.region }))
              : C.clubEra.takeover.openLine(clubEventNameOf(C, club.ref), formatDateShort(C.dates, club.date))}
          </Line>
        ) : null}
        {goals.length ? (
          <Line label={P.goals}>
            <ul className="space-y-1">{goals.map((g) => <li key={g}>{g}</li>)}</ul>
          </Line>
        ) : null}
      </dl>
    </div>
  );
}

function Line({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
      <dt className="text-sub">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The screen
// ---------------------------------------------------------------------------

/** Its three are signed to a champion's level already: no story in winning with them. */
const HIDDEN: readonly StoryId[] = ["sameThree"];

export function TakeoverPick({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const C = useCareerCopy();
  const copy = useCopy();
  const P = C.takeover.pick;
  const slots = useCareerStore((s) => s.slots);
  const createCareer = useCareerStore((s) => s.createCareer);
  const [seed] = useState(() => randomSeed());
  const [era] = useState(startEraOfPage);
  const start = useSagaStart("manager", seed, HIDDEN);
  const [started, setStarted] = useState(false);
  const saga = start.ask ? start.draft : undefined;
  const allowed = storyRegions(saga?.story);
  const [managerDefault] = useState(() => QUICKSTART_MANAGER_NAMES[Math.floor(Math.random() * QUICKSTART_MANAGER_NAMES.length)]);
  // v2.1.2 (#313): a link from the career landing or a team page opens on its org (its region's tab, its file).
  const [linkedOrg] = useState(linkedOrgOfPage);
  const [homeRegion] = useState<Region>(initialRegion);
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
  const [showAll, setShowAll] = useState(false);
  const [setup, setSetup] = useState(false);
  const [country, setCountry] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const [arrived, setArrived] = useState(false);

  const world = useMemo(() => computeStars(buildWorldAtTakeover(seed, era), { seasonIndex: era, careerSeed: seed, difficulty: "normal" }), [seed, era]);
  // Only the regions with an organization to take over get a tab (APAC and SSA have none in the first season).
  const regionLists = useMemo(
    () => REGIONS.map((r) => ({ region: r, refs: realOrgChoicesFor(r, { careerSeed: seed, seasonIndex: era, difficulty: "normal", world }).map((c) => c.ref) })),
    [seed, era, world],
  );
  const regions = useMemo(() => regionLists.filter((l) => l.refs.length > 0 && (!allowed || allowed.includes(l.region))).map((l) => l.region), [regionLists, allowed]);
  const linkedRegion = linkedOrg ? (regionLists.find((l) => l.refs.includes(linkedOrg))?.region ?? null) : null;
  // Until the player picks a tab: the linked org's region, else the one the browser's country suggests.
  const suggested = linkedRegion ?? homeRegion;
  const [regionShown, setRegion] = useUrlState<Region>("region", regions, regions.includes(suggested) ? suggested : (regions[0] ?? suggested));
  const choices = useMemo(
    () => realOrgChoicesFor(regionShown, { careerSeed: seed, seasonIndex: era, difficulty, world }),
    [regionShown, seed, era, difficulty, world],
  );
  const chosen = choices.find((c) => c.ref === pick) ?? null;
  const starts = useMemo(() => takeoverStartsOf(choices), [choices]);

  // The dossier: the save this org's takeover creates (memoized per org, difficulty and seed).
  const preview = useMemo(
    () => (chosen ? takeoverPreviewOf({ ...takeoverInputOf(chosen, difficulty, managerDefault, era), ...(saga ? { saga } : {}) }, seed) : null),
    [chosen, difficulty, managerDefault, seed, era, saga],
  );

  // The three suggestions' first problem: a day-one file each, one per idle slice.
  const [problems, setProblems] = useState<Record<string, string>>({});
  useEffect(() => {
    if (setup || chosen) return;
    const c = starts.map((x) => x.org).find((o) => problems[`${o.ref}|${difficulty}`] === undefined);
    if (!c) return;
    const run = () => {
      let line = "";
      try {
        line = problemsOf(C, takeoverPreviewOf(takeoverInputOf(c, difficulty, managerDefault, era), seed))[0] ?? "";
      } catch {
        line = "";
      }
      setProblems((m) => ({ ...m, [`${c.ref}|${difficulty}`]: line }));
    };
    const id = window.setTimeout(run, 16);
    return () => window.clearTimeout(id);
  }, [starts, chosen, problems, difficulty, managerDefault, era, seed, C, setup]);

  const go = () => {
    if (!chosen) return;
    const slot = freePlace(slots);
    if (slot === -1) {
      setFull(true);
      return;
    }
    const input = { ...takeoverInputOf(chosen, difficulty, managerNameFor(manager, managerDefault), era, country ?? chosen.country), ...(saga ? { saga } : {}) };
    // v2.2.16: the match view chosen here (the viewer's flag on), over the preset's prefs.
    const viewer = FEATURES.matchViewer && FEATURES.matchdayDecisions;
    createCareer(slot, viewer ? { ...input, prefs: { ...(input.prefs ?? {}), ...matchViewPrefs(matchView) } } : input, seed);
    setArrived(true);
  };

  const choose = (ref: string) => {
    setPick(ref);
    setPhoneStep("file");
    // On a phone the file replaces the list: start it at its top.
    if (globalThis.matchMedia?.("(max-width: 1023px)").matches) window.scrollTo({ top: 0 });
  };

  // A linked org further down the list opens it whole.
  const open = showAll || choices.findIndex((c) => c.ref === chosen?.ref) >= FIRST_ORGS;
  const shown = open ? choices : choices.slice(0, FIRST_ORGS);

  /** Arrow keys move the pick inside the list (the radiogroup's own keys). */
  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = shown.findIndex((c) => c.ref === e.currentTarget.dataset.ref);
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step || i < 0) return;
    e.preventDefault();
    const next = shown[(i + step + shown.length) % shown.length];
    setPick(next.ref);
    listRef.current?.querySelector<HTMLButtonElement>(`[data-ref="${CSS.escape(next.ref)}"]`)?.focus();
  };

  const showSetup = () => {
    setSetup(true);
    window.scrollTo({ top: 0 });
  };

  const openStart = (on: boolean) => {
    setStarted(!on);
    window.scrollTo({ top: 0 });
  };
  if (start.ask && !started) return <SagaStartScreen mode="manager" start={start} back={P.back} onBack={onBack} onNext={() => openStart(false)} />;

  if (setup && chosen && preview) {
    const D = C.takeover.dossier;
    return (
      <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
        <BackButton onClick={() => { setSetup(false); window.scrollTo({ top: 0 }); }} label={P.back} />
        <PageTitle title={P.setupTitle} className="!mb-3 sm:!mb-5" />
        <SetupFrame
          identity={preview.save.identity}
          name={chosen.name}
          facts={[
            { label: C.wizard.manager, value: <span className="inline-flex items-center gap-2"><CountryChip code={country ?? chosen.country} />{managerNameFor(manager, managerDefault)}</span> },
            ...moneyFactsOf(C, chosen, preview),
          ]}
          action={{ label: P.goShort, run: go, disabled: arrived }}
        >
          <div className="space-y-7">
            <div className="panel grid gap-x-5 gap-y-4 p-4 sm:grid-cols-2 sm:p-6">
              <label className="block min-w-0">
                <span className="mb-1.5 block text-sm font-semibold text-ink">{D.manager}</span>
                <input
                  value={manager}
                  maxLength={MANAGER_NAME_MAX}
                  autoComplete="nickname"
                  onChange={(e) => setManager(e.target.value)}
                  placeholder={managerDefault}
                  className="h-11 w-full rounded-lg bg-white/[0.07] px-3 text-base text-ink placeholder:text-faint transition-colors focus:bg-white/[0.1] sm:text-[15px]"
                />
              </label>
              <div className="min-w-0">
                <p className="mb-1.5 text-sm font-semibold text-ink">{D.nationality}</p>
                <CountrySelect value={country ?? chosen.country} onChange={setCountry} label={D.nationality} />
              </div>
            </div>
            <section>
              <h2 className="section-title mb-3">{D.difficulty}</h2>
              <DifficultyChoices C={C} label={D.difficulty} value={difficulty} onChange={setDifficulty} />
            </section>
            {FEATURES.matchViewer && FEATURES.matchdayDecisions ? (
              <section aria-labelledby="takeover-match-view">
                <h2 id="takeover-match-view" className="section-title mb-3">{C.matchView.label}</h2>
                <MatchViewChoices C={C} label={C.matchView.label} value={matchView} onChange={setMatchView} />
              </section>
            ) : null}
            {full ? <p className="text-[15px] text-bad" role="alert">{C.takeover.door.slotsFull}</p> : null}
          </div>
        </SetupFrame>
        {arrived ? <ArrivalSplash onDone={onDone} /> : null}
      </div>
    );
  }

  const reading = phoneStep === "file" && !!chosen;
  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <BackButton onClick={start.ask ? () => openStart(true) : onBack} label={P.back} className={cx(reading && "max-lg:hidden")} />
      <BackButton onClick={() => setPhoneStep("list")} label={P.allOrgs} className={cx("lg:hidden", !reading && "hidden")} />
      <PageTitle title={P.title} className={cx("!mb-2 sm:!mb-3", reading && "max-lg:hidden")} />
      <Tabs
        items={regions.map((r) => ({ value: r, label: copy.SETUP.regionNames[r] }))}
        value={regionShown}
        onChange={(r) => { setRegion(r); setPick(null); setShowAll(false); }}
        label={P.regions}
        className={cx("mb-4 max-sm:-mx-3 max-sm:px-3", reading && "max-lg:hidden")}
      />

      {choices.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[23rem_minmax(0,1fr)] lg:items-start">
          <div className={cx(reading && "max-lg:hidden")}>
          {!chosen && starts.length > 1 ? (
            <div className="mb-6 lg:hidden">
              <StartCards starts={starts} problems={problems} difficulty={difficulty} onPick={choose} C={C} />
              <h2 className="section-title mt-6">{P.allOrgs}</h2>
            </div>
          ) : null}
          <div ref={listRef} role="radiogroup" aria-label={P.orgs} className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-2">
            {shown.map((c) => (
              <ChoiceTile
                key={c.ref}
                dataRef={c.ref}
                active={c.ref === chosen?.ref}
                focusable={c.ref === (chosen ?? shown[0]).ref}
                onPick={() => choose(c.ref)}
                onKeyDown={onKey}
                className="flex flex-col gap-4"
              >
                <span className="flex w-full items-start justify-between gap-2">
                  <TeamLogo orgId={c.ref} size="lg" className="max-sm:!size-14" />
                  <span title={P.squadLabel} className="display text-[2rem] font-bold leading-none tabular-nums text-ink">{Math.round(c.rating)}</span>
                </span>
                <span className="display block w-full truncate text-[17px] font-bold leading-tight text-ink">{c.name}</span>
              </ChoiceTile>
            ))}
          </div>
          {shown.length < choices.length ? (
            <Button variant="secondary" full className="mt-3" onClick={() => setShowAll(true)}>{P.showMore}</Button>
          ) : null}
          </div>
          <div className={cx("min-w-0 lg:sticky lg:top-20", !reading && "max-lg:hidden")}>
            {chosen && preview ? (
              <Dossier key={chosen.ref} c={chosen} preview={preview} onChoose={showSetup} />
            ) : starts.length > 1 ? (
              <StartCards starts={starts} problems={problems} difficulty={difficulty} onPick={choose} C={C} />
            ) : (
              <p className="text-[15px] text-sub">{P.none}</p>
            )}
          </div>
        </div>
      ) : (
        <p className="text-[15px] text-sub">{P.empty(seasonLabelFor(era))}</p>
      )}
    </div>
  );
}
