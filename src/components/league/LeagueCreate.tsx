"use client";

/**
 * v2.3 friends league: create a league. Job: set the draft and the format, in
 * one screen, and open the room. The draft's rules are the duel's own cards
 * (rerolls, overalls, Classic or Quick, region); the format is small cards to
 * press (teams, groups, series lengths, the clock), and a strip of figures
 * says what the league will play with that many teams. One button opens the
 * room; the leagues this browser has sit under it.
 */

import { useMemo, useState } from "react";
import { DUEL_MATCH, LEAGUE, REGION_LOCK } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import { encodeInvite } from "@/engine/league/leagueCode";
import { openLeagueHash } from "./leagueNav";
import { newRoom } from "@/engine/league/leagueRoom";
import {
  groupMatchCount,
  makeLeagueSetup,
  planLeague,
  roomIdOf,
  type LeagueFormat,
} from "@/engine/league/leagueRules";
import { lineupPoolForRegion } from "@/data";
import type { Region } from "@/engine/types";
import { randomSeed } from "@/lib/rng";
import { sfx } from "@/lib/sfx";
import { lastDuelName, saveDuelName } from "@/store/duelStore";
import { leagueSeatId, listLeagueRecords, saveLeagueRecord, trackLeague } from "@/store/leagueStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { OptionCard, useRegionName } from "@/components/duel/DuelParts";
import { DuelNameField } from "@/components/duel/DuelNameField";
import { parseInvite } from "@/engine/league/leagueCode";
import { FriendsModes } from "./FriendsModes";

export function LeagueCreate() {
  const { DUEL_MATCH_UI: D, LEAGUE_UI: L } = useCopy();
  const regionName = useRegionName();
  const [rerolls, setRerolls] = useState<number>(DUEL_MATCH.defaultRerolls);
  const [showOverall, setShowOverall] = useState<boolean>(DUEL_MATCH.defaultShowOverall);
  const [mode, setMode] = useState<DuelMode>("classic");
  const [region, setRegion] = useState<Region | null>(null);
  const [teams, setTeams] = useState<number>(LEAGUE.defaultMaxTeams);
  const [format, setFormat] = useState<LeagueFormat>({ ...LEAGUE.defaults, groups: 1 });
  const [minutes, setMinutes] = useState<number>(LEAGUE.defaultDraftMinutes);
  const [leagueName, setLeagueName] = useState("");
  const [name, setName] = useState<string>(() => lastDuelName());
  const [failed, setFailed] = useState(false);
  const records = useMemo(() => listLeagueRecords().slice(0, 6), []);
  const plan = planLeague(format, teams);
  const set = (patch: Partial<LeagueFormat>) => setFormat((f) => ({ ...f, ...patch }));

  const create = () => {
    sfx.start();
    if (region && lineupPoolForRegion(region).length === 0) {
      setFailed(true);
      return;
    }
    saveDuelName(name.trim());
    const setup = makeLeagueSetup(
      { name: leagueName || L.namePlaceholder, mode, rerolls, showOverall, region, format, maxTeams: teams, draftMinutes: minutes },
      randomSeed(),
      roomIdOf(randomSeed()),
    );
    const invite = encodeInvite(setup);
    const me = leagueSeatId();
    saveLeagueRecord({ room: setup.room, role: "host", invite, name: name.trim(), state: newRoom(invite, me, name.trim()) });
    trackLeague("created", setup, { role: "host", teams });
    openLeagueHash("j", invite);
  };

  const twoGroups = format.groups === 2 && teams >= LEAGUE.twoGroupsFrom;

  return (
    <div className="mx-auto max-w-3xl pb-8 rise-in">
      <FriendsModes current="league" className="mb-6 sm:mb-8" />
      <SectionTitle as="h1" title={L.createTitle} kicker={L.createLead} className="mb-4 sm:mb-6" />

      <Panel strong className="p-4 sm:p-6">
        <div className="card-head">
          <h2 className="card-title">{L.draftTitle}</h2>
        </div>
        <fieldset className="mt-2">
          <legend className="kicker mb-2 text-faint">{D.rerollsLabel}</legend>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {DUEL_MATCH.rerollPresets.map((n) => (
              <OptionCard key={n} pressed={rerolls === n} onClick={() => setRerolls(n)} figure={<span className="text-3xl sm:text-4xl">{n}</span>} name={n === 0 ? D.rerollsNone : D.rerolls(n)} />
            ))}
          </div>
          <p className="mt-2 text-xs text-faint">{D.rerollsHint}</p>
        </fieldset>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="kicker mb-2 text-faint">{D.overallLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              <OptionCard pressed={showOverall} onClick={() => setShowOverall(true)} figure={<span className="text-2xl">87</span>} name={D.overallShown} label={D.overallVisible} />
              <OptionCard pressed={!showOverall} onClick={() => setShowOverall(false)} figure={<span className="text-2xl">??</span>} name={D.overallHidden} label={D.overallSecret} />
            </div>
          </fieldset>
          <fieldset>
            <legend className="kicker mb-2 text-faint">{D.modeLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              <OptionCard pressed={mode === "classic"} onClick={() => setMode("classic")} figure={<span className="text-lg">{D.modeClassicShort}</span>} name={D.modeClassic} hint={D.modeClassicHint} />
              <OptionCard pressed={mode === "quick"} onClick={() => setMode("quick")} figure={<span className="text-lg">{D.modeQuickShort}</span>} name={D.modeQuick} hint={D.modeQuickHint} />
            </div>
          </fieldset>
        </div>
        <label className="mt-6 block border-t border-line pt-5 sm:max-w-sm">
          <span className="kicker mb-2 block text-faint">{D.regionLabel}</span>
          <select
            value={region ?? ""}
            onChange={(e) => setRegion((e.target.value || null) as Region | null)}
            className="min-h-11 w-full rounded-[7px] border border-line-strong bg-surface px-3 text-[15px] text-ink"
          >
            <option value="">{regionName(null)}</option>
            {REGION_LOCK.regions.map((r) => (
              <option key={r} value={r}>
                {regionName(r)}
              </option>
            ))}
          </select>
        </label>
      </Panel>

      <Panel strong className="mt-6 p-4 sm:p-6">
        <div className="card-head">
          <h2 className="card-title">{L.formatTitle}</h2>
        </div>

        <fieldset className="mt-2">
          <legend className="kicker mb-2 text-faint">{L.teamsLabel}</legend>
          <div className="flex items-center gap-3">
            <Button size="lg" variant="secondary" aria-label="-1" disabled={teams <= LEAGUE.minTeams} onClick={() => setTeams((n) => Math.max(LEAGUE.minTeams, n - 1))}>
              -
            </Button>
            <output className="display w-16 text-center text-4xl font-bold tabular-nums text-ink" aria-live="polite">
              {teams}
            </output>
            <Button size="lg" variant="secondary" aria-label="+1" disabled={teams >= LEAGUE.maxTeams} onClick={() => setTeams((n) => Math.min(LEAGUE.maxTeams, n + 1))}>
              +
            </Button>
            <span className="text-xs text-faint">{L.teamsHint}</span>
          </div>
        </fieldset>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="kicker mb-2 text-faint">{L.groupsLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              <OptionCard pressed={!twoGroups} onClick={() => set({ groups: 1 })} figure={<span className="text-2xl">1</span>} name={L.groupsOne} hint={L.groupsOneHint} />
              <OptionCard
                pressed={twoGroups}
                onClick={() => {
                  set({ groups: 2 });
                  if (teams < LEAGUE.twoGroupsFrom) setTeams(LEAGUE.twoGroupsFrom);
                }}
                figure={<span className="text-2xl">2</span>}
                name={L.groupsTwo}
                hint={L.groupsTwoHint(LEAGUE.twoGroupsFrom)}
              />
            </div>
          </fieldset>
          <fieldset>
            <legend className="kicker mb-2 text-faint">{L.groupGamesLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              {LEAGUE.groupBestOf.map((n) => (
                <OptionCard key={n} pressed={format.groupBestOf === n} onClick={() => set({ groupBestOf: n })} figure={<span className="text-2xl">{L.bo(n)}</span>} name={D.bestOf(n)} />
              ))}
            </div>
          </fieldset>
        </div>

        <fieldset className="mt-6">
          <legend className="kicker mb-2 text-faint">{L.playoffsLabel}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {LEAGUE.playoffTeams.map((n) => (
              <OptionCard
                key={n}
                pressed={format.playoffTeams === n}
                onClick={() => set({ playoffTeams: n })}
                figure={<span className="text-xl">{n === 0 ? L.playoffsNone : n === 2 ? L.playoffsFinal : L.playoffsTop(n)}</span>}
                name={n === 0 ? L.playoffsNone : n === 2 ? L.playoffsFinal : L.playoffsTop(n)}
                hint={n === 0 ? L.playoffsNoneHint : n === 2 ? L.playoffsFinalHint : L.playoffsTopHint(n)}
              />
            ))}
          </div>
        </fieldset>

        {format.playoffTeams > 0 || twoGroups ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {plan.playoffTeams > 2 ? (
              <fieldset>
                <legend className="kicker mb-2 text-faint">{L.playoffSeriesLabel}</legend>
                <div className="grid grid-cols-4 gap-2">
                  {LEAGUE.playoffBestOf.map((n) => (
                    <OptionCard key={n} pressed={format.playoffBestOf === n} onClick={() => set({ playoffBestOf: n })} figure={<span className="text-lg">{L.bo(n)}</span>} name={D.bestOf(n)} />
                  ))}
                </div>
              </fieldset>
            ) : null}
            <fieldset>
              <legend className="kicker mb-2 text-faint">{L.finalLabel}</legend>
              <div className="grid grid-cols-3 gap-2">
                {LEAGUE.finalBestOf.map((n) => (
                  <OptionCard key={n} pressed={format.finalBestOf === n} onClick={() => set({ finalBestOf: n })} figure={<span className="text-lg">{L.bo(n)}</span>} name={D.bestOf(n)} />
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        <fieldset className="mt-6 border-t border-line pt-5">
          <legend className="kicker mb-2 text-faint">{L.clockLabel}</legend>
          <div className="grid grid-cols-4 gap-2">
            {LEAGUE.draftMinutes.map((n) => (
              <OptionCard
                key={n}
                pressed={minutes === n}
                onClick={() => setMinutes(n)}
                figure={<span className="text-lg">{n === 0 ? "-" : L.clockMinutes(n)}</span>}
                name={n === 0 ? L.clockNone : L.clockMinutes(n)}
                label={n === 0 ? L.clockNone : undefined}
              />
            ))}
          </div>
        </fieldset>

        <PlanStrip teams={teams} plan={plan} className="mt-6" />
      </Panel>

      <Panel strong className="mt-6 grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
        <label className="block">
          <span className="kicker mb-2 block text-faint">{L.nameLabel}</span>
          <input
            value={leagueName}
            onChange={(e) => setLeagueName(e.target.value.slice(0, LEAGUE.maxNameLength))}
            placeholder={L.namePlaceholder}
            maxLength={LEAGUE.maxNameLength}
            className="min-h-11 w-full rounded-[7px] border border-line-strong bg-surface px-3 text-[15px] text-ink placeholder:text-faint"
          />
        </label>
        <DuelNameField value={name} onChange={setName} />
      </Panel>

      {failed ? (
        <p className="mt-4 text-sm text-bad" role="alert">
          {L.createFailed}
        </p>
      ) : null}

      <div className="action-dock mt-6 sm:flex sm:items-center sm:gap-5">
        <Button variant="primary" size="lg" full className="sm:w-auto sm:min-w-64" onClick={create}>
          {L.create}
        </Button>
        <p className="mt-2 text-xs text-faint max-sm:hidden sm:mt-0">{L.exhibition}</p>
      </div>

      {records.length ? <YourLeagues records={records} className="mt-10" /> : null}
    </div>
  );
}

/** What the format plays with this many teams, as figures. */
function PlanStrip({ teams, plan, className }: { teams: number; plan: ReturnType<typeof planLeague>; className?: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const cells: { value: string; label: string; sub?: string }[] = [
    { value: String(teams), label: L.previewTeams, sub: plan.groups.length === 2 ? L.previewTwoGroups(plan.groups[0], plan.groups[1]) : plan.groups.length ? L.previewOneGroup(plan.groups[0]) : undefined },
    { value: String(groupMatchCount(plan)), label: L.previewGroupGames, sub: plan.groups.length ? L.bo(plan.groupBestOf) : undefined },
    {
      value: plan.playoffTeams === 0 ? L.previewNoPlayoffs : plan.playoffTeams === 2 ? L.playoffsFinal : L.playoffsTop(plan.playoffTeams),
      label: L.previewPlayoffs,
      sub: plan.playoffTeams > 2 ? L.bo(plan.playoffBestOf) : undefined,
    },
    { value: plan.playoffTeams >= 2 ? L.bo(plan.finalBestOf) : "-", label: L.previewFinal },
  ];
  return (
    <div className={className}>
      <p className="kicker mb-2 text-faint">{L.previewTitle}</p>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {cells.map((c) => (
          <div key={c.label} className="flex min-w-0 flex-col justify-end bg-surface px-4 py-3">
            <dd className="display truncate text-2xl font-bold leading-none text-ink tabular-nums">{c.value}</dd>
            <dt className="kicker mt-1.5 text-faint">{c.label}</dt>
            {c.sub ? <dd className="mt-0.5 truncate text-xs text-sub">{c.sub}</dd> : null}
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The leagues this browser organized or joined, to open again. */
function YourLeagues({ records, className }: { records: ReturnType<typeof listLeagueRecords>; className?: string }) {
  const { LEAGUE_UI: L } = useCopy();
  return (
    <section className={className}>
      <h2 className="card-title mb-2">{L.yourLeagues}</h2>
      <div className="panel overflow-hidden px-4">
        {records.map((r) => {
          const parsed = parseInvite(r.invite);
          if (!parsed.ok) return null;
          const s = r.state;
          const phase = s?.phase === "live" ? L.phaseLive : s?.phase === "draft" ? L.phaseDraft : L.phaseLobby;
          return (
            <div key={r.room} className="flex items-center gap-3 border-t border-line py-3 first:border-t-0">
              <div className="min-w-0 flex-1">
                <p className="display truncate text-[15px] font-semibold text-ink">{parsed.value.name || L.namePlaceholder}</p>
                <p className="mt-0.5 text-xs text-faint">
                  {r.role === "host" ? L.roleHost : L.roleGuest} · {phase}
                  {s ? ` · ${s.seats.length}/${parsed.value.maxTeams}` : ""}
                </p>
              </div>
              <Badge tone={s?.phase === "live" ? "blue" : "neutral"}>{phase}</Badge>
              <Button size="sm" variant="ghost" onClick={() => openLeagueHash("j", r.invite)}>
                {L.open}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
