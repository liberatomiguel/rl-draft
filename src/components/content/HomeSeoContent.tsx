import { AppLink } from "@/components/ui/AppLink";
import { FEATURES } from "@/config/balance";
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
}: {
  content: Copy["HOME_SEO"];
  links: SeoLink[];
  /** v2.2.11: the career landing in the page's language; links the Road to Worlds section. */
  careerHref?: string;
}) {
  // v2.2.11: the Road to Worlds section leads (most search visits come for the
  // career mode), and only a build that ships the mode shows it. The order is
  // set here so the EN/PT/FR section arrays stay as translated.
  const sections = content.sections
    .filter((s) => s.id !== "career" || FEATURES.careerMode)
    .sort((a, b) => Number(b.id === "career") - Number(a.id === "career"));
  return (
    <section
      aria-labelledby="home-about-heading"
      className="mt-10 border-t border-line pt-6 text-left sm:mt-16 sm:pt-10"
    >
      <h2
        id="home-about-heading"
        className="display max-w-3xl text-lg font-bold uppercase tracking-wide text-ink sm:text-xl md:text-2xl"
      >
        {content.heading}
      </h2>
      <p className="mt-2 max-w-3xl text-xs leading-relaxed text-sub sm:mt-3 sm:text-sm md:text-base">
        {content.intro}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-4 sm:mt-8 sm:gap-y-7 md:grid-cols-2">
        {sections.map((s) => (
          <article key={s.id}>
            <h3 className="display text-sm font-bold uppercase tracking-wide text-orange-bright sm:text-base">
              {s.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-sub sm:mt-1.5 sm:text-sm">{s.body}</p>
            {s.id === "career" && careerHref ? (
              <p className="mt-1.5 text-xs font-semibold sm:mt-2 sm:text-sm">
                <AppLink
                  href={careerHref}
                  className="text-blue-bright underline underline-offset-4 transition-colors hover:text-cyan"
                >
                  {content.careerLink} →
                </AppLink>
              </p>
            ) : null}
          </article>
        ))}
      </div>

      <nav aria-label={content.links.heading} className="mt-6 sm:mt-10">
        <h3 className="kicker mb-2 sm:mb-3">{content.links.heading}</h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold sm:gap-x-5 sm:gap-y-2 sm:text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <AppLink
                href={l.href}
                className="text-blue-bright underline-offset-4 transition-colors hover:text-cyan hover:underline"
              >
                {l.label}
              </AppLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
