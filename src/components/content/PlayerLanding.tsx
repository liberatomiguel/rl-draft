import { AppLink } from "@/components/ui/AppLink";
import { PhoneMore } from "@/components/ui/PhoneMore";
import { buttonClass } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { SectionTitle } from "@/components/ui/Panel";
import type { CareerShotId } from "@/lib/assets";
import { cx } from "@/lib/util";
import type { ContentPageCopy, RelatedLink } from "./ContentArticle";
import { CompareTable, GuideCards, LandingFaq, RelatedPages, SectionText, Shot } from "./landingParts";

/**
 * The Player Career landing (/rocket-league-player-career and its PT and FR
 * twins), v2.4 (DESIGN-DECISIONS #451). One action, the game's home, then the
 * career told in its order: the eight chapters, and each part of the week beside
 * its capture. Everything is in the static HTML.
 */
export type PlayerLandingConfig = {
  hero: CareerShotId;
  /** Section id → the capture shown beside it. */
  shots: Partial<Record<string, CareerShotId>>;
  startHref: string;
  managerHref: string;
  guides: RelatedLink[];
};

export function PlayerLanding({
  copy,
  config,
  backHref,
  backLabel,
  related,
  relatedLabel,
  moreLabel,
}: {
  copy: ContentPageCopy;
  config: PlayerLandingConfig;
  backHref: string;
  backLabel: string;
  related?: RelatedLink[];
  relatedLabel?: string;
  /** The phone's button that opens the reading part. */
  moreLabel: string;
}) {
  const L = copy.playerLanding;
  if (!L) return null;
  const shotSections = copy.sections.map((s) => s.id ?? "").filter((id) => config.shots[id]);
  return (
    <article>
      <AppLink href={backHref} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sub transition-colors hover:text-ink">
        <ArrowLeftIcon className="size-4" /> {backLabel}
      </AppLink>

      <header className="mt-1">
        <h1 className="display text-[1.6rem] font-bold uppercase leading-[1.05] text-ink sm:text-3xl md:text-[2.5rem]">{copy.title}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-sub sm:text-base">{copy.intro}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <AppLink href={config.startHref} className={buttonClass("primary", "lg")}>
            {L.start}
          </AppLink>
          <AppLink href={config.managerHref} className={buttonClass("secondary", "lg")}>
            {L.manager}
          </AppLink>
        </div>
        {copy.badges?.length ? (
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-ink">
            {copy.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : null}
      </header>

      <figure className="mt-6 sm:mt-8">
        <Shot id={config.hero} alt={L.shots[config.hero] ?? copy.title} eager sizes="(min-width: 1152px) 1120px, 100vw" />
      </figure>

      <div className="mt-6 sm:hidden" />
      <PhoneMore label={moreLabel}>
        <div className="mt-12 space-y-12 max-sm:mt-4 max-sm:space-y-8 md:mt-16 md:space-y-16">
          {copy.sections.map((s, i) => {
            // The career in its eight chapters: a numbered board, in the order they are played.
            if (s.id === "chapters") {
              return (
                <section key={i}>
                  <SectionText heading={s.heading} body={s.body} />
                  <ol className="panel mt-5 divide-y divide-line">
                    {L.chapters.map((c, n) => (
                      <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-3 px-4 py-3.5 sm:grid-cols-[2rem_13rem_minmax(0,1fr)] sm:px-5">
                        <span className="display text-xl font-bold tabular-nums text-faint">{n + 1}</span>
                        <h3 className="text-[15px] font-semibold leading-snug text-ink">{c.title}</h3>
                        <p className="text-[15px] leading-snug text-sub max-sm:col-start-2 max-sm:mt-1">{c.body}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            }
            if (s.id === "compare") {
              return (
                <section key={i}>
                  <SectionTitle title={s.heading} />
                  <div className="mt-5 grid gap-6 md:grid-cols-5 md:gap-10">
                    <div className="md:col-span-2">
                      <p className="text-[15px] leading-relaxed text-sub">{s.body}</p>
                      <p className="mt-4">
                        <AppLink href={config.managerHref} className="font-semibold text-ink underline underline-offset-4">
                          {config.guides.find((g) => g.href === config.managerHref)?.label ?? L.manager}
                        </AppLink>
                      </p>
                    </div>
                    <CompareTable data={L.compare} className="md:col-span-3" />
                  </div>
                </section>
              );
            }
            const shot = s.id ? config.shots[s.id] : undefined;
            if (!shot) {
              return (
                <section key={i}>
                  <SectionText heading={s.heading} body={s.body} />
                </section>
              );
            }
            const flip = shotSections.indexOf(s.id ?? "") % 2 === 1;
            return (
              <section key={i}>
                <SectionTitle title={s.heading} />
                <div className="mt-5 grid items-center gap-6 md:grid-cols-5 md:gap-10">
                  <p className={cx("text-[15px] leading-relaxed text-sub md:col-span-2", flip && "md:order-2")}>{s.body}</p>
                  <div className="md:col-span-3">
                    <Shot id={shot} alt={L.shots[shot] ?? s.heading} sizes="(min-width: 768px) 600px, 100vw" />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </PhoneMore>

      <GuideCards label={copy.guidesLabel} guides={config.guides} />

      <LandingFaq title={L.faqTitle} faqs={copy.faqs} />

      <section className="mt-12 max-sm:mt-6 md:mt-16">
        <SectionTitle title={L.final} />
        <AppLink href={config.startHref} className={`${buttonClass("primary", "lg")} max-sm:w-full`}>
          {L.start}
        </AppLink>
      </section>

      <RelatedPages related={related} label={relatedLabel} />
    </article>
  );
}
