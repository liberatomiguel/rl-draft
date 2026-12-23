"use client";

/**
 * The Home's board of the community: the Discord and the invitation (the game's
 * own link). On the shared path: no dataset and no run store here.
 */

import { Suspense, lazy, useState } from "react";
import { SITE } from "@/config/site";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { BoardHead } from "@/components/ui/BoardHead";
import { ChevronRightIcon, DiscordIcon, TeamIcon as InviteIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { InviteSheet } from "./InviteSheet";
import { useReferral } from "./useReferral";
import { cosmeticById } from "@/data/cosmetics";
import { FRIENDS_GOAL, PARTY_LEADER_ID } from "@/lib/referral";

// rc9 SHARE: the dev server's share preview bench (window.__rdShare). The
// branch is constant-folded away in a production build, the chunk with it.
const SharePreviewDev =
  process.env.NODE_ENV === "development" ? lazy(() => import("./SharePreviewDev").then((m) => ({ default: m.SharePreviewDev }))) : null;

const ROW = "row-link -mx-2 min-h-14 !w-[calc(100%+1rem)] rounded-lg px-2 py-2 text-[15px] font-semibold text-ink";

export function FriendsSection({ className }: { className?: string }) {
  const { SHARE_UI: S, COSMETICS, HOME } = useCopy();
  // Friends who came through the player's links (signed in, production build).
  const referral = useReferral(true);
  const bannerName = cosmeticById.has(PARTY_LEADER_ID)
    ? ((COSMETICS.items as Record<string, { name: string } | undefined>)[PARTY_LEADER_ID]?.name ?? null)
    : null;
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <>
      <Panel className={cx("p-4 sm:p-5", className)}>
        <BoardHead title={S.sectionFriends} />
        {SITE.discordUrl ? (
          <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className={ROW}>
            <DiscordIcon className="size-6 text-[#8b96ff]" />
            <span className="min-w-0 flex-1">{HOME.joinDiscord}</span>
            <ChevronRightIcon className="row-chevron size-4" />
          </a>
        ) : null}
        <button type="button" className={ROW} onClick={() => setInviteOpen(true)}>
          <InviteIcon className="size-6 shrink-0 text-blue-bright" />
          <span className="min-w-0 flex-1">
            {S.inviteButton}
            {referral.signedIn && referral.count !== null ? (
              <span className="mt-0.5 block text-[13px] font-normal text-sub">
                {bannerName ? S.referralGoal(referral.count, FRIENDS_GOAL, bannerName) : S.referralCount(referral.count)}
              </span>
            ) : null}
          </span>
          <ChevronRightIcon className="row-chevron size-4" />
        </button>
      </Panel>
      {/* rc9 SHARE (#255): the invitation is a message and the link, no image. */}
      <InviteSheet open={inviteOpen} onClose={() => setInviteOpen(false)} />
      {SharePreviewDev ? (
        <Suspense fallback={null}>
          <SharePreviewDev />
        </Suspense>
      ) : null}
    </>
  );
}
