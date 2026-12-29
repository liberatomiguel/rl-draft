"use client";

import { AppLink } from "@/components/ui/AppLink";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy, useUiLocale } from "@/content/copy";
import { UI_LOCALES, type UiLocale } from "@/lib/locale";
import { cx } from "@/lib/util";
import { captureReferralFromLocation } from "@/lib/referral";
import { syncGameClock, whenClockSettled } from "@/lib/gameClock";
import { sfx } from "@/lib/sfx";
import { clearRunInProgress } from "@/store/lazyRunStore";
import { useSettings } from "@/store/settingsStore";
import { useAccountStore } from "@/store/accountStore";
import { useSignInDialog } from "@/store/signInDialog";
import { useProfileStore } from "@/store/profileStore";
import { useMounted } from "@/store/useMounted";
import { useNewDots, useProfileNew, useNewTab } from "@/store/useNewItems";
import { rankForXp } from "@/engine/progression";
import { SITE } from "@/config/site";
import { BriefcaseIcon, CollectionIcon, DiscordIcon, GearIcon, MoreIcon, ProfileIcon, StarIcon } from "@/components/ui/icons";
import { MoreGroup, MoreSheet, MoreTile } from "@/components/ui/MoreSheet";
import { NewDot } from "@/components/ui/NewDot";
import { RankBadge } from "@/components/ui/RankBadge";
import { AchievementToaster } from "@/components/AchievementToaster";
import { RewardToaster } from "@/components/RewardToaster";
import { SaveFailedNotice } from "@/components/SaveFailedNotice";
import { LoginStreakModal } from "@/components/LoginStreakModal";
import { listenForInstall } from "@/lib/installApp";
import { isGameRoute } from "@/lib/gameRoutes";
import { CosmeticUnlockModal } from "@/components/cosmetics/CosmeticUnlockModal";
import { GuardedHomeLink, LeaveRunProvider } from "./LeaveRunGuard";
import { PlayStrip } from "./PlayStrip";
import { SiteFooter } from "./SiteFooter";
import { SettingsEffects } from "./SettingsEffects";
import { FrenchOfferGate, LangMenu } from "./LangMenu";

type NavKey = "home" | "play" | "career" | "online" | "challenges" | "collection" | "profile";
const SignInDialog = dynamic(() => import("@/components/SignInDialog"), { ssr: false });
const BASE_NAV_ITEMS: {
  href: string;
  key: NavKey;
  icon: (p: { className?: string }) => React.ReactNode;
  /** Other paths that light the item. */
  also?: string[];
}[] = [
  { href: "/", key: "home", icon: HomeIcon },
  { href: "/play", key: "play", icon: PlayIcon },
  { href: "/challenges", key: "challenges", icon: ChallengesIcon },
  { href: "/collection", key: "collection", icon: CollectionIcon },
  { href: "/profile", key: "profile", icon: ProfileIcon, also: ["/garage"] },
];
// Road to Worlds (v1.5): a 6th destination, flag-gated — the grid grows with it.
// v2.3: Online (the friends league, the duel beside it) beside the career, flag-gated the same way (Miguel, 18/12).
const NAV_ITEMS: typeof BASE_NAV_ITEMS = [
  BASE_NAV_ITEMS[0],
  BASE_NAV_ITEMS[1],
  ...(FEATURES.careerMode ? [{ href: "/career", key: "career" as const, icon: BriefcaseIcon, also: ["/player"] }] : []),
  ...(FEATURES.friendsLeague ? [{ href: "/league", key: "online" as const, icon: OnlineIcon, also: ["/duel"] }] : []),
  ...BASE_NAV_ITEMS.slice(2),
];
/** What a phone keeps in its bar (Miguel, 29/12: seven were too many); the rest and the header's two icons sit under "More". */
const PHONE_KEYS: readonly NavKey[] = ["home", "play", "career", "online"];
const PHONE_ITEMS = NAV_ITEMS.filter((x) => PHONE_KEYS.includes(x.key));
const MORE_ITEMS = NAV_ITEMS.filter((x) => !PHONE_KEYS.includes(x.key));
const MORE_PATHS = [...MORE_ITEMS.flatMap((x) => [x.href, ...(x.also ?? [])]), "/achievements", "/leaderboards", "/settings"];
const isActive = (item: (typeof NAV_ITEMS)[number], pathname: string): boolean =>
  item.href === "/" ? pathname === "/" : [item.href, ...(item.also ?? [])].some((h) => pathname === h || pathname.startsWith(`${h}/`));

/** Line, like the others in the sheet. */
const OpenStar = (p: { className?: string }) => <StarIcon {...p} filled={false} />;
const BAR_ITEM = "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 transition-colors";
const BAR_ON = "text-orange-bright after:absolute after:inset-x-3 after:top-[-1px] after:h-0.5 after:bg-orange";

export function Logo({ className }: { className?: string }) {
  return (
    // Two weights of the same face: a bold "Rocket" against a black "Draft".
    <span className={cx("display uppercase leading-none tracking-[0.03em]", className)}>
      <span className="font-bold text-ink">Rocket</span>
      <span className="font-extrabold text-orange">Draft</span>
    </span>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const phoneFooter = pathname === "/" || !(isGameRoute(pathname) || /^\/(league|duel)(\/|$)/.test(pathname));
  const router = useRouter();
  const t = useCopy();
  // rc.33 (COL-02c): a dot on the destinations holding something not opened yet
  // (the same items as the NEW tags inside them).
  const dots = useNewDots();
  const arrivals = useProfileNew();
  const cosmeticArrivals = useProfileStore(s => s.cosmetics);
  useNewTab("nav:collection", [...arrivals.specials, ...arrivals.nationalCards, ...arrivals.nationalTeams], pathname.startsWith("/collection"));
  useNewTab("nav:challenges", arrivals.challenges, pathname.startsWith("/challenges"));
  useNewTab("nav:profile", Object.keys(cosmeticArrivals.owned), pathname.startsWith("/profile"));
  const hasDot = (key: NavKey): boolean =>
    (key === "collection" || key === "challenges" || key === "profile") && dots[key];
  const [more, setMore] = useState(false);
  const moreOn = MORE_PATHS.some((h) => pathname === h || pathname.startsWith(`${h}/`));
  const signInOpen = useSignInDialog((s) => s.open);

  // Leaving the run (any page that isn't /play) RESETS it automatically
  // (v0.7.0 — the leave-confirmation modal was removed by direction). The run
  // only lives on /play; a refresh there still resumes because pathname stays
  // /play on load. Idempotent and safe under React strict mode (no cleanup).
  // The run store (dataset + engine) loads only when a run exists (#60).
  useEffect(() => {
    // rc9 duel-ui: /duel keeps a duel's draft in progress (to resume it) and clears any other run itself.
    // v2.3: /league keeps a league seat's draft the same way.
    if (pathname !== "/play" && pathname !== "/duel" && pathname !== "/league") clearRunInProgress();
  }, [pathname]);

  // T1 (v2.0): the single-URL pages (no /pt mirror) carry an English <title>
  // in the static HTML, so a PT player gets the tab title from the copy. The
  // observer re-applies it when Next commits the route's metadata after this
  // effect; both guards keep it off the next page during a navigation.
  const pageTitle = t.PAGE_TITLES[pathname] ?? t.PAGE_TITLES[`/${pathname.split("/")[1] ?? ""}`];
  useEffect(() => {
    if (!pageTitle) return;
    const original = document.title;
    const apply = () => {
      if (window.location.pathname.replace(/\/$/, "") === pathname && document.title !== pageTitle) {
        document.title = pageTitle;
      }
    };
    apply();
    const el = document.querySelector("title");
    const observer = el ? new MutationObserver(apply) : null;
    if (el && observer) observer.observe(el, { childList: true, characterData: true, subtree: true });
    return () => {
      observer?.disconnect();
      if (document.title === pageTitle) document.title = original;
    };
  }, [pathname, pageTitle]);

  // Wire the account session once (no-op when accounts are disabled) — v1.4.
  useEffect(() => useAccountStore.getState().init(), []);

  // v2.2 share kit: a friend's link (`?ref=`) on a browser that never played is
  // kept until its first finished run or career event (lib/referral).
  useEffect(() => captureReferralFromLocation(), []);
  // v2.2.1: keep Chrome's install prompt for the Home card, and count installs.
  useEffect(() => listenForInstall(), []);

  // #374: the game day comes from our host's clock. Read it now, and again when
  // the tab comes back or the connection returns (the device's date may have
  // changed meanwhile, and a sleeping laptop may pause the page's own clock).
  useEffect(() => {
    void syncGameClock();
    const resync = (): void => {
      if (document.visibilityState === "visible") void syncGameClock();
    };
    window.addEventListener("focus", resync);
    window.addEventListener("online", resync);
    document.addEventListener("visibilitychange", resync);
    return () => {
      window.removeEventListener("focus", resync);
      window.removeEventListener("online", resync);
      document.removeEventListener("visibilitychange", resync);
    };
  }, []);

  // v2.0: count today's login and roll the mission periods once the persisted
  // profile is loaded (never on the server; idempotent per UTC day). #374: after
  // the clock check, so the day counted is the host's, not the device's.
  useEffect(() => {
    if (FEATURES.playtest) return; // playtest build: no login streak or missions
    let live = true;
    const run = () => {
      void whenClockSettled().then(() => {
        if (!live) return;
        useProfileStore.getState().recordLogin();
        useProfileStore.getState().rollMissions();
      });
    };
    const p = useProfileStore.persist;
    if (!p || p.hasHydrated()) {
      run();
      return () => {
        live = false;
      };
    }
    const unsub = p.onFinishHydration(() => {
      unsub();
      run();
    });
    return () => {
      live = false;
      unsub();
    };
  }, []);

  // The career opens on the save played last, whichever kind it is; inside one, on that one's front page.
  const toCareer = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (pathname.startsWith("/career") && !/^\/career\/(new|saves)/.test(pathname)) return;
    e.preventDefault();
    if (pathname === "/player") {
      if (window.location.hash) window.location.hash = "";
      return;
    }
    void import("@/lib/openCareer").then((m) => m.openLatestCareer()).catch(() => "/career").then((to) => router.push(to));
  };

  // Home links abandon a run in progress → they go through the leave guard.
  const NavLink = ({
    item,
    className,
    children,
  }: {
    item: (typeof NAV_ITEMS)[number];
    className: string;
    children: React.ReactNode;
  }) =>
    item.href === "/" ? (
      <GuardedHomeLink href="/" className={className} onClick={() => sfx.click()}>
        {children}
      </GuardedHomeLink>
    ) : (
      <AppLink
        href={item.href}
        className={className}
        onClick={(e) => {
          sfx.click();
          if (item.key === "career") toCareer(e);
          // Play always starts a fresh run at Setup — clear any run in progress so
          // /play shows Setup even when you're already on /play mid-run (v1.3.1).
          if (item.key === "play") clearRunInProgress();
        }}
      >
        {children}
      </AppLink>
    );

  return (
    <LeaveRunProvider>
      <SettingsEffects />
      <AchievementToaster />
      <RewardToaster />
      <SaveFailedNotice />
      {/* v2.0.22: reward pop-ups open on the game's own routes only (lib/gameRoutes),
          and stay out of /career so Draft/login-streak modals never interrupt career play. */}
      {FEATURES.playtest || !isGameRoute(pathname) || pathname.startsWith("/career") || pathname.startsWith("/player") ? null : (
        <>
          <LoginStreakModal />
          <CosmeticUnlockModal />
        </>
      )}
      {signInOpen ? <SignInDialog /> : null}

      <div className="flex min-h-dvh flex-col">
        {/* Top bar */}
        {/* A solid bar, not glass (DESIGN.md): the page does not show through. */}
        <header className="app-header sticky top-0 z-40 border-b border-line bg-raised">
          {/* v2.0 (G2): three zones. Brand (home) · destinations, left-aligned
              beside it · utilities on the right, with language and account
              split off by a rule. The logo is the Home link on desktop, so the
              nav carries destinations only. */}
          <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-4 lg:gap-4">
            <GuardedHomeLink href="/" className="flex shrink-0 items-center gap-2" aria-label={t.APP.name}>
              <LogoMark />
              {/* Wordmark hidden where the bar is tight (phones, and tablets with the full nav). */}
              <Logo className="hidden text-base sm:inline-block md:hidden lg:inline-block" />
            </GuardedHomeLink>
            <nav className="hidden min-w-0 items-center gap-0.5 md:flex" aria-label={t.NAV_UI.ariaMain}>
              {NAV_ITEMS.filter((item) => item.key !== "home").map((item) => {
                const active = isActive(item, pathname);
                return (
                  <NavLink
                    key={item.href}
                    item={item}
                    className={cx(
                      // Tablets: tighter (seven destinations since Online, v2.3). v2.3.9: lg:px-2 (was 2.5), so a
                      // signed-in header at 1024-1279 px keeps its gap before the Discord icon.
                      "display relative flex h-14 items-center gap-1.5 whitespace-nowrap px-1.5 text-[13px] font-semibold uppercase leading-none tracking-[0.05em] transition-colors lg:px-2 lg:text-sm xl:px-3.5",
                      // The current section: ink text and a 2px orange rule on
                      // the header's bottom edge. Nothing else changes.
                      active
                        ? "text-ink after:absolute after:inset-x-1.5 after:bottom-0 after:h-0.5 after:bg-orange lg:after:inset-x-2 xl:after:inset-x-3.5"
                        : "text-sub hover:text-ink",
                    )}
                  >
                    {t.NAV[item.key]}
                    {item.key === "career" ? (
                      <span className="pointer-events-none -ml-0.5 hidden h-4 items-center self-center rounded-sm bg-orange/15 px-1 text-[10px] font-medium leading-none tracking-[0.05em] text-orange-bright xl:inline-flex">
                        {t.HOME.careerBadge}
                      </span>
                    ) : null}
                    {hasDot(item.key) ? (
                      <NewDot className="absolute right-1 top-1" label={t.NAV_UI.newHere} />
                    ) : null}
                  </NavLink>
                );
              })}
            </nav>
            {/* Mobile: the bar carries the language and the account, each 44px; the
                rankings and the settings are under "More" (`header-more`, globals.css).
                Discord leaves the phone header: it is on the Home and in the
                footer, and the bar had six controls in 343px. v2.3.9: it shows from
                1024 px (the tablet bar had no room beside the six destinations). */}
            <div className="ml-auto flex shrink-0 items-center gap-0 md:gap-0.5">
              {SITE.discordUrl ? (
                <a
                  href={SITE.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.NAV_UI.joinDiscord}
                  title={t.NAV_UI.joinDiscord}
                  className="hidden h-9 w-9 items-center justify-center rounded-lg text-sub transition-colors hover:bg-white/5 hover:text-ink lg:flex"
                >
                  <DiscordIcon className="h-5 w-5" />
                </a>
              ) : null}
              <LangToggle compact />
              <AppLink
                href="/leaderboards"
                aria-label={t.NAV.leaderboards}
                title={t.NAV.leaderboards}
                onClick={() => sfx.click()}
                className={cx(
                  "header-more flex h-11 w-11 items-center justify-center rounded-lg transition-colors md:h-9 md:w-9",
                  pathname.startsWith("/leaderboards")
                    ? "bg-orange/12 text-orange-bright"
                    : "text-sub hover:bg-white/5 hover:text-ink",
                )}
              >
                <TrophyIcon className="h-5 w-5" />
              </AppLink>
              <AppLink
                href="/settings"
                aria-label={t.NAV.settings}
                title={t.NAV.settings}
                onClick={() => sfx.click()}
                className={cx(
                  "header-more flex h-11 w-11 items-center justify-center rounded-lg transition-colors md:h-9 md:w-9",
                  pathname.startsWith("/settings")
                    ? "bg-orange/12 text-orange-bright"
                    : "text-sub hover:bg-white/5 hover:text-ink",
                )}
              >
                <GearIcon className="h-5 w-5" />
              </AppLink>
              <span className="mx-1 hidden h-5 w-px bg-line md:block" aria-hidden />
              {/* v2.3.9: the three languages from 1280 px; below it the one button above (the header had no room). */}
              <span className="hidden xl:block">
                <LangToggle />
              </span>
              <AccountChip />
            </div>
          </div>
        </header>
        {/* v2.2 FRENCH: one line, once, for a French browser on English. */}
        <FrenchOfferGate />

        {/* Content */}
        {/* min-h-svh (v2.0, WEB-02): the footer always starts below the first
            screen. The pages that render from the saved profile (collection,
            profile, challenges, play) change height when they hydrate, and a
            footer in view moved with them: a layout shift of 0.14–0.35 on a
            phone. Out of view, it cannot shift anything the player sees. */}
        <main className={cx(
          "app-main mx-auto min-h-svh min-w-0 w-full max-w-6xl flex-1 md:pb-12",
          // The bottom bar's room: under the footer on a page that ends with one, here on the others.
          phoneFooter ? "pb-6" : "pb-[calc(6rem+env(safe-area-inset-bottom))]",
          pathname.startsWith("/career") || pathname.startsWith("/player") ? "px-0 pt-0 md:px-4 md:pt-6" : "px-3 pt-4 sm:px-4 sm:pt-6",
        )}>
          {children}
        </main>

        {/* Footer */}
        <PlayStrip />
        <SiteFooter phone={phoneFooter} />

        {/* Bottom nav (mobile). A solid bar like the header (DESIGN.md: no
            glass); the current destination carries the header's orange rule on
            the bar's top edge as well as the colour. Hidden while a run is in
            play (`html[data-immersive]`, set by PlayView): a stray thumb there
            used to leave the page and reset the run. */}
        <nav
          aria-label={t.NAV_UI.ariaMain}
          className="app-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t border-line bg-raised pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          <div className={cx("mx-auto grid max-w-md", PHONE_ITEMS.length === 4 ? "grid-cols-5" : PHONE_ITEMS.length === 3 ? "grid-cols-4" : "grid-cols-3")}>
            {PHONE_ITEMS.map((item) => {
              const active = isActive(item, pathname);
              const Icon = item.icon;
              return (
                <NavLink key={item.href} item={item} className={cx(BAR_ITEM, active ? BAR_ON : "text-sub")} aria-current={active ? "page" : undefined}>
                  <Icon className="h-[22px] w-[22px]" />
                  <span className="display max-w-full truncate text-xs font-semibold leading-tight">{t.NAV[item.key]}</span>
                </NavLink>
              );
            })}
            <button type="button" aria-haspopup="dialog" aria-expanded={more} onClick={() => { sfx.click(); setMore(true); }} className={cx(BAR_ITEM, moreOn ? BAR_ON : "text-sub")}>
              <span className="relative">
                <MoreIcon className="h-[22px] w-[22px]" />
                {MORE_ITEMS.some((x) => hasDot(x.key)) ? <NewDot className="absolute -right-1 -top-0.5" label={t.NAV_UI.newHere} /> : null}
              </span>
              <span className="display max-w-full truncate text-xs font-semibold leading-tight">{t.NAV_UI.more}</span>
            </button>
          </div>
        </nav>
        <MoreSheet open={more} title={t.NAV_UI.more} onClose={() => setMore(false)}>
          <MoreGroup>
            {[
              ...MORE_ITEMS.map((x) => ({ href: x.href, label: t.NAV[x.key], icon: x.icon, dot: hasDot(x.key), on: isActive(x, pathname) })),
              { href: "/achievements", label: t.HOME.achievements, icon: OpenStar },
              { href: "/leaderboards", label: t.NAV.leaderboards, icon: TrophyIcon },
              { href: "/settings", label: t.NAV.settings, icon: GearIcon },
            ].map((x) => (
              <MoreTile
                key={x.href}
                href={x.href}
                icon={x.icon}
                label={x.label}
                on={"on" in x ? x.on : pathname.startsWith(x.href)}
                mark={"dot" in x && x.dot ? <NewDot label={t.NAV_UI.newHere} /> : null}
                onClick={() => { sfx.click(); setMore(false); }}
              />
            ))}
          </MoreGroup>
        </MoreSheet>
      </div>
    </LeaveRunProvider>
  );
}

/** Header account chip (v1.4): "Log in" when signed out, username + rank emblem
 *  when signed in. Guests open the inline login; account holders open /profile. Hidden when
 *  accounts aren't configured, so the guest header is unchanged. */
function AccountChip() {
  const t = useCopy();
  const mounted = useMounted();
  const enabled = useAccountStore((s) => s.enabled);
  const status = useAccountStore((s) => s.status);
  const username = useAccountStore((s) => s.username);
  const xp = useProfileStore((s) => s.xp);
  if (!mounted || !enabled || status === "loading") return null;

  if (status === "signedIn") {
    return (
      <AppLink
        href="/profile"
        onClick={() => sfx.click()}
        className="flex items-center gap-1.5 rounded-lg px-1.5 py-1 transition-colors hover:bg-white/5"
        title={username ?? undefined}
      >
        {/* v2.3.9 (Miguel, 19/12: PROFILE touched the Discord icon when signed in): the header is 1120 px wide at
            most and the six destinations fill it, so beside them the rank badge stands alone (the name is its
            title). The name shows where the bar has no destinations (640-767 px). */}
        <span className="hidden max-w-[110px] truncate text-xs font-semibold text-sub sm:inline md:hidden">
          {username}
        </span>
        <RankBadge rank={rankForXp(xp)} variant="menu" size="sm" />
      </AppLink>
    );
  }
  return (
    <button
      type="button"
      onClick={() => { sfx.click(); useSignInDialog.getState().show(); }}
      className="display min-h-11 rounded-lg px-2.5 text-xs font-bold uppercase tracking-[0.06em] text-sub transition-colors hover:bg-white/5 hover:text-ink md:min-h-0 md:px-2 md:py-1.5 lg:px-3"
    >
      {t.NAV_UI.logIn}
    </button>
  );
}

/** The languages a toggle offers: French behind FEATURES.frenchLocale, and
 *  always the active one (a saved "fr" stays reachable with the flag off). */
function toggleLangs(active: UiLocale): readonly UiLocale[] {
  return UI_LOCALES.filter((l) => l !== "fr" || FEATURES.frenchLocale || active === "fr");
}

/** EN / FR / PT language switch, always visible in the header. On a phone
 *  (`compact`) it is one 44px button: with two languages it flips to the other
 *  (one tap is the whole control); with three it opens a three-row menu
 *  (v2.2 FRENCH, #316). */
function LangToggle({ compact = false }: { compact?: boolean }) {
  const set = useSettings((s) => s.set);
  // The URL's language in the static HTML (PT on /pt pages), then the player's.
  const active = useUiLocale();
  const { NAV_UI } = useCopy();
  const langs = toggleLangs(active);
  if (compact && langs.length > 2) return <LangMenu langs={langs} label={NAV_UI.ariaLanguage} />;
  if (compact) {
    const next = active === "en" ? "pt" : "en";
    return (
      <button
        type="button"
        aria-label={`${NAV_UI.ariaLanguage}: ${next.toUpperCase()}`}
        onClick={() => {
          sfx.click();
          set("lang", next);
        }}
        className="display flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold uppercase tracking-[0.06em] text-sub transition-colors hover:bg-white/5 hover:text-ink md:h-9 md:w-9 xl:hidden"
      >
        <span className="rounded-sm border border-line-strong px-1.5 py-1 leading-none">{active}</span>
      </button>
    );
  }
  return (
    <div className="flex overflow-hidden rounded-lg border border-line" role="group" aria-label={NAV_UI.ariaLanguage}>
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={active === l}
          onClick={() => {
            sfx.click();
            set("lang", l);
          }}
          className={cx(
            "display px-2 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors",
            active === l ? "bg-orange/20 text-orange-bright" : "text-sub hover:text-ink",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function LogoMark() {
  // Renders the same file as the favicon (public/icon.svg) so updating the icon
  // in one place updates the header too. (v1.1.x — was an inline SVG before.)
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/icon.svg" alt="" aria-hidden className="h-7 w-7" />;
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 10v9.5h13V10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M7 4.5v15l12-7.5Z" strokeLinejoin="round" />
    </svg>
  );
}

function ChallengesIcon({ className }: { className?: string }) {
  // A target — the "missions / out-draft the line" objective (v1.4).
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function OnlineIcon({ className }: { className?: string }) {
  // Two players side by side: the friends league and the duel (v2.3).
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.9-3 3-4.5 5.5-4.5s4.6 1.5 5.5 4.5" strokeLinecap="round" />
      <path d="M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14.9c1.3.7 2.3 2 2.9 4.1" strokeLinecap="round" />
    </svg>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  // A cup — the global leaderboards (v1.4).
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" strokeLinejoin="round" />
      <path d="M7 6H4.5v1.5A2.5 2.5 0 0 0 7 10M17 6h2.5v1.5A2.5 2.5 0 0 1 17 10" strokeLinecap="round" />
      <path d="M12 13v3m-3 4h6m-5 0c0-1.5 1-2 2-2s2 .5 2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
