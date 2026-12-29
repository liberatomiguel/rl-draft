"use client";

/**
 * v2.3 friends league: create a league (Miguel, 18/12: hierarchy, cards where
 * a choice is visual, the duel's setup in the same style). Job: set the draft
 * and open the room. The choices are the solo setup's own parts
 * (`components/setup`): the team and the rerolls, the region, the overalls; then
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
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { cx } from "@/lib/util";
import { RerollStepper } from "@/components/duel/SetupParts";
import { ModePicker, OverallsBoard, RegionPicker, SetupLayout, SetupSection } from "@/components/setup/SetupParts";
import { FriendsModes } from "./FriendsModes";
import { LeagueIdentity } from "./LeagueIdentity";
import { leagueNameOf, useAccountName } from "./LeagueNameField";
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
  const phone = usePhoneView(["draft", "format"] as const);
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
      <FriendsModes current="league" className="mb-3 sm:mb-8" />
      <SectionTitle as="h1" title={L.createTitle} kicker={L.createLead} className="mb-3 sm:mb-6" />

      {/* The names and the one action come first on a phone (v2.3.14, #408: the button sat 1,760 px down). */}
      <SetupLayout
        sideFirst
        side={
          <Panel strong className="p-4 sm:p-5">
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
            <div className="mt-4 border-t border-line pt-4 max-sm:mt-3 max-sm:border-t-0 max-sm:pt-0">
              <LeagueIdentity name={name} onChange={setName} />
            </div>
            {failed ? (
              <p className="mt-4 text-sm text-bad" role="alert">
                {L.createFailed}
              </p>
            ) : null}
            <Button className="mt-5 max-sm:mt-3" variant="primary" size="lg" full disabled={!named} onClick={create}>
              {L.create}
            </Button>
            <p className="mt-3 text-xs text-faint max-sm:mt-2">{L.exhibition}</p>
          </Panel>
        }
      >
        <PhoneTabs label={L.createTitle} className="!mb-0" value={phone.view} onChange={phone.setView} items={[{ value: "draft", label: L.draftTitle }, { value: "format", label: L.formatTitle }]} />
        {/* The draft: the same boards and the same cards for everyone. */}
        <div className={cx("space-y-3 sm:space-y-6", phone.only("draft"))}>
        <SetupSection title={L.draftTitle} tabbed>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <ModePicker value={mode} onChange={setMode} label={L.teamLegend} />
            <div className="panel p-3 sm:px-4">
              <RerollStepper value={rerolls} max={LEAGUE.maxRerolls} onChange={setRerolls} hint={L.rerollsHint(LEAGUE.maxRerolls)} />
            </div>
          </div>
        </SetupSection>
        <RegionPicker value={region} onChange={setRegion} />
        <OverallsBoard checked={showOverall} onChange={setShowOverall} region={region} hint={showOverall ? L.overallShownHint : L.overallHiddenHint} />
        </div>

        {/* The format: the lengths, and what the league becomes with the teams that show up. */}
        <div className={phone.only("format")}>
        <SetupSection title={L.formatTitle} hint={L.formatAuto}>
          <div className="panel">
            <div className="grid grid-cols-1 gap-4 p-3 sm:grid-cols-2 sm:gap-6 sm:p-4">
              <div>
                <p className="kicker mb-2 text-faint">{L.lengthMatches}</p>
                <Segmented label={L.lengthMatches} options={F.bestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={bestOf} onChange={setBestOf} />
              </div>
              <div>
                <p className="kicker mb-2 text-faint">{L.lengthFinal}</p>
                <Segmented label={L.lengthFinal} options={F.finalBestOfs.map((n) => ({ id: n as number, text: L.bo(n) }))} value={finalBestOf} onChange={setFinalBestOf} />
              </div>
            </div>
            <ol className="grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0" aria-label={L.formatAuto}>
              {shapes.map((s, i) => (
                <li key={s.teams} className="flex gap-4 p-3 sm:block sm:p-4">
                  <LeagueShape groups={i} />
                  <div className="min-w-0 sm:mt-3">
                    <p className="display text-[17px] font-semibold text-ink">{s.teams}</p>
                    <p className="mt-1 text-[13px] leading-snug text-sub">{s.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </SetupSection>
        </div>
      </SetupLayout>
    </div>
  );
}

/** The league's shape as a drawing: its groups (none, one, two), the semifinals of two groups, the final. */
function LeagueShape({ groups }: { groups: number }) {
  const semis = groups === 2;
  const finalX = groups === 0 ? 0 : semis ? 72 : 40;
  return (
    <svg viewBox="0 0 96 40" className="h-10 w-24 shrink-0 text-blue-bright" fill="none" stroke="currentColor" aria-hidden>
      {groups === 1 ? <rect x="0.5" y="4.5" width="22" height="31" rx="3" /> : null}
      {semis ? [0.5, 22.5].map((y) => <rect key={y} x="0.5" y={y} width="22" height="17" rx="3" />) : null}
      {semis ? [6, 28].map((y) => <rect key={y} x="38" y={y} width="18" height="6" rx="1.5" fill="currentColor" stroke="none" />) : null}
      {groups === 1 ? <path d="M23 20h17" /> : null}
      {semis ? <path d="M23 9h15M23 31h15M56 9h8v22h-8M64 20h8" /> : null}
      <rect x={finalX} y="15" width="22" height="10" rx="2" fill="var(--ink)" stroke="none" />
    </svg>
  );
}
