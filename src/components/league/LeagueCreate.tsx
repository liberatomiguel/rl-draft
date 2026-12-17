"use client";

/**
 * v2.3 friends league: create a league. Job: set the draft and the series'
 * lengths, and open the room, in one short screen (Miguel, 15/12: fewer
 * options; 17/12: Bo1 matches and a Bo3 final by default, the final up to Bo7,
 * ten rerolls). The draft's rules are the duel's own (rerolls, overalls,
 * Classic or Quick, region). There is no seat count to choose: the room fills
 * as friends arrive and the shape follows the teams (`planLeague`), which a
 * small table under the lengths says. The leagues this browser has sit under
 * the button.
 */

import { useMemo, useState } from "react";
import { DUEL_MATCH, LEAGUE, REGION_LOCK } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import { encodeInvite, parseInvite } from "@/engine/league/leagueCode";
import { newRoom } from "@/engine/league/leagueRoom";
import { makeLeagueSetup, planLeague, roomIdOf } from "@/engine/league/leagueRules";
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
import { Segmented } from "./LeagueParts";
import { planText } from "./planText";
import { openLeagueHash } from "./leagueNav";

export function LeagueCreate() {
  const { DUEL_MATCH_UI: D, LEAGUE_UI: L } = useCopy();
  const regionName = useRegionName();
  const [rerolls, setRerolls] = useState<number>(LEAGUE.defaultRerolls);
  const [showOverall, setShowOverall] = useState<boolean>(DUEL_MATCH.defaultShowOverall);
  const [mode, setMode] = useState<DuelMode>("classic");
  const [bestOf, setBestOf] = useState<number>(LEAGUE.format.defaultBestOf);
  const [finalBestOf, setFinalBestOf] = useState<number>(LEAGUE.format.defaultFinalBestOf);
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
    const setup = makeLeagueSetup(
      { name: leagueName || L.namePlaceholder, mode, rerolls, showOverall, region, bestOf, finalBestOf },
      randomSeed(),
      roomIdOf(randomSeed()),
    );
    const invite = encodeInvite(setup);
    const me = leagueSeatId();
    saveLeagueRecord({ room: setup.room, role: "host", invite, name: name.trim(), state: newRoom(invite, me, name.trim()) });
    trackLeague("created", setup, { role: "host" });
    openLeagueHash("j", invite);
  };

  const F = LEAGUE.format;
  const lengths = { bestOf, finalBestOf };
  const formatRows: [string, string][] = [
    [L.formatTeams(2), planText(L, planLeague(2, lengths))],
    [L.formatTeamsRange(3, F.twoGroupsFrom - 1), planText(L, planLeague(3, lengths))],
    [L.formatTeamsRange(F.twoGroupsFrom, LEAGUE.maxTeams), planText(L, planLeague(F.twoGroupsFrom, lengths))],
  ];
  const ovrChip = (text: string) => (
    <span className="inline-flex h-9 w-8 items-center justify-center rounded-[5px] border border-line-strong bg-white/[0.03] text-base" aria-hidden>
      {text}
    </span>
  );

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
            <legend className="kicker mb-2 text-faint">{D.modeLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              <OptionCard pressed={mode === "classic"} onClick={() => setMode("classic")} figure={<span className="text-lg">{D.modeClassicShort}</span>} name={D.modeClassic} hint={D.modeClassicHint} />
              <OptionCard pressed={mode === "quick"} onClick={() => setMode("quick")} figure={<span className="text-lg">{D.modeQuickShort}</span>} name={D.modeQuick} hint={D.modeQuickHint} />
            </div>
          </fieldset>
          <fieldset>
            <legend className="kicker mb-2 text-faint">{D.overallLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              <OptionCard
                pressed={showOverall}
                onClick={() => setShowOverall(true)}
                figure={ovrChip("87")}
                name={L.overallShownName}
                label={L.overallShownName}
                hint={L.overallShownHint}
              />
              <OptionCard
                pressed={!showOverall}
                onClick={() => setShowOverall(false)}
                figure={ovrChip("?")}
                name={L.overallHiddenName}
                label={L.overallHiddenName}
                hint={L.overallHiddenHint}
              />
            </div>
          </fieldset>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-5 sm:grid-cols-2">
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
      </Panel>

      <Panel strong className="mt-6 p-4 sm:p-6">
        <div className="card-head">
          <h2 className="card-title">{L.lengthTitle}</h2>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="kicker mb-2 text-faint">{L.lengthMatches}</legend>
            <Segmented label={L.lengthMatches} options={F.bestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={bestOf} onChange={setBestOf} />
            <p className="mt-2 text-xs text-faint">{L.lengthMatchesHint}</p>
          </fieldset>
          <fieldset>
            <legend className="kicker mb-2 text-faint">{L.lengthFinal}</legend>
            <Segmented label={L.lengthFinal} options={F.finalBestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={finalBestOf} onChange={setFinalBestOf} />
          </fieldset>
        </div>
        <p className="mt-3 text-sm text-sub">{L.lengthHint}</p>
        {/* The shape: nothing to choose, it follows the teams. */}
        <div className="mt-5 border-t border-line pt-4">
          <p className="kicker text-faint">{L.formatAuto}</p>
          <dl className="mt-2">
            {formatRows.map(([teams, line]) => (
              <div key={teams} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-3 border-t border-line py-2.5 first:border-t-0 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="display text-[15px] font-semibold text-ink">{teams}</dt>
                <dd className="text-sm text-sub">{line}</dd>
              </div>
            ))}
          </dl>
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
