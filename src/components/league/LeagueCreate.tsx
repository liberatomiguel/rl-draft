"use client";

/**
 * v2.3 friends league: create a league (Miguel, 18/12: hierarchy, cards where
 * a choice is visual, the duel's setup in the same style). Job: set the draft
 * and open the room. The draft comes first, as cards (Classic or Quick, the
 * overalls shown or hidden) with the rerolls and the region under them; then
 * the format, which only asks the series' lengths and shows what the league
 * becomes with 2, 3 to 5 and 6 to 12 teams (the room fills as friends arrive,
 * `planLeague`). The names and the one action sit beside them. No list of
 * past leagues: a league ends with its organizer's tab (Miguel, 18/12).
 */

import { useState } from "react";
import { DUEL_MATCH, LEAGUE } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import { encodeInvite } from "@/engine/league/leagueCode";
import { newRoom } from "@/engine/league/leagueRoom";
import { makeLeagueSetup, planLeague, roomIdOf } from "@/engine/league/leagueRules";
import { lineupPoolForRegion } from "@/data";
import type { Region } from "@/engine/types";
import { randomSeed } from "@/lib/rng";
import { sfx } from "@/lib/sfx";
import { lastDuelName, saveDuelName } from "@/store/duelStore";
import { leagueSeatId, saveLeagueRecord, saveLeagueTab, trackLeague } from "@/store/leagueStore";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { ModeChoice, OverallChoice, RegionField, RerollStepper, SetupCard } from "@/components/duel/SetupParts";
import { FriendsModes } from "./FriendsModes";
import { LeagueNameField, leagueNameOf, useAccountName } from "./LeagueNameField";
import { Segmented } from "./LeagueParts";
import { planText } from "./planText";
import { openLeagueHash } from "./leagueNav";

export function LeagueCreate() {
  const { LEAGUE_UI: L } = useCopy();
  const [rerolls, setRerolls] = useState<number>(LEAGUE.defaultRerolls);
  const [showOverall, setShowOverall] = useState<boolean>(DUEL_MATCH.defaultShowOverall);
  const [mode, setMode] = useState<DuelMode>("classic");
  const [bestOf, setBestOf] = useState<number>(LEAGUE.format.defaultBestOf);
  const [finalBestOf, setFinalBestOf] = useState<number>(LEAGUE.format.defaultFinalBestOf);
  const [region, setRegion] = useState<Region | null>(null);
  const [leagueName, setLeagueName] = useState("");
  // The organizer's name: the account's, else the one this device remembers; a guest must type one (v2.3.7).
  const [remembered] = useState<string>(() => lastDuelName());
  const [typed, setName] = useState<string | null>(null);
  const name = leagueNameOf(typed, useAccountName(), remembered);
  const named = name.trim().length > 0;
  const [failed, setFailed] = useState(false);

  const create = () => {
    if (!named) return;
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
    saveLeagueRecord({ room: setup.room, role: "host", invite, name: name.trim() });
    // The league lives in this tab (Miguel, 18/12: it ends when the organizer leaves).
    saveLeagueTab(setup.room, newRoom(invite, me, name.trim()));
    trackLeague("created", setup, { role: "host" });
    openLeagueHash("j", invite);
  };

  const F = LEAGUE.format;
  const lengths = { bestOf, finalBestOf };
  const shapes: { teams: string; line: string }[] = [
    { teams: L.formatTeams(2), line: planText(L, planLeague(2, lengths)) },
    { teams: L.formatTeamsRange(3, F.twoGroupsFrom - 1), line: planText(L, planLeague(3, lengths)) },
    { teams: L.formatTeamsRange(F.twoGroupsFrom, LEAGUE.maxTeams), line: planText(L, planLeague(F.twoGroupsFrom, lengths)) },
  ];

  return (
    <div className="mx-auto max-w-6xl pb-8 rise-in">
      <FriendsModes current="league" className="mb-6 sm:mb-8" />
      <SectionTitle as="h1" title={L.createTitle} kicker={L.createLead} className="mb-4 sm:mb-6" />

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        {/* The names and the one action: first on a phone (v2.3.14, #408: the button sat 1,760 px down), beside the setup from `lg`. */}
        <div className="min-w-0 space-y-6 lg:sticky lg:top-20 lg:order-2">
          <Panel strong className="p-4 sm:p-6">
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
            <div className="mt-4">
              <LeagueNameField value={name} onChange={setName} />
            </div>
            {failed ? (
              <p className="mt-4 text-sm text-bad" role="alert">
                {L.createFailed}
              </p>
            ) : null}
            <Button className="mt-5" variant="primary" size="lg" full disabled={!named} onClick={create}>
              {L.create}
            </Button>
            <p className="mt-3 text-xs text-faint">{L.exhibition}</p>
          </Panel>
        </div>

        <div className="min-w-0 space-y-4 sm:space-y-6">
          {/* The draft: the same boards and the same cards for everyone. */}
          <SetupCard title={L.draftTitle}>
            <div className="mt-1 grid grid-cols-1 gap-5 md:grid-cols-2">
              <ModeChoice value={mode} onChange={setMode} />
              <OverallChoice value={showOverall} onChange={setShowOverall} hints={[L.overallShownHint, L.overallHiddenHint]} />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-line pt-5 sm:grid-cols-2">
              <RerollStepper value={rerolls} max={LEAGUE.maxRerolls} onChange={setRerolls} hint={L.rerollsHint(LEAGUE.maxRerolls)} />
              <RegionField value={region} onChange={setRegion} />
            </div>
          </SetupCard>

          {/* The format: the lengths, and what the league becomes with the teams that show up. */}
          <SetupCard title={L.formatTitle}>
            <div className="mt-1 grid grid-cols-1 gap-5 sm:grid-cols-[auto_minmax(0,1fr)]">
              <div>
                <p className="kicker mb-2 text-faint">{L.lengthMatches}</p>
                <Segmented label={L.lengthMatches} options={F.bestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={bestOf} onChange={setBestOf} className="sm:w-40" />
              </div>
              <div>
                <p className="kicker mb-2 text-faint">{L.lengthFinal}</p>
                <Segmented label={L.lengthFinal} options={F.finalBestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={finalBestOf} onChange={setFinalBestOf} className="sm:max-w-80" />
              </div>
            </div>
            <ol className="mt-5 grid grid-cols-1 gap-2 border-t border-line pt-5 sm:grid-cols-3" aria-label={L.formatAuto}>
              {shapes.map((s) => (
                <li key={s.teams} className="rounded-xl border border-line bg-surface p-3 sm:p-4">
                  <p className="display text-[17px] font-semibold text-ink">{s.teams}</p>
                  <p className="mt-1 text-[13px] leading-snug text-sub">{s.line}</p>
                </li>
              ))}
            </ol>
          </SetupCard>
        </div>
      </div>
    </div>
  );
}
