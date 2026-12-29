"use client";

/**
 * The Home's community row: the Discord on its own colour, and the invitation
 * (the game's own link). On the shared path: no dataset and no run store here.
 */

import { Suspense, lazy, useState } from "react";
import { SITE } from "@/config/site";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { DiscordIcon, TeamIcon as InviteIcon } from "@/components/ui/icons";
import { InviteSheet } from "./InviteSheet";
import { useReferral } from "./useReferral";
import { cosmeticById } from "@/data/cosmetics";
import { FRIENDS_GOAL, PARTY_LEADER_ID } from "@/lib/referral";

// rc9 SHARE: the dev server's share preview bench (window.__rdShare). The
// branch is constant-folded away in a production build, the chunk with it.
const SharePreviewDev =
  process.env.NODE_ENV === "development" ? lazy(() => import("./SharePreviewDev").then((m) => ({ default: m.SharePreviewDev }))) : null;

const LINK = "!flex min-h-14 w-full items-center !justify-start gap-3 rounded-xl px-4 text-left text-base font-semibold transition-colors max-sm:min-h-12 max-sm:gap-2 max-sm:px-3 max-sm:text-sm max-sm:leading-tight sm:px-5";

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
      <div className={cx("grid gap-3 max-sm:grid-cols-2 max-sm:gap-2 sm:gap-4 lg:grid-cols-2", className)}>
        {SITE.discordUrl ? (
          <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className={cx(LINK, "bg-[#5865f2] text-white hover:bg-[#4b57dd]")}>
            <DiscordIcon className="size-6 shrink-0" />
            {HOME.joinDiscord}
          </a>
        ) : null}
        <button type="button" className={cx(LINK, "panel hover:border-line-strong")} onClick={() => setInviteOpen(true)}>
          <InviteIcon className="size-5 shrink-0" />
          {S.inviteButton}
        </button>
        {referral.signedIn && referral.count ? (
          <p className="text-[13px] text-sub max-sm:col-span-2 lg:col-span-2">
            {bannerName ? S.referralGoal(referral.count, FRIENDS_GOAL, bannerName) : S.referralCount(referral.count)}
          </p>
        ) : null}
      </div>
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
