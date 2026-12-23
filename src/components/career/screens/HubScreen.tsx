"use client";

/**
 * HQ as a set of boards of different shapes: the day's card, where every
 * decision is answered, with the money and the season's goal beside it; the
 * squad across the page; the news with the table, what to buy next with the mail.
 */

import { useMemo } from "react";
import { useCopy } from "@/content/copy";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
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
import { NowFollow } from "@/components/career/hub/SundayCard";
import { UpdateNotice22 } from "@/components/career/hub/UpdateNotice22";
import { ErrorBanner } from "@/components/career/hub/hubShared";
import { Panel } from "@/components/ui/Panel";

export function HubScreen() {
  const copy = useCopy();
  const C = useActiveCareerCopy();
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  const save = useCareerSave();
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

  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <ErrorBanner className="!mb-0" />
      {follow ? <Panel className="p-4 sm:p-6"><NowFollow save={save} C={C} out={null} follow={follow} /></Panel> : null}

      {/* The day and its decision, with the money and the season beside it. */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div data-tour="hub-day" className="flex min-w-0 flex-col gap-4 lg:col-span-8 [&>*:first-child]:flex-1">
          <DecisionBlock save={save} C={C} />
          <NowLocker save={save} C={C} />
          <UpdateNotice22 save={save} fallback={<SavesNotice clock={save.clock} startSeasonIndex={save.startSeasonIndex ?? 0} />} />
        </div>
        <div className="grid min-w-0 gap-4 sm:max-lg:grid-cols-2 lg:col-span-4 lg:grid-rows-[auto_1fr]">
          <MoneyBoard save={save} C={C} />
          <SeasonGoalBlock save={save} C={C} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 [&>*]:min-w-0">
        <SquadBlock save={save} C={C} team={team} chemTiers={copy.CHEM_TIERS} className="lg:col-span-8" />
        <div className="flex flex-col gap-4 lg:col-span-4 [&>*]:flex-1">
          <NextUpgrade save={save} C={C} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 [&>*]:min-w-0">
        {/* More headlines when the table makes the column beside it taller. */}
        <NewsCardCompact save={save} C={C} lang={lang} rows={leagueTableOf(save, C) ? 5 : 2} />
        <div className="flex flex-col gap-4 [&>section:last-child]:flex-1">
          <InboxBoard save={save} C={C} />
          <LeagueSnapshot save={save} C={C} />
        </div>
      </div>
    </div>
  );
}
