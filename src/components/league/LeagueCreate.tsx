"use client";

/**
 * v2.3 friends league: create a league. Job: name it and open the room, in one
 * short screen; the rules sit in one board with good defaults, a row each
 * (Miguel, 17/12: easy to use; the overall cards were confusing) (Miguel, 15/12: fewer
 * options; 17/12: Bo1 matches and a Bo3 final by default, the final up to Bo7,
 * ten rerolls). The draft's rules are the duel's own (rerolls, overalls,
 * Classic or Quick, region). There is no seat count to choose: the room fills
 * as friends arrive and the shape follows the teams (`planLeague`), which a
 * small table under the lengths says. The leagues this browser has sit under
 * the button.
 */

import { useMemo, useState, type ReactNode } from "react";
import { DUEL_MATCH, LEAGUE, REGION_LOCK } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import { encodeInvite, parseInvite } from "@/engine/league/leagueCode";
import { newRoom } from "@/engine/league/leagueRoom";
import { makeLeagueSetup, planLeague, roomIdOf } from "@/engine/league/leagueRules";
import { lineupPoolForRegion } from "@/data";
import type { Region } from "@/engine/types";
import { randomSeed } from "@/lib/rng";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { lastDuelName, saveDuelName } from "@/store/duelStore";
import { leagueSeatId, listLeagueRecords, saveLeagueRecord, trackLeague } from "@/store/leagueStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { useRegionName } from "@/components/duel/DuelParts";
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
  const control = "w-full sm:w-[19rem]";

  return (
    <div className="mx-auto max-w-3xl pb-8 rise-in">
      <FriendsModes current="league" className="mb-6 sm:mb-8" />
      <SectionTitle as="h1" title={L.createTitle} kicker={L.createLead} className="mb-4 sm:mb-6" />

      {/* What to type first: the league's name and yours. */}
      <Panel strong className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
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

      {/* The rules: one board, a row per setting, the control on the right and what the pick means under its name. */}
      <Panel strong className="mt-4 p-4 sm:mt-6 sm:p-6">
        <div className="card-head">
          <h2 className="card-title">{L.rulesTitle}</h2>
          <span className="text-xs text-faint">{L.rulesDefaults}</span>
        </div>
        <SettingRow label={D.modeLabel} hint={mode === "classic" ? D.modeClassicHint : D.modeQuickHint}>
          <Segmented
            label={D.modeLabel}
            className={control}
            options={[
              { id: "classic" as DuelMode, text: D.modeClassicShort },
              { id: "quick" as DuelMode, text: D.modeQuickShort },
            ]}
            value={mode}
            onChange={setMode}
          />
        </SettingRow>
        <SettingRow label={D.overallLabel} hint={showOverall ? L.overallShownHint : L.overallHiddenHint}>
          <Segmented
            label={D.overallLabel}
            className={control}
            options={[
              { id: "shown", text: L.overallShownName },
              { id: "hidden", text: L.overallHiddenName },
            ]}
            value={showOverall ? "shown" : "hidden"}
            onChange={(v) => setShowOverall(v === "shown")}
          />
        </SettingRow>
        <SettingRow label={D.rerollsLabel} hint={L.rerollsHint(LEAGUE.maxRerolls)}>
          <div className={cx("flex items-center justify-between gap-2 sm:justify-end", control)}>
            <Button size="lg" variant="secondary" aria-label="-1" disabled={rerolls <= 0} onClick={() => setRerolls((n) => Math.max(0, n - 1))}>
              -
            </Button>
            <output className="display w-14 text-center text-3xl font-bold tabular-nums text-ink" aria-live="polite">
              {rerolls}
            </output>
            <Button size="lg" variant="secondary" aria-label="+1" disabled={rerolls >= LEAGUE.maxRerolls} onClick={() => setRerolls((n) => Math.min(LEAGUE.maxRerolls, n + 1))}>
              +
            </Button>
          </div>
        </SettingRow>
        <SettingRow label={D.regionLabel} hint={L.regionHint}>
          <select
            value={region ?? ""}
            aria-label={D.regionLabel}
            onChange={(e) => setRegion((e.target.value || null) as Region | null)}
            className={cx("min-h-11 rounded-[7px] border border-line-strong bg-surface px-3 text-[15px] text-ink", control)}
          >
            <option value="">{regionName(null)}</option>
            {REGION_LOCK.regions.map((r) => (
              <option key={r} value={r}>
                {regionName(r)}
              </option>
            ))}
          </select>
        </SettingRow>
        <SettingRow label={L.lengthMatches} hint={L.lengthMatchesHint}>
          <Segmented label={L.lengthMatches} className={control} options={F.bestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={bestOf} onChange={setBestOf} />
        </SettingRow>
        <SettingRow label={L.lengthFinal} hint={L.lengthHint}>
          <Segmented label={L.lengthFinal} className={control} options={F.finalBestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={finalBestOf} onChange={setFinalBestOf} />
        </SettingRow>
      </Panel>

      {/* The shape: nothing to choose, it follows the teams. */}
      <section className="mt-6" aria-label={L.formatAuto}>
        <p className="kicker mb-2 text-faint">{L.formatAuto}</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {formatRows.map(([teams, line]) => (
            <div key={teams} className="panel rounded-[12px] p-3 sm:p-4">
              <p className="display text-[17px] font-semibold text-ink">{teams}</p>
              <p className="mt-1 text-[13px] leading-snug text-sub">{line}</p>
            </div>
          ))}
        </div>
      </section>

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

/** One rule: its name and what the pick means on the left, the control on the right (under it on a phone). */
function SettingRow({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-center gap-3 border-t border-line py-4 first-of-type:border-t-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
      <div className="min-w-0">
        <p className="display text-[15px] font-semibold text-ink">{label}</p>
        <p className="mt-0.5 text-xs leading-snug text-faint">{hint}</p>
      </div>
      {children}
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
