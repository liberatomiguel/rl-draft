import { PhoneSection } from "@/components/ui/PhoneSection";
import { AppLink } from "@/components/ui/AppLink";
import { buttonClass } from "@/components/ui/Button";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

/**
 * Shape every SEO content page's copy conforms to (lives in copy.en/copy.pt).
 * metaTitle/metaDescription feed the route's <metadata>; the rest renders here.
 */
export type ContentPageCopy = {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  /** `id` (career landing, v2.1.2): the block the landing draws beside the section. */
  sections: { heading: string; body: string; id?: string; /** Numbered steps under the text (v2.4.10: the career guide). */ steps?: string[] }[];
  /** Only the FAQ page populates this; renders visible Q/A that mirrors the
   *  FAQPage JSON-LD so the rich result and the page agree. */
  faqs?: { q: string; a: string }[];
  ctaLabel: string;
  /** Landing pages only (v2.0.33): the second hero button's label (the Quick start). */
  ctaAltLabel?: string;
  /** Landing pages only: short selling points beside the hero button. */
  badges?: string[];
  /** Landing pages only: heading of the guide cards. */
  guidesLabel?: string;
  /** The career landing only (v2.1.2, #313): its doors, figures, org cards, comparison and steps. */
  landing?: CareerLandingCopy;
  /** The Player Career landing only (v2.4, #452). */
  playerLanding?: PlayerLandingCopy;
};

/** The Player Career landing's own blocks (pages.{en,pt,fr}.json, player.playerLanding). */
export type PlayerLandingCopy = {
  start: string;
  manager: string;
  /** The opening board: where the career starts and where it can end. */
  road: Record<"from" | "to", { title: string; body: string }>;
  /** The three stages of an RLCS season, beside their trophies. */
  cups: { title: string; body: string }[];
  /** The six homes, from the first to the last. */
  homes: string[];
  /** The eight chapters of a career, in order. */
  chapters: { title: string; body: string }[];
  compare: { caption: string; head: string[]; rows: string[][] };
  final: string;
  faqTitle: string;
  shots: Record<string, string>;
};

/** The career landing's own blocks (pages.{en,pt}.json, manager.landing). */
export type CareerLandingCopy = {
  doors: Record<"takeover" | "found", { title: string; body: string; action: string }>;
  figures: { value: string; label: string }[];
  /** R481: the three ways to start under the doors. */
  starts: { title: string; label: Record<"favourite" | "rebuild" | "underdog", string>; body: Record<"favourite" | "rebuild" | "underdog", string> };
  orgs: { stature: Record<"elite" | "contender" | "mid", string>; action: string; more: string };
  compare: { caption: string; head: string[]; rows: string[][] };
  steps: string[];
  final: { title: string; body: string };
  faqTitle: string;
  /** v2.4 (#452): the way to the Player Career, under the doors and in its section. */
  player: { title: string; body: string; link: string };
  shots: Record<string, string>;
};

/** A link to another content page, in the article's language. */
export type RelatedLink = { href: string; label: string };

/**
 * Server-rendered article shell for content pages (/about, /faq, /ratings,
 * /strategy, /special-cards, /sam and their /pt mirrors). Static HTML → fully
 * crawlable, renders the active locale's dict. The H1 is the page title; each
 * section is an H2; FAQ questions are H3.
 */
export function ContentArticle({
  copy,
  ctaHref,
  backHref,
  backLabel,
  related,
  relatedLabel,
  children,
}: {
  copy: ContentPageCopy;
  ctaHref: string;
  backHref: string;
  backLabel: string;
  /** The other content pages, in this article's language (v2.0, WEB-01). */
  related?: RelatedLink[];
  relatedLabel?: string;
  /** Optional extra blocks rendered after the CTA (e.g. card showcase). */
  children?: React.ReactNode;
}) {
  return (
    <article>
      <AppLink href={backHref} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sub transition-colors hover:text-ink">
        <ArrowLeftIcon className="size-4" /> {backLabel}
      </AppLink>

      <header className="mt-2">
        <h1 className="page-title">{copy.title}</h1>
        <p className="mt-3 text-base leading-relaxed text-sub">{copy.intro}</p>
      </header>

      {/* The heading stands beside its text from `md`, so the page keeps the shared width and a readable line. */}
      <div className="mt-8 space-y-8 max-sm:mt-5 max-sm:space-y-0">
        {copy.sections.map((s, i) => (
          <section key={i} className="grid gap-x-10 gap-y-2 border-t border-line pt-6 max-sm:block max-sm:py-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <PhoneSection title={s.heading} label={s.heading} headingClassName="section-title max-sm:!text-lg" startOpen={i === 0}>
              <p className="text-[15px] leading-relaxed text-sub max-sm:pb-3">{s.body}</p>
              {s.steps ? (
                <ol className="panel mt-4 divide-y divide-line max-sm:mb-3 max-sm:mt-1">
                  {s.steps.map((step, n) => (
                    <li key={n} className="flex items-baseline gap-4 px-4 py-3">
                      <span className="display w-6 shrink-0 text-xl font-bold tabular-nums text-faint">{n + 1}</span>
                      <span className="text-[15px] leading-snug text-ink">{step}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
            </PhoneSection>
          </section>
        ))}
      </div>

      {copy.faqs && copy.faqs.length > 0 ? (
        <div className="mt-8 grid gap-x-12 gap-y-7 border-t border-line pt-6 max-sm:mt-0 max-sm:gap-y-0 max-sm:divide-y max-sm:divide-line max-sm:pt-0 md:grid-cols-2">
          {copy.faqs.map((f, i) => (
            <div key={i} className="max-sm:py-1">
              <PhoneSection as="h3" title={f.q} label={f.q} headingClassName="text-base font-semibold leading-snug text-ink">
                <p className="mt-1.5 text-[15px] leading-relaxed text-sub max-sm:mt-0 max-sm:pb-3">{f.a}</p>
              </PhoneSection>
            </div>
          ))}
        </div>
      ) : null}

      {children}

      <p className="mt-10 max-sm:mt-5">
        <AppLink href={ctaHref} className={`${buttonClass("primary", "lg")} max-sm:w-full`}>
          {copy.ctaLabel}
        </AppLink>
      </p>

      {related && related.length > 0 ? (
        <nav aria-label={relatedLabel} className="mt-12 border-t border-line pt-8 max-sm:mt-5 max-sm:py-1">
          <PhoneSection title={relatedLabel} label={relatedLabel ?? ""} headingClassName="section-title max-sm:!text-lg">
          <ul className="mt-3 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {related.map((l) => (
              <li key={l.href} className="border-b border-line">
                <AppLink href={l.href} className="row-link py-2">
                  <span className="min-w-0 text-[15px] font-semibold text-ink">{l.label}</span>
                  <ChevronRightIcon className="row-chevron size-4" />
                </AppLink>
              </li>
            ))}
          </ul>
          </PhoneSection>
        </nav>
      ) : null}
    </article>
  );
}
