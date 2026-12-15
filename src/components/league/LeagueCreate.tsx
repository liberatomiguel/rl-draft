"use client";

/**
 * v2.3 friends league: create a league. Job: set the draft and open the room,
 * in one short screen (Miguel, 15/12: fewer options). The draft's rules are
 * the duel's own cards (rerolls up to ten, overalls, Classic or Quick,
 * region). There is no format and no seat count to choose: the room fills as
 * friends arrive and the format follows the teams (`planLeague`), which a
 * small table says. The leagues this browser has sit under the button.
 */

import { useMemo, useState } from "react";
import { DUEL_MATCH, LEAGUE, REGION_LOCK } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import { encodeInvite, parseInvite } from "@/engine/league/leagueCode";
import { newRoom } from "@/engine/league/leagueRoom";
import { makeLeagueSetup, roomIdOf } from "@/engine/league/leagueRules";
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
import { FriendsModes } from "./FriendsModes";
import { openLeagueHash } from "./leagueNav";

export function LeagueCreate() {
  const { DUEL_MATCH_UI: D, LEAGUE_UI: L } = useCopy();
  const regionName = useRegionName();
  const [rerolls, setRerolls] = useState<number>(LEAGUE.defaultRerolls);
  const [showOverall, setShowOverall] = useState<boolean>(DUEL_MATCH.defaultShowOverall);
  const [mode, setMode] = useState<DuelMode>("classic");
  const [region, setRegion] = useState<Region | null>(null);
  const [leagueName, setLeagueName] = useState("");
  const [name, setName] = useState<string>(() => lastDuelName());
  const [failed, setFailed] = useState(false);
  const records = useMemo(() => listLeagueRecords().slice(0, 6), []);

  const create = () => {
    sfx.start();
    if (region && lineupPoolForRegion(region).length === 0) {
      setFailed(true);
      return;
    }
    saveDuelName(name.trim());
    const setup = makeLeagueSetup({ name: leagueName || L.namePlaceholder, mode, rerolls, showOverall, region }, randomSeed(), roomIdOf(randomSeed()));
    const invite = encodeInvite(setup);
    const me = leagueSeatId();
    saveLeagueRecord({ room: setup.room, role: "host", invite, name: name.trim(), state: newRoom(invite, me, name.trim()) });
    trackLeague("created", setup, { role: "host" });
    openLeagueHash("j", invite);
  };

  const F = LEAGUE.format;
  const formatRows: [string, string][] = [
    [L.formatTeams(2), L.formatFinalOnly(L.bo(F.finalBestOf))],
    [L.formatTeamsRange(3, F.twoGroupsFrom - 1), L.formatOneGroup(L.bo(F.groupBestOf), L.bo(F.finalBestOf))],
    [L.formatTeamsRange(F.twoGroupsFrom, LEAGUE.maxTeams), L.formatTwoGroups(L.bo(F.groupBestOf), L.bo(F.playoffBestOf), L.bo(F.finalBestOf))],
  ];

  return (
    <div className="mx-auto max-w-3xl pb-8 rise-in">
      <FriendsModes current="league" className="mb-6 sm:mb-8" />
      <SectionTitle as="h1" title={L.createTitle} kicker={L.createLead} className="mb-4 sm:mb-6" />

      <Panel strong className="p-4 sm:p-6">
        <div className="card-head">
          <h2 className="card-title">{L.draftTitle}</h2>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="kicker mb-2 text-faint">{D.rerollsLabel}</legend>
            <div className="flex items-center gap-3">
              <Button size="lg" variant="secondary" aria-label="-1" disabled={rerolls <= 0} onClick={() => setRerolls((n) => Math.max(0, n - 1))}>
                -
              </Button>
              <output className="display w-14 text-center text-4xl font-bold tabular-nums text-ink" aria-live="polite">
                {rerolls}
              </output>
              <Button size="lg" variant="secondary" aria-label="+1" disabled={rerolls >= LEAGUE.maxRerolls} onClick={() => setRerolls((n) => Math.min(LEAGUE.maxRerolls, n + 1))}>
                +
              </Button>
            </div>
            <p className="mt-2 text-xs text-faint">{L.rerollsHint(LEAGUE.maxRerolls)}</p>
          </fieldset>
          <label className="block">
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
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-5 sm:grid-cols-2">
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

      {/* The format: nothing to choose, it follows the teams. */}
      <section className="mt-10">
        <h2 className="card-title">{L.formatTitle}</h2>
        <p className="mt-1 text-sm text-sub">{L.formatAuto}</p>
        <dl className="mt-3 overflow-hidden rounded-xl border border-line">
          {formatRows.map(([teams, line]) => (
            <div key={teams} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-baseline gap-3 border-t border-line bg-surface px-4 py-3 first:border-t-0 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="display text-[15px] font-semibold text-ink">{teams}</dt>
              <dd className="text-sm text-sub">{line}</dd>
            </div>
          ))}
        </dl>
      </section>

      {records.length ? <YourLeagues records={records} className="mt-10" /> : null}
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
          const phase = s?.phase === "live" ? L.phaseLive : L.phaseDraft;
          return (
            <div key={r.room} className="flex items-center gap-3 border-t border-line py-3 first:border-t-0">
              <div className="min-w-0 flex-1">
                <p className="display truncate text-[15px] font-semibold text-ink">{parsed.value.name || L.namePlaceholder}</p>
                <p className="mt-0.5 text-xs text-faint">
                  {r.role === "host" ? L.roleHost : L.roleGuest} · {phase}
                  {s ? ` · ${L.teamsCount(s.seats.length)}` : ""}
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
