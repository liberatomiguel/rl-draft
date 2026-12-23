"use client";

/** The achievements in short: the last ones earned, and how far each group is. The full list is /achievements. */

import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { achievements } from "@/data/catalog";
import { CAREER_ACHIEVEMENTS } from "@/data/career/achievements";
import { formatDate } from "@/lib/util";
import { AchievementIcon } from "@/components/AchievementIcon";
import { achievementStyle } from "@/components/achievementStyle";
import { AchievementCard } from "@/components/AchievementsGrid";
import { AppLink } from "@/components/ui/AppLink";

const LATEST = 3;

export function ProfileFeats({ earned, careerMarks }: { earned: Record<string, string>; careerMarks: readonly string[] | undefined }) {
  const { ACH_UI } = useCopy();
  const latest = achievements
    .filter((d) => earned[d.id])
    .sort((a, b) => earned[b.id].localeCompare(earned[a.id]))
    .slice(0, LATEST);
  const marks = new Set(careerMarks ?? []);
  const groups = [...new Set(achievements.map((d) => d.group))].map((g) => {
    const defs = achievements.filter((d) => d.group === g);
    return { key: g as string, title: ACH_UI.groups[g] ?? g, have: defs.filter((d) => earned[d.id]).length, of: defs.length };
  });
  if (FEATURES.careerMode) groups.push({ key: "career", title: ACH_UI.careerGroup, have: CAREER_ACHIEVEMENTS.filter((d) => marks.has(d.id)).length, of: CAREER_ACHIEVEMENTS.length });
  return (
    <div>
      {latest.length > 0 ? (
        <div className="mb-4 grid grid-cols-1 gap-x-8 sm:mb-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((d) => (
            <AchievementCard
              key={d.id}
              earned
              style={achievementStyle(d)}
              icon={<AchievementIcon group={d.group} className="h-5 w-5" />}
              title={ACH_UI.items[d.id]?.name ?? d.title}
              tier={ACH_UI.careerTier[d.category] ?? achievementStyle(d).label}
              body={ACH_UI.items[d.id]?.desc ?? d.description}
              foot={formatDate(earned[d.id])}
            />
          ))}
        </div>
      ) : null}
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {groups.map((g) => (
          <li key={g.key}>
            <AppLink href="/achievements" className="panel flex h-full flex-col justify-between p-3 transition-colors hover:!border-line-strong sm:p-4">
              <span className="flex items-start justify-between gap-2">
                <span className="text-[15px] font-semibold leading-tight text-ink">{g.title}</span>
                <span className="shrink-0 text-sm tabular-nums text-sub">{g.have}/{g.of}</span>
              </span>
              <span aria-hidden className="mt-3 block h-1.5 overflow-hidden rounded-sm bg-white/[0.07]">
                <span className="block h-full bg-good" style={{ width: `${(g.have / g.of) * 100}%` }} />
              </span>
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
