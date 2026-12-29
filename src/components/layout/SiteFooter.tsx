"use client";

import { AppLink } from "@/components/ui/AppLink";
import { useCopy, useUiLocale } from "@/content/copy";
import { localePath } from "@/content/pageRoutes";
import { SITE } from "@/config/site";
import { cx } from "@/lib/util";

const linkCls =
  "text-sub underline underline-offset-4 transition-colors hover:text-ink";

function ExternalLink({
  href,
  children,
  nofollow = false,
}: {
  href: string;
  children: React.ReactNode;
  /** Add rel=nofollow — used for the competitor credit so we don't pass
   *  sitewide link equity to a direct competitor while keeping the credit. */
  nofollow?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel={nofollow ? "noopener noreferrer nofollow" : "noopener noreferrer"}
      className={linkCls}
    >
      {children}
    </a>
  );
}

/** Global footer (v1.0): attribution, credits, community/support and version. */
export function SiteFooter({ phone = true }: { /** Off on a phone's game screens: a page to read ends with it, a screen to use does not. */ phone?: boolean }) {
  const { APP, NAV_UI } = useCopy();
  // WEB-01: a PT reader is sent to the PT pages (/pt/sobre), not the EN twins.
  const locale = useUiLocale();
  return (
    <footer className={cx("app-footer border-t border-line", !phone && "max-md:hidden")}>
      {/* Extra bottom padding on mobile clears the fixed bottom nav. */}
      <div className="mx-auto w-full max-w-6xl px-4 py-6 max-sm:py-3 max-md:pb-24 md:pb-6">
        <div className="flex flex-col gap-3 max-sm:gap-1.5 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold max-sm:grid max-sm:grid-cols-4 max-sm:gap-x-2 max-sm:gap-y-0" aria-label="Footer">
            <AppLink href="/changelog" className={linkCls}>
              {NAV_UI.changelog}
            </AppLink>
            <AppLink href="/how-to-play" className={linkCls}>
              {NAV_UI.howToPlay}
            </AppLink>
            <AppLink href={localePath("about", locale)} className={linkCls}>
              {NAV_UI.about}
            </AppLink>
            <AppLink href={localePath("faq", locale)} className={linkCls}>
              {NAV_UI.faq}
            </AppLink>
            {/* v2.0 (WEB-01): every page links to the public RLCS database. */}
            <AppLink href="/rlcs" className={linkCls}>
              {NAV_UI.database}
            </AppLink>
            <AppLink href="/privacy" className={linkCls}>
              {NAV_UI.privacy}
            </AppLink>
            {SITE.discordUrl ? <ExternalLink href={SITE.discordUrl}>{NAV_UI.discord}</ExternalLink> : null}
            {SITE.supportUrl ? <ExternalLink href={SITE.supportUrl}>{NAV_UI.support}</ExternalLink> : null}
          </nav>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-faint">
            v{SITE.version} · {SITE.versionName}
          </span>
        </div>

        <div className="mt-4 space-y-1 text-[11px] max-sm:mt-2 leading-relaxed text-faint">
          <p>
            {NAV_UI.madeBy}{" "}
            <ExternalLink href={SITE.authorUrl}>{SITE.author}</ExternalLink>
            {" · "}
            {NAV_UI.balancedBy}{" "}
            <ExternalLink href={SITE.balanceCreditUrl}>{SITE.balanceCreditName}</ExternalLink>
            {" · "}
            {/* Credit kept as PLAIN TEXT (no link) — full attribution stays
                visible sitewide + on /about, but we no longer hand a direct
                competitor any sitewide link signal. */}
            {NAV_UI.inspiredBy} {SITE.inspiredByName} {NAV_UI.by}{" "}
            {SITE.inspiredByAuthor}
          </p>
          <p>{APP.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
