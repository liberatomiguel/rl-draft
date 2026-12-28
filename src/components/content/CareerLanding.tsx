import { AppLink } from "@/components/ui/AppLink";
import { PhoneMore } from "@/components/ui/PhoneMore";
import { PhoneSection } from "@/components/ui/PhoneSection";
import { buttonClass } from "@/components/ui/Button";
import { ArrowLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { SectionTitle } from "@/components/ui/Panel";
import { careerShotSize, careerShotSrc, type CareerShotId } from "@/lib/assets";
import { cx } from "@/lib/util";
import type { ContentPageCopy, RelatedLink } from "./ContentArticle";

/**
 * The career landing (/rocket-league-manager and /pt/manager-rocket-league),
 * v2.1.2 (DESIGN-DECISIONS #313). The two ways in are the page's focal point,
 * drawn like the home's two doors, and each opens its road directly.
 * Under them: the game, its figures, the organizations to take over as cards,
 * the comparison with the PC mods, the steps, and the features beside their
 * captures. The H1, the H2s and the FAQ are the article's, all in the static
 * HTML: no block is folded or rendered on the client only.
 */

/** One organization card: the data the server route reads from the database. */
export type LandingOrg = {
  id: string;
  name: string;
  region: string;
  stature: "elite" | "contender" | "mid";
  logo: string | null;
  href: string;
};

export type LandingConfig = {
  hero: CareerShotId;
  /** Section id → the capture shown beside it, or (v2.2.7, #376) a row of captures under it. */
  shots: Partial<Record<string, CareerShotId | readonly CareerShotId[]>>;
  /** The "Found your club" door's art (a static SVG). */
  foundArt: string;
  /** The logos in the takeover door's window. */
  doorLogos: { id: string; name: string; logo: string | null }[];
  orgs: LandingOrg[];
  /** R481: three organizations for three kinds of career, each opening its file. */
  starts: { id: string; name: string; region: string; start: "favourite" | "rebuild" | "underdog"; logo: string | null; href: string }[];
  foundHref: string;
  takeoverHref: string;
  guides: RelatedLink[];
};

function Shot({ id, alt, eager = false, sizes }: { id: CareerShotId; alt: string; eager?: boolean; sizes: string }) {
  const { src, srcSet } = careerShotSrc(id);
  const size = careerShotSize(id);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP in public/landing (static export, no optimizer)
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={size.width}
      height={size.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className="h-auto w-full rounded-xl"
    />
  );
}

/** An org's mark, or its initials on the card's stock when the art is missing. */
function OrgMark({ name, logo, size, className }: { name: string; logo: string | null; size: number; className?: string }) {
  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- hashed WebP from the asset manifest (orgLogoSrc)
      <img
        src={logo}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={cx("shrink-0 object-contain", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  return (
    <span
      aria-hidden
      className="display flex shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-sm font-semibold text-sub"
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}

/** One of the two ways in, drawn like the home's doors: the art on top, the whole board is the link. */
function Door({
  primary,
  art,
  title,
  body,
  action,
  href,
}: {
  primary?: boolean;
  art: React.ReactNode;
  title: string;
  body: string;
  action: string;
  href: string;
}) {
  return (
    <AppLink
      href={href}
      className={cx(
        "panel group flex h-full flex-col p-4 transition-colors hover:bg-surface-strong sm:p-6",
        // v2.3.13: two players in three take over an org, so that door comes first on a phone.
        primary && "max-sm:order-first",
      )}
    >
      <span className="flex h-14 items-center justify-center overflow-hidden sm:h-32">{art}</span>
      <span className="block flex-1">
        <span className="display mt-3 block text-2xl font-bold uppercase leading-none text-ink sm:mt-6 sm:text-[2.25rem]">{title}</span>
        <span className="mt-2 block text-sm leading-snug text-sub sm:text-[15px]">{body}</span>
      </span>
      <span
        className={cx(
          buttonClass(primary ? "primary" : "secondary", "lg"),
          "mt-3 w-full sm:mt-6 sm:w-fit",
          primary ? "group-hover:bg-orange-bright" : "group-hover:bg-white/[0.15]",
        )}
      >
        {action}
      </span>
    </AppLink>
  );
}

function SectionText({ heading, body }: { heading: string; body: string }) {
  return (
    <div>
      <SectionTitle title={heading} className="!mb-2" />
      <p className="text-[15px] leading-relaxed text-sub">{body}</p>
    </div>
  );
}

export function CareerLanding({
  copy,
  config,
  backHref,
  backLabel,
  related,
  relatedLabel,
  moreLabel,
}: {
  copy: ContentPageCopy;
  config: LandingConfig;
  backHref: string;
  backLabel: string;
  related?: RelatedLink[];
  relatedLabel?: string;
  /** The phone's button that opens the reading part. */
  moreLabel: string;
}) {
  const L = copy.landing;
  if (!L) return null;
  // The sections drawn beside a capture, in order (the side alternates along them).
  const shotSections = copy.sections.map((s) => s.id ?? "").filter((id) => id && config.shots[id]);
  const doors = (
    <>
      <Door
        art={
          // eslint-disable-next-line @next/next/no-img-element -- a static SVG drawn once from the crest renderer (landingArt.probe)
          <img src={config.foundArt} alt="" width={296} height={112} className="h-12 w-auto sm:h-28" decoding="async" />
        }
        title={L.doors.found.title}
        body={L.doors.found.body}
        action={L.doors.found.action}
        href={config.foundHref}
      />
      <Door
        primary
        art={
          <span className="flex items-center justify-center gap-2.5 sm:gap-4 lg:gap-6" aria-hidden>
            {config.doorLogos.map((o, i) => (
              <span key={o.id} className={cx(i >= 5 && "max-[379px]:hidden")}>
                <OrgMark name={o.name} logo={o.logo} size={40} className="sm:!size-14" />
              </span>
            ))}
          </span>
        }
        title={L.doors.takeover.title}
        body={L.doors.takeover.body}
        action={L.doors.takeover.action}
        href={config.takeoverHref}
      />
    </>
  );

  return (
    <article>
      <AppLink href={backHref} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sub transition-colors hover:text-ink">
        <ArrowLeftIcon className="size-4" /> {backLabel}
      </AppLink>

      {/* ---- The job of the page: what it is, and the two ways in ---- */}
      {/* Every screen shows the two doors before the intro, so the first screen holds the action
          (v2.3.14, #407: on a laptop both buttons sat under the fold). Order only: the HTML keeps
          the intro first for a reader and a crawler. */}
      <header className="mt-1 flex flex-col">
        <h1 className="display text-[1.6rem] font-bold uppercase leading-[1.05] text-ink sm:text-3xl md:text-[2.5rem]">{copy.title}</h1>
        <p className="order-2 mt-4 text-[15px] leading-relaxed text-sub sm:mt-6 sm:text-base">{copy.intro}</p>
        <div className="order-1 mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">{doors}</div>
        <section className="order-1 mt-6" aria-label={L.starts.title}>
          <h2 className="card-title">{L.starts.title}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {config.starts.map((o) => (
              <li key={o.id}>
                <AppLink
                  href={o.href}
                  aria-label={`${L.orgs.action}: ${o.name}`}
                  className="panel flex h-full items-center gap-3 p-3 transition-colors hover:border-orange sm:items-start sm:p-4"
                >
                  <OrgMark name={o.name} logo={o.logo} size={44} />
                  <span className="min-w-0">
                    <span className="kicker block">{L.starts.label[o.start]}</span>
                    <span className="display block truncate text-[15px] font-semibold text-ink">
                      {o.name} <span className="text-xs font-normal text-faint">{o.region}</span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-sub">{L.starts.body[o.start]}</span>
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </section>
        {copy.badges && copy.badges.length > 0 ? (
          <ul className="order-3 mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-ink">
            {copy.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : null}
      </header>

      {/* ---- The game, and its figures ---- */}
      <figure className="mt-10">
        <Shot id={config.hero} alt={L.shots[config.hero] ?? copy.title} eager sizes="(min-width: 1152px) 1120px, 100vw" />
      </figure>
      <dl className="mt-6 grid grid-cols-3 gap-x-4">
        {L.figures.map((f) => (
          <div key={f.label} className="flex flex-col">
            <dd className="display text-3xl font-bold tabular-nums leading-none text-ink sm:text-5xl">{f.value}</dd>
            <dt className="kicker mt-2 leading-snug">{f.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-6 sm:hidden" />
      <PhoneMore label={moreLabel}>
      <div className="mt-12 space-y-12 max-sm:mt-4 max-sm:space-y-8 md:mt-16 md:space-y-16">
        {copy.sections.map((s, i) => {
          // The organizations to take over: a grid of cards (DESIGN.md: a choice among teams is cards).
          if (s.id === "takeover") {
            return (
              <section key={i}>
                <SectionText heading={s.heading} body={s.body} />
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {config.orgs.map((o, n) => (
                    <li key={o.id} className={cx(n >= 8 && "max-sm:hidden")}>
                      <AppLink
                        href={o.href}
                        aria-label={`${L.orgs.action}: ${o.name}`}
                        className="panel flex h-full min-h-20 items-center gap-3 p-3 transition-colors hover:bg-surface-strong sm:p-4"
                      >
                        <OrgMark name={o.name} logo={o.logo} size={44} />
                        <span className="min-w-0">
                          <span className="block truncate text-[15px] font-semibold text-ink">{o.name}</span>
                          <span className="mt-0.5 flex flex-wrap gap-x-3 text-[13px] text-sub">
                            <span>{o.region}</span>
                            <span>{L.orgs.stature[o.stature]}</span>
                          </span>
                        </span>
                      </AppLink>
                    </li>
                  ))}
                </ul>
                <p className="mt-5">
                  <AppLink href={config.takeoverHref} className={buttonClass("secondary", "md")}>
                    {L.orgs.more}
                  </AppLink>
                </p>
              </section>
            );
          }
          // The PC mods, side by side with Road to Worlds: a table a reader (and a search engine) can quote.
          if (s.id === "mod") {
            return (
              <section key={i}>
                <SectionTitle title={s.heading} />
                <div className="mt-5 grid gap-6 md:grid-cols-5 md:gap-10">
                  <p className="text-[15px] leading-relaxed text-sub md:col-span-2">{s.body}</p>
                  <div className="panel overflow-hidden md:col-span-3">
                    <table className="w-full table-fixed border-collapse text-left text-[13px] leading-snug sm:text-[15px]">
                      <caption className="kicker px-4 pt-4 text-left">{L.compare.caption}</caption>
                      <thead>
                        <tr className="border-b border-line">
                          {L.compare.head.map((h, c) => (
                            <th
                              key={c}
                              scope="col"
                              className={cx(
                                "px-3 py-3 font-semibold sm:px-4",
                                c === 0 ? "w-[30%]" : "",
                                c === 1 ? "text-ink" : "text-sub",
                              )}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {L.compare.rows.map((row, r) => (
                          <tr key={r} className="border-b border-line last:border-0">
                            <th scope="row" className="px-3 py-3 align-top font-normal text-sub sm:px-4">
                              {row[0]}
                            </th>
                            <td className="px-3 py-3 align-top font-semibold text-ink sm:px-4">{row[1]}</td>
                            <td className="px-3 py-3 align-top text-sub sm:px-4">{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            );
          }
          // How to play: the steps as numbered rows in one board.
          if (s.id === "howto") {
            return (
              <section key={i}>
                <SectionText heading={s.heading} body={s.body} />
                <ol className="panel mt-5 divide-y divide-line">
                  {L.steps.map((step, n) => (
                    <li key={n} className="flex items-baseline gap-4 px-4 py-3.5 sm:px-5">
                      <span className="display w-6 shrink-0 text-xl font-bold tabular-nums text-faint">{n + 1}</span>
                      <span className="text-[15px] leading-snug text-ink">{step}</span>
                    </li>
                  ))}
                </ol>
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
          // v2.2.7 (#376): a feature told by several captures (the match viewer): the text, then the row.
          if (typeof shot !== "string") {
            return (
              <section key={i}>
                <SectionText heading={s.heading} body={s.body} />
                <ul className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
                  {shot.map((id) => (
                    <li key={id}>
                      <Shot id={id} alt={L.shots[id] ?? s.heading} sizes="(min-width: 1024px) 330px, (min-width: 640px) 33vw, 100vw" />
                    </li>
                  ))}
                </ul>
              </section>
            );
          }
          // A feature beside its capture, the side alternating.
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

      {config.guides.length > 0 ? (
        <nav aria-label={copy.guidesLabel} className="mt-12 max-sm:mt-6 md:mt-16">
          <h2 className="section-title">{copy.guidesLabel}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {config.guides.map((g) => (
              <li key={g.href}>
                <AppLink href={g.href} className="panel row-link h-full px-4 py-3 hover:!bg-surface-strong">
                  <span className="min-w-0 text-[15px] font-semibold text-ink">{g.label}</span>
                  <ChevronRightIcon className="row-chevron size-4" />
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {copy.faqs && copy.faqs.length > 0 ? (
        <section className="mt-12 max-sm:mt-6 md:mt-16">
          <SectionTitle title={L.faqTitle} />
          <div className="grid gap-x-12 gap-y-7 max-sm:gap-y-0 max-sm:divide-y max-sm:divide-line md:grid-cols-2">
            {copy.faqs.map((f, i) => (
              <div key={i} className="max-sm:py-1">
                <PhoneSection as="h3" title={f.q} label={f.q} headingClassName="text-base font-semibold leading-snug text-ink">
                  <p className="mt-1.5 text-[15px] leading-relaxed text-sub max-sm:mt-0 max-sm:pb-3">{f.a}</p>
                </PhoneSection>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ---- The two ways in, again, for the reader who scrolled to the end ---- */}
      <section className="mt-12 max-sm:mt-6 md:mt-16">
        <SectionTitle title={L.final.title} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <AppLink href={config.foundHref} className={buttonClass("secondary", "lg")}>
            {L.doors.found.action}
          </AppLink>
          <AppLink href={config.takeoverHref} className={buttonClass("primary", "lg")}>
            {L.doors.takeover.action}
          </AppLink>
        </div>
      </section>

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
