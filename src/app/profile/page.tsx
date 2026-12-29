"use client";

/**
 * Profile. The banner is the player: name, title, badges, rank and rating,
 * each cosmetic opening the locker on its kind. Then the season (the rank
 * track and the rating), the showcase (special cards, badges), the statistics,
 * the achievements in short and the last runs. The boards live in
 * `components/profile`; the full lists are Collection and Achievements.
 */

import { AppLink } from "@/components/ui/AppLink";
import { useState } from "react";
import { FEATURES } from "@/config/balance";
import { SEASON } from "@/config/season";
import { COUNTS } from "@/data/counts";
import type { CosmeticKind } from "@/data/cosmetics";
import { useCopy } from "@/content/copy";
import { MAX_BADGES, resolveEquipped, unseenOfKind, unseenOwnedIds } from "@/engine/cosmetics";
import { rankForXp } from "@/engine/progression";
import type { Placement, RunHistoryEntry } from "@/engine/types";
import { cx, formatDate } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { useMounted } from "@/store/useMounted";
import { selectChampionships, useProfileStore } from "@/store/profileStore";
import { useAccountStore } from "@/store/accountStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BackToMenu } from "@/components/layout/LeaveRunGuard";
import { Modal } from "@/components/ui/Modal";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { PhoneFold } from "@/components/ui/PhoneFold";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { Toggle } from "@/components/ui/Toggle";
import { FieldView } from "@/components/cards/FieldView";
import { achievementTotals } from "@/components/AchievementsGrid";
import { BadgesBoard, SpecialsBoard } from "@/components/profile/ProfileShowcase";
import { LifetimeStats, SeasonBoard } from "@/components/profile/ProfileStats";
import { CarBoard } from "@/components/profile/CarBoard";
import { ProfileFeats } from "@/components/profile/ProfileFeats";
import { ChevronRightIcon } from "@/components/ui/icons";
import { AccountSection, ConnectProviders, ProfileNickname } from "@/components/AccountSection";
import { BadgeEmblem, BannerSurface, TitleTag, useCosmeticCopy } from "@/components/cosmetics/CosmeticViews";
import { CosmeticsLockerModal, NewDot } from "@/components/cosmetics/CosmeticsLocker";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { SeasonRecap } from "@/components/screens/SeasonRecap";
import { SeasonRankTrack } from "@/components/cosmetics/SeasonRankTrack";

/** rc.5: hero badge boxes (px) — the featured one a step up. Layout, not gameplay. */
/** The runs listed before "View more". */
const RUNS_SHOWN = 5;
const RUNS_MAX = 10;

const HERO_FEATURED_PX = 56;
const HERO_BADGE_PX = 44;

/** The page's views on a phone, under the banner. */
const VIEWS = ["season", "showcase", "stats", "achievements"] as const;

/** The quiet text actions under the rank bar (sign out, connect, change banner). */
const HERO_LINK = "text-xs text-sub underline-offset-2 transition-colors hover:text-ink hover:underline focus-visible:text-ink focus-visible:underline";

export default function ProfilePage() {
  const { PROFILE_UI: P, DIFFICULTY_LABELS, LEADERBOARDS_UI: L, SEASON_RECAP: R, COSMETICS: CC } = useCopy();
  const mounted = useMounted();
  const profile = useProfileStore();
  const titles = useProfileStore(selectChampionships);
  const accountStatus = useAccountStore((s) => s.status);
  const accountEmail = useAccountStore((s) => s.session?.user.email ?? null);
  const accountSignOut = useAccountStore((s) => s.signOut);
  const accountDelete = useAccountStore((s) => s.deleteAccount);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [recapRun, setRecapRun] = useState<RunHistoryEntry | null>(null);
  const [replayRecap, setReplayRecap] = useState(false);
  const [locker, setLocker] = useState<CosmeticKind | null>(null);
  const cosmeticCopy = useCosmeticCopy();
  const [allRuns, setAllRuns] = useState(false);
  const phone = usePhoneView(VIEWS);

  if (!mounted) {
    return <div className="h-96 animate-pulse rounded-2xl bg-white/5" aria-busy />;
  }

  const signedIn = accountStatus === "signedIn";
  const rank = rankForXp(profile.xp);
  const shown = resolveEquipped(profile.cosmetics);
  const unseen = unseenOwnedIds(profile.cosmetics).length;
  const fresh = {
    title: unseenOfKind(profile.cosmetics, "title").length > 0,
    badge: unseenOfKind(profile.cosmetics, "badge").length > 0,
    banner: unseenOfKind(profile.cosmetics, "banner").length > 0,
  };
  const earned = profile.achievements;
  // rc.36 (UX-05): the draft set plus Road to Worlds' marks (the list's mode filter).
  const achTotals = achievementTotals(earned, profile.careerMarks);
  const lastDelta = profile.season.ratingHistory[0]?.delta ?? null;
  const openLocker = (kind: CosmeticKind) => {
    sfx.click();
    setLocker(kind);
  };

  // Playtest build: no cosmetics (locker, badges, title, banner) or season extras.
  const extras = !FEATURES.playtest;

  return (
    <div className="rise-in">
      <BackToMenu />
      <SectionTitle
        title={P.title}
        right={
          extras ? (
          <Button variant="secondary" size="sm" onClick={() => openLocker("title")} className="relative">
            <LockerGlyph /> {P.openLocker}
            {unseen > 0 ? <NewDot className="absolute -right-1 -top-1 !h-2.5 !w-2.5" label={CC.newItems} /> : null}
          </Button>
          ) : undefined
        }
        className="mb-5 max-sm:mb-3"
      />

      {/* ---- HERO (the v2 banner, with every cosmetic slot tappable) --------- */}
      <BannerSurface banner={extras ? shown.banner : null} glow className="mb-6 rounded-xl max-sm:mb-3 border border-line-strong" plainClassName="panel-strong">
        <div className="flex items-start gap-3 p-4 max-sm:gap-2.5 max-sm:p-3 sm:items-center sm:gap-6 sm:p-5">
          <RankBadge rank={rank} variant="menu" size="lg" className="max-sm:!size-12" />

          <div className="w-full min-w-0 flex-1">
            <div className="mb-3 flex items-start justify-between gap-3 max-sm:mb-2 max-sm:gap-2 sm:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {signedIn ? (
                    <ProfileNickname />
                  ) : (
                    <p className="display truncate text-2xl font-bold uppercase tracking-wide text-ink sm:text-3xl md:text-4xl">{P.guest}</p>
                  )}
                {/* rc.23: the badges sit by the NAME, on the dark reading
                    zone of the banner (Miguel); the featured one leads. */}
                {extras ? (
                <div className="relative flex shrink-0 sm:ml-1 items-center gap-1">
                  {shown.badges.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => openLocker("badge")}
                      title={i === 0 ? `${CC.featured}: ${cosmeticCopy.name(b.id)}` : cosmeticCopy.name(b.id)}
                      className="flex shrink-0 items-center justify-center rounded-md outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-orange/70"
                    >
                      <BadgeEmblem badge={b} size={i === 0 ? HERO_FEATURED_PX : HERO_BADGE_PX} />
                    </button>
                  ))}
                  {shown.badges.length < MAX_BADGES ? (
                    <button
                      type="button"
                      onClick={() => openLocker("badge")}
                      title={P.addBadge}
                      className="flex items-center justify-center rounded-lg border border-dashed border-line-strong text-faint transition-colors hover:border-orange/50 hover:text-sub max-sm:!size-11"
                      style={{ width: shown.badges.length === 0 ? HERO_FEATURED_PX : HERO_BADGE_PX, height: shown.badges.length === 0 ? HERO_FEATURED_PX : HERO_BADGE_PX }}
                    >
                      <span className="text-base leading-none">+</span>
                    </button>
                  ) : null}
                  {fresh.badge ? <NewDot className="absolute -right-1.5 -top-1" label={CC.newItems} /> : null}
                </div>
                ) : null}
                </div>
                {extras ? (
                <div className="mt-2 flex flex-wrap items-center gap-2 max-sm:mt-1">
                  <span className="relative inline-flex max-w-full min-w-0">
                    {shown.title ? (
                      <button type="button" onClick={() => openLocker("title")} title={P.editTitle} className="max-w-full rounded-md outline-none focus-visible:ring-2 focus-visible:ring-orange/70">
                        <TitleTag title={shown.title} size="md" className="cos-title-wrap" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openLocker("title")}
                        className="display rounded-md border border-dashed border-line-strong px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-faint transition-colors hover:border-orange/50 hover:text-sub"
                      >
                        + {P.editTitle}
                      </button>
                    )}
                    {fresh.title ? <NewDot className="absolute -right-1 -top-1" label={CC.newItems} /> : null}
                  </span>
                </div>
                ) : null}
                {signedIn && accountEmail ? <p className="mt-1.5 truncate text-xs text-faint">{accountEmail}</p> : null}
                {!signedIn ? <p className="mt-1.5 text-xs text-faint max-sm:hidden">{P.guestHint}</p> : null}
              </div>
              {/* The season rating stands straight on the banner, under the rank's name. */}
              <div className="flex shrink-0 justify-center">
                <div className="text-right [text-shadow:0_1px_10px_rgb(0_0_0/0.65)]">
                  <p className="display whitespace-nowrap text-3xl font-extrabold sm:text-5xl leading-[0.9] tabular-nums text-ink">
                    {lastDelta !== null && lastDelta !== 0 ? (
                      <span className={cx("mr-2 text-sm font-bold", lastDelta > 0 ? "text-good" : "text-bad")}>
                        {lastDelta > 0 ? "+" : ""}
                        {lastDelta}
                      </span>
                    ) : null}
                    {profile.mmr}
                  </p>
                  <p className="display mt-1.5 text-xs font-semibold uppercase leading-none tracking-[0.04em] text-sub max-sm:ml-auto max-sm:max-w-24 max-sm:text-[11px] sm:whitespace-nowrap">{P.seasonRating}</p>
                </div>
              </div>
            </div>

            {!signedIn ? <p className="mb-2 text-xs leading-snug text-faint sm:hidden">{P.guestHint}</p> : null}
            <ProgressBar value={rank.progress} tone="orange" label={P.rank} />
            <div className="mt-2.5 max-sm:mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {signedIn ? (
                  <button
                    type="button"
                    onClick={accountSignOut}
                    className={HERO_LINK}
                  >
                    {L.signOut}
                  </button>
                ) : null}
                {signedIn ? (
                  <ConnectProviders className={HERO_LINK} />
                ) : null}
                {extras ? (
                <button
                  type="button"
                  onClick={() => openLocker("banner")}
                  className={cx("relative", HERO_LINK)}
                >
                  {P.editBanner}
                  {fresh.banner ? <NewDot className="absolute -right-2.5 -top-1" label={CC.newItems} /> : null}
                </button>
                ) : null}
              </span>
              <p className="text-xs text-sub">
                <span className="display mr-2 text-sm font-bold uppercase text-ink">{rank.label}</span>
                {profile.xp} {P.xp}
                <span className="ml-3 text-faint">{rank.next ? P.toNext(rank.xpToNext) : P.maxRank}</span>
              </p>
            </div>
          </div>
        </div>
      </BannerSurface>

      <AccountSection />

      <PhoneTabs
        label={P.title}
        value={phone.view}
        onChange={phone.setView}
        items={[
          { value: "season", label: extras ? SEASON.name : P.history },
          { value: "showcase", label: P.showcase },
          { value: "stats", label: P.statistics },
          { value: "achievements", label: P.achievements },
        ]}
      />

      {/* ---- Season ------------------------------------------------------------ */}
      {extras ? (
        <div className={phone.only("season", "showcase")}>
          <SectionTitle title={SEASON.name} className="mb-4 max-sm:hidden" />
          <div className="mb-10 grid max-sm:mb-4 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className={cx("grid min-w-0 content-start gap-4 max-sm:gap-3", phone.only("season"))}>
            {/* Phone: the eight-rank ladder opens on demand; the banner already says the rank. */}
            <PhoneFold label={P.seasonTrack}>
              <Panel strong className="p-4 sm:p-5">
                <h3 className="phone-fold-head card-title mb-3">{P.seasonTrack}</h3>
                <SeasonRankTrack xp={profile.xp} peakRankId={profile.season.peakRankId} />
              </Panel>
            </PhoneFold>
            <SeasonBoard profile={profile} />
            </div>
            {/* On a phone the car stands with the cards and the badges. */}
            <div className={cx("min-w-0", phone.only("showcase"))}><CarBoard /></div>
          </div>
        </div>
      ) : null}

      {/* ---- Showcase ---------------------------------------------------------- */}
      <SectionTitle title={P.showcase} className="mb-4 max-sm:hidden" />
      <div className={cx("mb-10 grid grid-cols-1 gap-4 max-sm:mb-0", phone.only("showcase"), extras && "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]")}>
        <SpecialsBoard unlocked={profile.unlockedSpecials} total={COUNTS.specialCards} />
        {extras ? <BadgesBoard owned={profile.cosmetics.owned} onOpen={() => openLocker("badge")} /> : null}
      </div>

      {/* ---- Statistics -------------------------------------------------------- */}
      <SectionTitle
        title={P.statistics}
        right={extras && profile.legacy.preseason ? <Button variant="ghost" size="sm" onClick={() => setReplayRecap(true)}>{R.replay}</Button> : undefined}
        className={cx("mb-4 max-sm:mb-0 max-sm:[&_.title-slab]:sr-only", phone.only("stats"))}
      />
      <div className={cx("mb-10 max-sm:mb-0", phone.only("stats"))}>
        <LifetimeStats profile={profile} titles={titles} extras={extras} />
      </div>

      {/* ---- Achievements ------------------------------------------------------ */}
      <SectionTitle
        title={P.achievements}
        right={
          <AppLink href="/achievements" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-sub hover:text-ink">
            {P.viewAll(achTotals.earned, achTotals.total)}
            <ChevronRightIcon className="size-4" />
          </AppLink>
        }
        className={cx("mb-3 max-sm:mb-1 max-sm:[&_.title-slab]:sr-only", phone.only("achievements"))}
      />
      <div className={cx("mb-10 max-sm:mb-0", phone.only("achievements"))}>
        <ProfileFeats earned={earned} careerMarks={profile.careerMarks} />
      </div>

      {/* ---- Run history ------------------------------------------------------ */}
      {/* A list, one hairline per run: result, record, roster, then the quiet
          facts (difficulty, hidden overall, XP, date) as text. */}
      <div className={phone.only("season")}>
      <SectionTitle title={P.history} className="mb-4" />
      {profile.runHistory.length === 0 ? (
        <p className="border-y border-line py-8 text-center text-sm text-sub max-sm:py-4">{P.emptyHistory}</p>
      ) : (
        <ul className="border-t border-line">
          {profile.runHistory.slice(0, allRuns ? RUNS_MAX : RUNS_SHOWN).map((run) => (
            <li key={run.runId}>
              <button
                type="button"
                onClick={() => setRecapRun(run)}
                aria-label={P.viewRun}
                className="relative flex w-full flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-line px-1 py-3 max-sm:pr-8 text-left text-sm transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.04] sm:px-2"
              >
                <Badge tone={run.placement === "champion" ? "gold" : "neutral"} className="w-20 justify-center">
                  {P.placement[run.placement as Placement] ?? run.placement}
                </Badge>
                <span className="display text-base font-bold text-ink">
                  {run.swissRecord.wins}–{run.swissRecord.losses}
                </span>
                <span className="min-w-0 flex-1 basis-24 truncate text-sm text-sub sm:basis-40">{run.rosterNames.join(", ")}</span>
                <span className="text-xs text-sub">
                  {DIFFICULTY_LABELS[run.difficulty].label}
                  {run.hiddenOverall ? `, ${P.hidden.toLowerCase()}` : ""}
                </span>
                <span className="display text-sm font-bold text-ink">+{run.xpGained} XP</span>
                <span className="text-xs text-faint">{formatDate(run.date)}</span>
                <ChevronRightIcon className="size-4 shrink-0 text-faint max-sm:absolute max-sm:right-1 max-sm:top-1/2 max-sm:-translate-y-1/2" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {!allRuns && profile.runHistory.length > RUNS_SHOWN ? (
        <Button variant="ghost" className="mt-2" onClick={() => setAllRuns(true)}>{P.showcaseMore(Math.min(RUNS_MAX, profile.runHistory.length) - RUNS_SHOWN)}</Button>
      ) : null}
      </div>

      {/* A phone keeps these under the numbers they wipe. */}
      <div className={phone.only("stats")}>
      {/* ---- Preview tools (dev / staging only) ---------------------------------- */}
      {FEATURES.previewTools ? (
        <Panel className="mt-10 border-dashed p-4 max-sm:mt-6">
          <h3 className="display mb-2 text-sm uppercase leading-none text-sub">{CC.previewTitle}</h3>
          <Toggle checked={profile.previewUnlockAll} onChange={(on) => profile.setPreviewUnlockAll(on)} label={CC.previewUnlockAll} hint={CC.previewHint} />
        </Panel>
      ) : null}

      {/* ---- Danger zone --------------------------------------------------------- */}
      <div className="mt-12 flex flex-wrap justify-center gap-3 border-t border-line pt-6 max-sm:mt-6 max-sm:pt-4">
        <Button variant="danger" size="sm" onClick={() => setConfirmReset(true)}>
          {P.reset}
        </Button>
        {signedIn ? (
          <Button variant="danger" size="sm" onClick={() => setConfirmDelete(true)}>
            {L.deleteAccount}
          </Button>
        ) : null}
      </div>
      </div>

      <CosmeticsLockerModal open={locker !== null} kind={locker ?? "title"} onClose={() => setLocker(null)} />

      <Modal
        open={confirmDelete}
        title={L.deleteTitle}
        onClose={() => setConfirmDelete(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              {L.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmDelete(false);
                accountDelete();
              }}
            >
              {L.deleteConfirm}
            </Button>
          </>
        }
      >
        {L.deleteBody}
      </Modal>

      <Modal
        open={confirmReset}
        title={P.resetConfirmTitle}
        onClose={() => setConfirmReset(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              {P.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                profile.resetAll();
                setConfirmReset(false);
              }}
            >
              {P.resetConfirm}
            </Button>
          </>
        }
      >
        {P.resetConfirmBody}
      </Modal>

      <Modal open={!!recapRun} title={P.runDetailTitle} onClose={() => setRecapRun(null)}>
        {recapRun ? (
          <div className="space-y-4">
            {/* The result is the one tag; the run's settings read as a line. */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <Badge tone={recapRun.placement === "champion" ? "gold" : "neutral"}>
                {P.placement[recapRun.placement as Placement] ?? recapRun.placement}
              </Badge>
              <span className="text-sm text-sub">
                {[DIFFICULTY_LABELS[recapRun.difficulty].label, recapRun.region, recapRun.hiddenOverall ? P.hidden.toLowerCase() : null].filter(Boolean).join(", ")}
              </span>
              <span className="ml-auto text-xs text-faint">{formatDate(recapRun.date)}</span>
            </div>
            {recapRun.recap?.championName && recapRun.placement !== "champion" ? (
              <p className="text-sm text-sub">{P.wonBy(recapRun.recap.championName)}</p>
            ) : null}
            {recapRun.recap ? <FieldView roster={recapRun.recap.roster} showOverall showBench /> : <p className="text-sm text-sub">{P.olderRun}</p>}
            <dl className="grid grid-cols-1 gap-x-10 border-t border-line sm:grid-cols-2">
              <StatRow label={P.teamOverallLabel} value={String(recapRun.teamOverall)} />
              <StatRow label={P.swissWins} value={`${recapRun.swissRecord.wins}–${recapRun.swissRecord.losses}`} />
              {recapRun.recap ? <StatRow label={P.chemistry} value={recapRun.recap.chemistryTier} /> : null}
              {recapRun.recap ? <StatRow label={P.conceded} value={String(recapRun.recap.goalsConceded)} /> : null}
              <StatRow label={P.xp} value={`+${recapRun.xpGained}`} />
            </dl>
            {!recapRun.recap ? <p className="text-sm text-sub">{recapRun.rosterNames.join(", ")}</p> : null}
          </div>
        ) : null}
      </Modal>

      {replayRecap ? <SeasonRecap force onClose={() => setReplayRecap(false)} /> : null}
    </div>
  );
}

/** One row of a plain stat list: label on the left, value on the right. */
function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
      <dt className="min-w-0 text-sm text-sub">{label}</dt>
      <dd className="display shrink-0 text-base font-bold text-ink">{value}</dd>
    </div>
  );
}

function LockerGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 3v18M8 8h1M15 8h1M8 12h1M15 12h1" />
    </svg>
  );
}
