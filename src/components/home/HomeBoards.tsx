"use client";

/**
 * Everything under the Home's two leads: online play, the third mode, beside
 * the challenges and today's two games; the missions beside the player's pages.
 */

import type { ComponentType, ReactNode } from "react";
import { useCopy } from "@/content/copy";
import { COUNTS, isNationalSpecialId } from "@/data/counts";
import { challenges } from "@/data/catalog";
import { rankForXp } from "@/engine/progression";
import { FEATURES } from "@/config/balance";
import { rankSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";
import { useProfileStore } from "@/store/profileStore";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon, CollectionIcon, ProfileIcon, StarIcon, SwordsIcon, TargetIcon, TeamIcon, TrophyIcon } from "@/components/ui/icons";

type Icon = ComponentType<{ className?: string }>;

const TITLE = "display font-bold uppercase leading-none";
const CHEVRON = "size-5 shrink-0 text-sub transition-colors group-hover:text-ink";

/** Playing with friends, on the paper ground no other board has: both rooms, each its own way in. */
export function OnlineBoard() {
  const { HOME, NAV, SHARE_UI } = useCopy();
  const rooms: { href: string; title: string; line: string; Icon: Icon }[] = [
    ...(FEATURES.friendsLeague ? [{ href: "/league", title: SHARE_UI.leagueTitle, line: HOME.leagueLine, Icon: TeamIcon }] : []),
    { href: "/duel", title: SHARE_UI.duelTitle, line: HOME.duelLine, Icon: SwordsIcon },
  ];
  return (
    <section className="flex min-w-0 flex-col rounded-[14px] bg-paper p-4 text-paper-ink sm:p-6">
      <h2 className={cx(TITLE, "text-[2rem] sm:text-[2.6rem]")}>{NAV.online}</h2>
      <div className="mt-4 grid flex-1 gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-4">
        {rooms.map(({ href, title, line, Icon }) => (
          <AppLink key={href} href={href} className="group !flex min-w-0 items-center !justify-start gap-4 rounded-xl bg-paper-ink px-4 py-4 text-paper transition-colors hover:bg-[#1c2130] sm:px-5 sm:py-7">
            <Icon className="size-9 shrink-0 sm:size-11" />
            <span className="min-w-0 flex-1">
              <span className="display block text-lg font-bold leading-tight sm:text-xl">{title}</span>
              <span className="mt-1 block text-sm leading-snug text-paper/75">{line}</span>
            </span>
            <ChevronRightIcon className="size-5 shrink-0" />
          </AppLink>
        ))}
      </div>
    </section>
  );
}

export function ChallengesBoard() {
  const { HOME } = useCopy();
  const mounted = useMounted();
  const cleared = useProfileStore((s) => s.challengesCompleted);
  const done = mounted ? challenges.filter((c) => cleared[c.id]).length : 0;
  return (
    <AppLink href="/challenges" className="group !flex min-w-0 items-center !justify-start gap-3.5 rounded-[14px] bg-[#16224d] px-4 py-4 text-ink transition-colors hover:bg-[#1b2a5e] sm:px-5 sm:py-5">
      <TargetIcon className="size-7 shrink-0" />
      <span role="heading" aria-level={2} className={cx(TITLE, "min-w-0 flex-1 text-xl")}>{HOME.challenges}</span>
      <span className="text-sm font-semibold tabular-nums text-sub">{done} / {challenges.length}</span>
      <ChevronRightIcon className={CHEVRON} />
    </AppLink>
  );
}

/** Today's two games, one quiet row each. */
export function TodayBoard({ children }: { children: ReactNode }) {
  const { HOME } = useCopy();
  return <section aria-label={HOME.today} className="panel flex min-w-0 flex-1 flex-col p-1.5">{children}</section>;
}

/** Its name, and what today already has. */
export function TodayRow({ title, Icon, state, action, disabled, onClick, ...warm }: {
  title: string;
  Icon: Icon;
  /** Its result or streak. */
  state?: ReactNode;
  /** What pressing does, while there is something left to play. */
  action: string;
  disabled?: boolean;
  onClick: () => void;
  onPointerEnter?: (e: React.PointerEvent) => void;
  onFocus?: () => void;
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} {...warm} className={cx("group flex min-h-11 w-full flex-1 items-center gap-3 rounded-lg px-2.5 text-left text-sub transition-colors sm:px-3.5", !disabled && "hover:bg-white/[0.06] hover:text-ink")}>
      <Icon className="size-5 shrink-0" />
      <span className={cx("min-w-0 flex-1 text-sm font-semibold leading-tight", !disabled && "text-ink")}>{title}</span>
      <span className="flex shrink-0 items-center gap-3 text-sm font-semibold">
        {state}
        {disabled ? null : <span>{action}</span>}
      </span>
    </button>
  );
}

function PageTile({ href, title, fact, mark }: { href: string; title: string; fact: ReactNode; /** An icon, or the player's rank. */ mark: ReactNode }) {
  return (
    <AppLink href={href} className="panel group !flex min-w-0 items-center !justify-start gap-3 px-3.5 py-3 transition-colors hover:border-line-strong max-[359px]:gap-1.5 max-[359px]:px-2.5 md:max-lg:gap-1.5 md:max-lg:px-2.5 lg:gap-4 lg:px-5">
      <span className="grid size-9 shrink-0 place-items-center text-blue-bright">{mark}</span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-tight text-ink sm:text-base">{title}</span>
        <span className="mt-1 block min-h-5 text-sm leading-5 tabular-nums text-sub">{fact}</span>
      </span>
    </AppLink>
  );
}

/** The rank's emblem; a plain icon if it has no art. */
function RankMark({ id }: { id: string }) {
  const src = rankSrc("menu", id);
  // eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts
  return src ? <img src={src} alt="" className="size-9 object-contain" /> : <ProfileIcon className="size-7" />;
}

/** The player's own pages, each with where it stands. */
export function PlayerPages() {
  const { HOME } = useCopy();
  const mounted = useMounted();
  const xp = useProfileStore((s) => s.xp);
  const mmr = useProfileStore((s) => s.mmr);
  const unlocked = useProfileStore((s) => s.unlockedSpecials);
  const achieved = useProfileStore((s) => s.achievements);
  const rank = rankForXp(xp);
  const cards = Object.keys(mounted ? unlocked : {}).filter((id) => !isNationalSpecialId(id)).length;
  const of = (n: number, total: number) => (mounted ? `${Math.min(n, total)} / ${total}` : null);
  return (
    <nav aria-label={HOME.yourProgress} className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
      <PageTile href="/collection" title={HOME.collection} fact={of(cards, COUNTS.specialCards)} mark={<CollectionIcon className="size-7" />} />
      <PageTile href="/achievements" title={HOME.achievements} fact={of(Object.keys(achieved).length, COUNTS.achievements)} mark={<StarIcon className="size-7" />} />
      <PageTile href="/leaderboards" title={HOME.leaderboards} fact={mounted ? `${mmr} MMR` : null} mark={<TrophyIcon className="size-7" />} />
      <PageTile href="/profile" title={HOME.profile} fact={mounted ? rank.label : null} mark={mounted ? <RankMark id={rank.id} /> : null} />
    </nav>
  );
}
