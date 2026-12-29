import { AppLink } from "@/components/ui/AppLink";
import { PhoneMore } from "@/components/ui/PhoneMore";
import { buttonClass } from "@/components/ui/Button";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { SectionTitle } from "@/components/ui/Panel";
import type { CareerShotId } from "@/lib/assets";
import { cx } from "@/lib/util";
import type { ContentPageCopy, RelatedLink } from "./ContentArticle";
import { CompareTable, GuideCards, LandingFaq, RelatedPages, SectionText, Shot } from "./landingParts";

/**
 * The Player Career landing (/rocket-league-player-career and its PT and FR
 * twins), v2.4 (DESIGN-DECISIONS #452, #453). The opening board is the whole
 * promise in two pictures: the shared bedroom and the house by the sea. Under it
 * a match as the player sees it, then the career in its order, drawn with the
 * mode's own art. Everything is in the static HTML.
 */
export type PlayerLandingConfig = {
  hero: CareerShotId;
  /** Section id → the capture shown beside it (under the cards, for the chapters). */
  shots: Partial<Record<string, CareerShotId>>;
  art: { chapters: string[]; cups: string[]; homes: string[] };
  ranks: { name: string; src: string | null }[];
  logos: { id: string; name: string; logo: string | null }[];
  startHref: string;
  managerHref: string;
  guides: RelatedLink[];
};

/** A picture of the mode's art, transparent, at the size its box gives it. */
function Art({ src, size, eager = false, className }: { src: string; size: [number, number]; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- prebuilt, already sized and hashed (public/room)
    <img src={src} alt="" width={size[0]} height={size[1]} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" className={cx("object-contain", className)} />
  );
}

const HOME: [number, number] = [760, 500];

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
  const shotSections = copy.sections.map((s) => s.id ?? "").filter((id) => id !== "chapters" && config.shots[id]);
  return (
    <article>
      <AppLink href={backHref} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sub transition-colors hover:text-ink">
        <ArrowLeftIcon className="size-4" /> {backLabel}
      </AppLink>

      {/* The HTML keeps the intro right after the title; the screen shows the board and the button first. */}
      <header className="mt-1 flex flex-col">
        <h1 className="display text-[1.6rem] font-bold uppercase leading-[1.05] text-ink sm:text-3xl md:text-[2.5rem]">{copy.title}</h1>
        <p className="order-3 mt-5 text-[15px] leading-relaxed text-sub sm:mt-6 sm:text-base">{copy.intro}</p>
        <div className="panel order-1 mt-4 p-4 sm:mt-5 sm:p-6">
          <div className="relative grid grid-cols-2 gap-x-3 sm:gap-x-12">
            {(["from", "to"] as const).map((k) => (
              <div key={k} className="grid grid-rows-[auto_auto_1fr]">
                <Art src={config.art.homes[k === "from" ? 0 : 5]} size={HOME} eager className="h-28 w-full min-[380px]:h-32 sm:h-60" />
                <p className="display mt-3 text-lg font-bold uppercase leading-none text-ink sm:mt-4 sm:text-[2rem]">{L.road[k].title}</p>
                <p className="mt-2 text-[13px] leading-snug text-sub sm:text-[15px]">{L.road[k].body}</p>
              </div>
            ))}
            <ChevronRightIcon className="absolute left-1/2 top-12 size-7 -translate-x-1/2 text-faint sm:top-[6.5rem] sm:size-10" />
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row">
            <AppLink href={config.startHref} className={buttonClass("primary", "lg")}>
              {L.start}
            </AppLink>
            <AppLink href={config.managerHref} className={buttonClass("secondary", "lg")}>
              {L.manager}
            </AppLink>
          </div>
        </div>
        {copy.badges?.length ? (
          <ul className="order-4 mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-ink">
            {copy.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : null}
      </header>

      <figure className="mt-8 sm:mt-10">
        <Shot id={config.hero} alt={L.shots[config.hero] ?? copy.title} sizes="(min-width: 1152px) 1120px, 100vw" />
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
                  <ol className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                    {L.chapters.map((c, n) => (
                      <li key={n} className="panel flex gap-4 p-3 sm:flex-col sm:gap-0 sm:p-5">
                        <Art src={config.art.chapters[n]} size={[384, 384]} className="size-20 shrink-0 sm:mx-auto sm:size-36" />
                        <div className="min-w-0 max-sm:self-center sm:mt-4">
                          <h3 className="flex gap-2 text-[15px] font-semibold leading-snug text-ink sm:text-base">
                            <span className="tabular-nums text-faint">{n + 1}</span>
                            {c.title}
                          </h3>
                          <p className="mt-1 text-sm leading-snug text-sub">{c.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6">
                    <Shot id={config.shots.chapters!} alt={L.shots[config.shots.chapters!] ?? s.heading} sizes="(min-width: 1152px) 1120px, 100vw" />
                  </div>
                </section>
              );
            }
            // A season's three stages, beside their trophies.
            if (s.id === "rlcs") {
              return (
                <section key={i}>
                  <SectionText heading={s.heading} body={s.body} />
                  <ul className="panel mt-5 grid divide-line max-sm:divide-y sm:grid-cols-3 sm:divide-x">
                    {L.cups.map((c, n) => (
                      <li key={n} className="flex items-center gap-4 p-4 sm:flex-col sm:p-6 sm:text-center">
                        <Art src={config.art.cups[n]} size={[256, 256]} className="size-20 shrink-0 sm:size-40" />
                        <div>
                          <h3 className="display text-xl font-bold uppercase leading-none text-ink sm:text-2xl">{c.title}</h3>
                          <p className="mt-2 text-sm leading-snug text-sub sm:text-[15px]">{c.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            }
            // The homes he can live in, in the order he buys them.
            if (s.id === "life") {
              return (
                <section key={i}>
                  <SectionText heading={s.heading} body={s.body} />
                  <ol className="panel mt-5 grid grid-cols-2 gap-x-4 gap-y-6 p-4 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-8 sm:p-6">
                    {L.homes.map((h, n) => (
                      <li key={n}>
                        <Art src={config.art.homes[n]} size={HOME} className="h-auto w-full" />
                        <p className="mt-2 text-center text-sm font-semibold text-ink sm:text-[15px]">{h}</p>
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
                {s.id === "ranked" ? (
                  // The climb, one emblem a rank.
                  <ol className="panel mt-5 grid grid-cols-4 gap-x-2 px-2 py-4 sm:gap-x-6 sm:p-6">
                    {config.ranks.map((r) => (
                      <li key={r.name} className="text-center">
                        {r.src ? (
                          // eslint-disable-next-line @next/next/no-img-element -- hashed WebP from the asset manifest (rankSrc)
                          <img src={r.src} alt="" width={128} height={128} loading="lazy" decoding="async" className="mx-auto size-14 object-contain sm:size-32" />
                        ) : null}
                        <p className="mt-2 text-[13px] font-semibold leading-tight text-ink sm:text-base">{r.name}</p>
                      </li>
                    ))}
                  </ol>
                ) : null}
                <div className="mt-5 grid items-center gap-6 md:grid-cols-5 md:gap-10">
                  <div className={cx("md:col-span-2", flip && "md:order-2")}>
                    <p className="text-[15px] leading-relaxed text-sub">{s.body}</p>
                    {s.id === "clubs" ? (
                      <ul className="mt-5 grid grid-cols-6 items-center gap-3 md:grid-cols-3 md:gap-5">
                        {config.logos.map((o) => (
                          <li key={o.id} className="flex justify-center">
                            {o.logo ? (
                              // eslint-disable-next-line @next/next/no-img-element -- hashed WebP from the asset manifest (orgLogoSrc)
                              <img src={o.logo} alt={o.name} width={56} height={56} loading="lazy" decoding="async" className="size-10 object-contain md:size-14" />
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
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
        <SectionTitle title={L.final} className="mb-5" />
        <AppLink href={config.startHref} className={`${buttonClass("primary", "lg")} max-sm:w-full`}>
          {L.start}
        </AppLink>
      </section>

      <RelatedPages related={related} label={relatedLabel} />
    </article>
  );
}
