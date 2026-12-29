"use client";

import { challengeById } from "@/data";

/**
 * Team review v0.3: field + analyst column on the left, numbers column on
 * the right, the six cards in a compact strip right below the fold.
 * Starting the tournament drops straight into the auto-simulation.
 * On hidden-overall runs nothing here may leak numbers or buffs.
 */

import { useMemo, useState } from "react";
import { useCopy } from "@/content/copy";
import { displayTeamOverall } from "@/engine/rating";
import { buildUserTeam } from "@/engine/teams";
import type { RunState, StatKey } from "@/engine/types";
import { lineupById, orgById, specialCardById } from "@/data";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { useRunStore } from "@/store/runStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { GameCard } from "@/components/cards/GameCard";
import { FieldView } from "@/components/cards/FieldView";
import { rosterSlots } from "@/components/cards/rosterView";
import { RunStepper } from "./RunStepper";
import { OverallParts } from "./OverallParts";
import { ChallengeGoals } from "@/components/challenges/ChallengeGoals";

export function ReviewScreen({ run }: { run: RunState }) {
  const { REVIEW, STAT_LABELS, CHEM_TIERS, CHALLENGES_UI, DUEL_MATCH_UI } = useCopy();
  const startTournament = useRunStore((s) => s.startTournament);
  const finishDuelDraft = useRunStore((s) => s.finishDuelDraft); // rc9 duel-ui
  const isQuick = run.mode === "quick";
  const [mobileTab, setMobileTab] = useState<"ratings" | "notes">("ratings");

  const team = useMemo(
    () => buildUserTeam(run.draft.roster, run.difficulty, { mode: run.mode }),
    [run.draft.roster, run.difficulty, run.mode],
  );

  const slots = rosterSlots(run.draft.roster).filter((s) => s.card);
  const org = run.draft.roster.org ? orgById.get(run.draft.roster.org.refId) : undefined;
  const specials = team.specialIds
    .map((id) => specialCardById.get(id))
    .filter((sp): sp is NonNullable<typeof sp> => Boolean(sp));

  const readout = useMemo(() => {
    const lines: string[] = [];
    if (run.showOverall) {
      const entries = Object.entries(team.stats) as [StatKey, number][];
      const top = entries.reduce((a, b) => (b[1] > a[1] ? b : a));
      const low = entries.reduce((a, b) => (b[1] < a[1] ? b : a));
      lines.push(REVIEW.statHigh[top[0]]);
      if (low[0] !== top[0]) lines.push(REVIEW.statLow[low[0]]);
    }
    lines.push(REVIEW.chemistryLine(CHEM_TIERS[team.chemistry.tier] ?? team.chemistry.tier));
    // Org buffs are hidden information on blackout runs.
    if (org && run.showOverall) {
      lines.push(REVIEW.orgBrings(org.name, STAT_LABELS[org.buffType].toLowerCase(), org.buffLevel));
    }
    if (specials.length > 0) {
      lines.push(specials.length === 1 ? REVIEW.oneSpecial : REVIEW.manySpecials(specials.length));
    }
    return lines;
  }, [team, org, specials, run.showOverall, REVIEW, STAT_LABELS, CHEM_TIERS]);

  // Job: one last look at the team, then start the tournament. The team
  // overall is the figure of the screen and Start Tournament the one action;
  // the build-up, chemistry and special effects are one board under it, and
  // the analyst's lines are plain text beside the pitch.
  //
  // Phone (mobile redesign, stage 2): the first screen is the pitch and the
  // team overall with its build-up; chemistry, the special effects and the
  // analyst's lines follow. The two desktop columns dissolve (`contents`) so
  // the numbers board can sit between the pitch and the readout. The strip of
  // six cards under them repeated the pitch and is desktop only. Start
  // Tournament is the screen's one action, on ground (`.action-dock`).
  const start = () => {
    sfx.start();
    // rc9 duel-ui: a duel's draft ends here; PlayView takes the player to /duel.
    if (run.duelMatch) {
      finishDuelDraft();
      return;
    }
    startTournament();
  };
  const startLabel = run.duelMatch
    ? run.duelMatch.league
      ? DUEL_MATCH_UI.lockLeague
      : run.duelMatch.role === "challenger"
      ? DUEL_MATCH_UI.lockChallenger
      : DUEL_MATCH_UI.lockOpponent
    : run.mode === "challenge"
      ? run.challengeId && challengeById.get(run.challengeId)?.kind === "draft"
        ? CHALLENGES_UI.checkDraft
        : CHALLENGES_UI.toMatch
      : REVIEW.startTournament;

  return (
    <div className="rise-in">
      <RunStepper run={run} />
      {run.mode === "challenge" ? <ChallengeGoals challengeId={run.challengeId} /> : null}
      <SectionTitle kicker={REVIEW.subtitle} title={REVIEW.title} className="mb-4 max-sm:hidden sm:mb-6" />

      {/* Phone compact Rating + Chemistry summary strip above the pitch */}
      <div className="panel mb-3 flex items-center justify-between gap-3 px-3.5 py-2.5 sm:hidden">
        <div className="flex items-baseline gap-2">
          <span className="display text-3xl font-bold leading-none tabular-nums text-ink">
            {run.showOverall ? displayTeamOverall(team.rating) : "??"}
          </span>
          <span className="kicker">{REVIEW.teamOverall}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="display text-sm font-bold tabular-nums text-good">{team.chemistry.percent}%</span>
          <Badge tone={team.chemistry.percent >= 62 ? "good" : team.chemistry.percent >= 40 ? "blue" : "neutral"}>
            {CHEM_TIERS[team.chemistry.tier] ?? team.chemistry.tier}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        {/* Field + readout */}
        <div className="max-sm:contents">
          <FieldView
            roster={run.draft.roster}
            showOverall={run.showOverall}
            showBench={!isQuick}
            className="mx-auto w-full max-w-md lg:max-w-none"
          />

          {/* Phone 2-tab switcher below the pitch so Ratings/Specials and Chemistry/Analysis never stack long */}
          <div role="tablist" aria-label={REVIEW.title} className="mobile-tabs-scroll flex min-w-0 max-w-full border-b border-line max-sm:order-2 sm:hidden">
            {(
              [
                { key: "ratings" as const, label: REVIEW.tabRatings },
                { key: "notes" as const, label: REVIEW.tabNotes },
              ]
            ).map((item) => {
              const active = mobileTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTab(item.key)}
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

          <div className={cx("max-sm:order-4 max-sm:mb-4", mobileTab !== "notes" && "max-sm:hidden")}>
            <h3 className="display text-base uppercase leading-none text-ink sm:mt-6 sm:text-lg">{REVIEW.readout}</h3>
            <ul className="mt-2 border-t border-line sm:mt-3">
              {readout.map((line, i) => (
                <li key={i} className="border-b border-line py-2 text-xs leading-relaxed text-sub sm:py-2.5 sm:text-sm">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Numbers column: one board, three parts divided by hairlines. */}
        <div className="space-y-4 max-sm:contents">
          <Panel strong className="divide-y divide-line max-sm:order-3">
            <div className={cx(`grid ${run.showOverall ? "grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-[auto_minmax(0,1fr)]"} items-center gap-x-6 gap-y-3 p-3.5 sm:gap-x-10 sm:gap-y-4 sm:p-5`, mobileTab !== "ratings" && "max-sm:hidden")}>
              <div className="max-sm:hidden">
                <p className="display text-6xl font-bold leading-[0.9] text-ink sm:text-7xl">
                  {run.showOverall ? displayTeamOverall(team.rating) : "??"}
                </p>
                <p className="mt-2 max-w-[6.5rem] text-xs leading-snug text-sub sm:max-w-none">{REVIEW.teamOverall}</p>
              </div>
              {run.showOverall ? (
                <OverallParts rating={team.rating} quick={isQuick} />
              ) : (
                <p className="text-sm leading-relaxed text-sub">{run.duelMatch ? DUEL_MATCH_UI.overallSecretHint /* rc9 duel-ui */ : REVIEW.hiddenNote}</p>
              )}
            </div>

            <div className={cx("p-3.5 sm:p-5", mobileTab !== "notes" && "max-sm:hidden")}>
              <div className="mb-2.5 flex items-center justify-between gap-3 sm:mb-3">
                <h3 className="display text-base uppercase leading-none text-ink sm:text-lg">{REVIEW.chemistry}</h3>
                <Badge tone={team.chemistry.percent >= 62 ? "good" : team.chemistry.percent >= 40 ? "blue" : "neutral"}>
                  {CHEM_TIERS[team.chemistry.tier] ?? team.chemistry.tier}
                </Badge>
              </div>
              <ProgressBar value={team.chemistry.percent / 100} tone="good" label={REVIEW.chemistry} />
              {team.chemistry.items.length > 0 ? (
                <ul className="mt-2.5 grid grid-cols-1 gap-x-10 sm:mt-3 sm:grid-cols-2">
                  {team.chemistry.items.slice(0, 6).map((item, i) => (
                    <li key={i} className="flex items-center justify-between gap-3 py-1 text-xs text-sub sm:text-sm">
                      <span className="truncate">{item.label}</span>
                      <span className="display shrink-0 font-bold text-good">+{item.points}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-xs leading-relaxed text-sub sm:mt-3 sm:text-sm">{REVIEW.noChemistry}</p>
              )}
            </div>

            {specials.length > 0 ? (
              <div className={cx("p-3.5 sm:p-5", mobileTab !== "ratings" && "max-sm:hidden")}>
                <h3 className="display text-base uppercase leading-none text-ink sm:text-lg">{REVIEW.specialEffects}</h3>
                <ul className="mt-2.5 space-y-2.5 sm:mt-3 sm:space-y-3">
                  {specials.map((sp) => (
                    <li key={sp.id} className="text-xs leading-relaxed sm:text-sm">
                      <span className="display block font-semibold uppercase leading-tight text-ink">
                        {/* Hidden runs show the EFFECT, never which card it is */}
                        {run.showOverall ? sp.title : "???"}
                      </span>
                      <span className="text-sub">{sp.effect.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Panel>

          <Button heavy variant="primary" size="lg" full className="max-sm:hidden" onClick={start}>
            {startLabel}
          </Button>
        </div>
      </div>

      {/* Cards strip — fluid cards inside capped cells (mobile fix, v0.7.0):
          a fixed size="sm" card (w-32) overflowed its 3-column mobile track
          and the cards overlapped. This uses the SAME proven fluid + max-width
          wrapper the draft and results screens already use — the card
          internals are untouched, so no other view changes. */}
      <div className="mt-8 grid grid-cols-3 gap-2 max-sm:hidden md:gap-3 lg:grid-cols-6">
        {slots.map((s) => {
          const fromLineupId = run.draft.roster[s.slot]?.fromLineupId;
          const lu = fromLineupId ? lineupById.get(fromLineupId) : undefined;
          return (
            <div key={s.slot} className="mx-auto w-full max-w-32">
              <GameCard
                card={s.card!}
                showOverall={run.showOverall}
                maskOrgId={lu?.orgId}
                maskSeasonId={lu?.seasonId}
                size="sm"
                fluid
              />
            </div>
          );
        })}
      </div>

      {/* Phone: the one action, a direct child of the root so the whole page
          carries it (see `.action-dock`). */}
      <div className="action-dock sm:hidden">
        <Button heavy variant="primary" size="lg" full onClick={start}>
          {startLabel}
        </Button>
      </div>
    </div>
  );
}
