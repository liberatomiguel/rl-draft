import { AppLink } from "@/components/ui/AppLink";
import { FEATURES } from "@/config/balance";
import { PhoneMore } from "@/components/ui/PhoneMore";
import type { Copy } from "@/content/copy.en";

type SeoLink = { label: string; href: string };

/**
 * Crawlable, keyword-bearing home content rendered BELOW the interactive menu.
 * Presentational + server-rendered: it takes the active locale's HOME_SEO dict
 * and a prebuilt link list, so the EN route (/) and the PT route (/pt) each
 * emit static, indexable copy in their own language. Not gated on `mounted`,
 * so it ships in the initial HTML for search engines. Visually low-key — it
 * reads as a footer-of-the-page explainer, not a marketing wall.
 */
export function HomeSeoContent({
  content,
  links,
  careerHref,
  playerHref,
}: {
  content: Copy["HOME_SEO"];
  links: SeoLink[];
  /** v2.2.11: the career landing in the page's language; links the Road to Worlds section. */
  careerHref?: string;
  /** v2.4 (#451): the Player Career landing in the page's language; a build without the mode passes none. */
  playerHref?: string;
}) {
  // v2.2.11: the Road to Worlds section leads (most search visits come for the
  // career mode), and only a build that ships the mode shows it. The order is
  // set here so the EN/PT/FR section arrays stay as translated.
  // v2.4 (#451): the Player Career section follows it, where the page passes its landing.
  const hrefs: Record<string, { href: string; label: string } | undefined> = {
    career: careerHref ? { href: careerHref, label: content.careerLink } : undefined,
    player: playerHref ? { href: playerHref, label: content.playerLink } : undefined,
  };
  const rank = (id: string) => (id === "career" ? 0 : id === "player" ? 1 : 2);
  const sections = content.sections
    .filter((s) => (s.id !== "career" || FEATURES.careerMode) && (s.id !== "player" || playerHref))
    .sort((a, b) => rank(a.id) - rank(b.id));
  return (
    <section aria-labelledby="home-about-heading" className="mt-5 border-t border-line pt-4 sm:mt-14 sm:pt-10">
      <h2 id="home-about-heading" className="section-title max-sm:!text-lg">
        {content.heading}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-sub max-sm:mt-2 max-sm:text-[13px] max-sm:leading-snug">{content.intro}</p>

      <PhoneMore label={content.more}>
      <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-7 max-sm:mt-4 max-sm:gap-y-5 md:grid-cols-2">
        {sections.map((s) => (
          <article key={s.id}>
            <h3 className="card-title">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-sub">{s.body}</p>
            {hrefs[s.id] ? (
              <p className="mt-2 text-sm font-semibold">
                <AppLink href={hrefs[s.id]!.href} className="text-ink underline underline-offset-4">
                  {hrefs[s.id]!.label}
                </AppLink>
              </p>
            ) : null}
          </article>
        ))}
      </div>

      <nav aria-label={content.links.heading} className="mt-10 max-sm:mt-4">
        <h3 className="card-title">{content.links.heading}</h3>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm font-semibold max-sm:text-[13px] max-sm:leading-tight sm:gap-x-12 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <AppLink href={l.href} className="flex min-h-11 items-center text-sub underline-offset-4 transition-colors hover:text-ink hover:underline sm:min-h-9">
                {l.label}
              </AppLink>
            </li>
          ))}
        </ul>
      </nav>
      </PhoneMore>
    </section>
  );
}
