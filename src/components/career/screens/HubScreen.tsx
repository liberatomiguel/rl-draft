"use client";

/**
 * HQ as two columns that each keep their own height, so the day's card is as
 * tall as what it says: the day (where every decision is answered) over the
 * squad and the news; beside them the money, the season's goal, what to buy
 * next, the mail and the table.
 */

import { useRouter } from "next/navigation";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useEffect, useMemo } from "react";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { pendingDecisionsOf } from "@/store/careerDecisions";
import { followCardOf } from "@/store/careerSunday";
import { useCareerSave, userTeamPreview } from "@/components/career/careerUi";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { MoneyBoard } from "@/components/career/hub/MoneyBoard";
import { NextUpgrade } from "@/components/career/hub/NextUpgrade";
import { NewsCardCompact } from "@/components/career/news/NewsFeed";
import { NowLocker } from "@/components/career/locker/NowLocker";
import { DecisionBlock } from "@/components/career/hub/DecisionBlock";
import { InboxBoard } from "@/components/career/hub/HubLists";
import { LeagueSnapshot, leagueTableOf } from "@/components/career/hub/LeagueSnapshot";
import { SavesNotice } from "@/components/career/hub/SavesNotice";
import { SeasonGoalBlock } from "@/components/career/hub/SeasonGoalBlock";
import { SquadBlock } from "@/components/career/hub/SquadBlock";
import { TrainingReportRow } from "@/components/career/training/TrainingReportModal";
import { NowFollow } from "@/components/career/hub/SundayCard";
import { UpdateNotice22 } from "@/components/career/hub/UpdateNotice22";
import { ErrorBanner } from "@/components/career/hub/hubShared";
import { Panel } from "@/components/ui/Panel";
import { HubWorld } from "@/components/career/hub/HubWorld";
import { EraPick } from "@/components/saga/SagaCard";
import { useCareerStore } from "@/store/careerStore";

export function HubScreen() {
  const copy = useCopy();
  const C = useActiveCareerCopy();
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  const save = useCareerSave();
  const router = useRouter();
  const pickEraGoal = useCareerStore((s) => s.pickEraGoal);
  // On a phone the upgrades live in Finances alone, so a letter's link to them goes there.
  useEffect(() => {
    if (window.location.hash === "#career-progression" && window.matchMedia("(max-width: 639px)").matches) router.replace("/career/finances?part=build");
  }, [router]);
  const phone = usePhoneView(["team", "mail"] as const);
  const team = useMemo(() => (save ? userTeamPreview(save) : null), [save]);

  if (!mounted || !save || !team) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="h-96 animate-pulse rounded-2xl bg-white/5 lg:col-span-8" />
          <div className="h-96 animate-pulse rounded-2xl bg-white/5 lg:col-span-4" />
        </div>
        <div className="h-60 animate-pulse rounded-2xl bg-white/5" />
      </div>
    );
  }

  const follow = save.phase === "seasonReview" ? followCardOf(save) : null;
  const asks = pendingDecisionsOf(save).length > 0;

  return (
    <div className="mx-auto max-w-6xl space-y-3 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-6">
      <ErrorBanner className="!mb-0" />
      <div className="sm:hidden">
        <PhoneTabs
          label={C.hub.title}
          value={phone.view}
          onChange={phone.setView}
          items={[{ value: "team", label: C.hub.tabTeam }, { value: "mail", label: C.hub.tabMail }]}
          className="!mb-0"
        />
      </div>
      {follow ? <Panel className={cx("p-4 sm:p-6", phone.only("team"))}><NowFollow save={save} C={C} out={null} follow={follow} /></Panel> : null}

      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        <div data-tour="hub-day" className="flex min-w-0 flex-col gap-3 max-sm:contents sm:gap-4 lg:col-span-8 [&>*:last-child]:flex-1">
          <div className={cx("contents", phone.only("team"))}>
            <DecisionBlock save={save} C={C} />
            <EraPick saga={save.saga} s={save.clock.seasonIndex} mode="manager" onPick={pickEraGoal} />
            <NowLocker save={save} C={C} />
            {/* A phone asks one thing at a time: a notice waits for the decision above it. */}
            <div className={cx("contents", asks && "max-sm:hidden")}>
              <UpdateNotice22 save={save} fallback={<SavesNotice clock={save.clock} startSeasonIndex={save.startSeasonIndex ?? 0} />} />
            </div>
            <SquadBlock save={save} C={C} team={team} chemTiers={copy.CHEM_TIERS} />
            {/* Under the squad: it comes and goes as the days pass, and above it pushed the three cards. */}
            <TrainingReportRow />
          </div>
          {/* The open story's picture takes what the other column has over this one. */}
          <NewsCardCompact save={save} C={C} lang={lang} rows={leagueTableOf(save, C) ? 6 : 4} className={cx("max-sm:order-1", phone.only("mail"))} />
        </div>
        <div className="flex min-w-0 flex-col gap-3 max-sm:contents sm:gap-4 lg:col-span-4">
          {/* A phone reads the balance in its top bar, which opens Finances. */}
          <MoneyBoard save={save} C={C} />
          <div className={cx("contents", phone.only("team"))}>
            <SeasonGoalBlock save={save} C={C} />
            <HubWorld save={save} C={C} />
          </div>
          <NextUpgrade save={save} C={C} />
          <div className={cx("contents", phone.only("mail"))}>
            {/* A phone has the inbox in the envelope of the top bar. */}
            <div className="contents max-sm:hidden"><InboxBoard save={save} C={C} /></div>
            <LeagueSnapshot save={save} C={C} />
          </div>
        </div>
      </div>
    </div>
  );
}
