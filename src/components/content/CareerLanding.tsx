import { AppLink } from "@/components/ui/AppLink";
import { buttonClass } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/Panel";
import { careerShotSize, careerShotSrc, type CareerShotId } from "@/lib/assets";
import { cx } from "@/lib/util";
import type { ContentPageCopy, RelatedLink } from "./ContentArticle";

/**
 * The career landing (/rocket-league-manager and /pt/manager-rocket-league),
 * v2.1.2 (DESIGN-DECISIONS #313). The two ways in are the page's focal point,
 * drawn as the wizard's own door (the two solids DESIGN.md allows: found on
 * the career's blue, take over on orange), and each opens its road directly.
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
      className="h-auto w-full rounded-[12px] border border-line"
    />
  );
}

/** An org's mark, or its initials on the card's stock when the art is missing. */
function OrgMark({ name, logo, size }: { name: string; logo: string | null; size: number }) {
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
        className="shrink-0 object-contain"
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
      className="display flex shrink-0 items-center justify-center rounded-md border border-line bg-surface text-xs font-semibold text-sub"
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}

/** One of the two ways in: a solid finished like a card, the whole card is the link. */
function Door({
  tone,
  art,
  title,
  body,
  action,
  href,
}: {
  tone: "blue" | "orange";
  art: React.ReactNode;
  title: string;
  body: string;
  action: string;
  href: string;
}) {
  const onOrange = tone === "orange";
  return (
    <AppLink
      href={href}
      className={cx(
        "solid group flex h-full flex-col p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6",
        // v2.3.13: two players in three take over an org, so that door comes first on a phone.
        onOrange ? "solid-orange max-sm:order-first" : "solid-blue",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-bright",
      )}
    >
      {/* The picture window: the card's own dark stock, cut into the solid. */}
      <span className="flex h-12 items-center justify-center overflow-hidden rounded-[10px] border border-black/25 bg-bg sm:h-28">
        {art}
      </span>
      <span className="block flex-1">
        <span className="display mt-2.5 block text-xl font-bold uppercase leading-[1.05] tracking-[0.03em] sm:mt-5 sm:text-[1.75rem]">
          {title}
        </span>
        <span className={cx("mt-1.5 block max-w-md text-sm leading-snug sm:mt-2 sm:text-[15px]", onOrange ? "font-semibold" : "font-medium")}>
          {body}
        </span>
      </span>
      <span
        className={cx(
          buttonClass("primary", "lg"),
          "mt-3 w-full sm:mt-6 sm:w-fit sm:px-8",
          onOrange ? "!bg-paper-ink !text-paper group-hover:!bg-[#1b2030]" : "!bg-paper !text-paper-ink group-hover:!bg-white",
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
      <SectionTitle title={heading} />
      <p className="mt-4 text-[15px] leading-relaxed text-sub">{body}</p>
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
}: {
  copy: ContentPageCopy;
  config: LandingConfig;
  backHref: string;
  backLabel: string;
  related?: RelatedLink[];
  relatedLabel?: string;
}) {
  const L = copy.landing;
  if (!L) return null;
  // The sections drawn beside a capture, in order (the side alternates along them).
  const shotSections = copy.sections.map((s) => s.id ?? "").filter((id) => id && config.shots[id]);
  const doors = (
    <>
      <Door
        tone="blue"
        art={
          // eslint-disable-next-line @next/next/no-img-element -- a static SVG drawn once from the crest renderer (landingArt.probe)
          <img src={config.foundArt} alt="" width={296} height={112} className="h-10 w-auto sm:h-20" decoding="async" />
        }
        title={L.doors.found.title}
        body={L.doors.found.body}
        action={L.doors.found.action}
        href={config.foundHref}
      />
      <Door
        tone="orange"
        art={
          <span className="flex items-center justify-center gap-2.5 px-2 sm:gap-4" aria-hidden>
            {config.doorLogos.map((o, i) => (
              <span key={o.id} className={cx(i >= 5 && "max-[379px]:hidden")}>
                <OrgMark name={o.name} logo={o.logo} size={40} />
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
    <article className="rise-in mx-auto max-w-5xl">
      <AppLink
        href={backHref}
        className="display inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sub transition-colors hover:text-ink"
      >
        <span aria-hidden>←</span> {backLabel}
      </AppLink>

      {/* ---- The job of the page: what it is, and the two ways in ---- */}
      {/* Every screen shows the two doors before the intro, so the first screen holds the action
          (v2.3.14, #407: on a laptop both buttons sat under the fold). Order only: the HTML keeps
          the intro first for a reader and a crawler. */}
      <header className="mt-4 flex flex-col sm:mt-6">
        <p className="kicker mb-2">{copy.kicker}</p>
        <h1 className="display max-w-4xl text-[1.6rem] font-bold uppercase leading-[1.08] sm:text-3xl tracking-[0.03em] text-ink md:text-[2.6rem]">
          {copy.title}
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-sub order-2 sm:mt-6 sm:text-base md:text-lg">{copy.intro}</p>
        <div className="order-1 mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">{doors}</div>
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
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-[0.06em] text-sub order-3">
            {copy.badges.map((b) => (
              <li key={b} className="flex items-center gap-1.5">
                <span aria-hidden className="h-1.5 w-1.5 rounded-[1px] bg-orange" />
                {b}
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      {/* ---- The game, and its figures ---- */}
      <figure className="mt-10">
        <Shot id={config.hero} alt={L.shots[config.hero] ?? copy.title} eager sizes="(min-width: 1024px) 1024px, 100vw" />
      </figure>
      <dl className="mt-6 grid grid-cols-3 divide-x divide-line border-y border-line">
        {L.figures.map((f) => (
          <div key={f.label} className="px-3 py-4 text-center sm:px-6">
            <dd className="display text-3xl font-bold tabular-nums leading-none text-ink sm:text-[2.5rem]">{f.value}</dd>
            <dt className="mt-2 text-xs leading-snug text-faint sm:text-[13px]">{f.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
        {copy.sections.map((s, i) => {
          // The organizations to take over: a grid of cards (DESIGN.md: a choice among teams is cards).
          if (s.id === "takeover") {
            return (
              <section key={i}>
                <div className="max-w-3xl">
                  <SectionText heading={s.heading} body={s.body} />
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {config.orgs.map((o, n) => (
                    <li key={o.id} className={cx(n >= 8 && "max-sm:hidden")}>
                      <AppLink
                        href={o.href}
                        aria-label={`${L.orgs.action}: ${o.name}`}
                        className="panel group flex h-full items-center gap-3 p-3 transition-colors hover:border-orange sm:p-4"
                      >
                        <OrgMark name={o.name} logo={o.logo} size={44} />
                        <span className="min-w-0">
                          <span className="display block truncate text-[15px] font-semibold text-ink">{o.name}</span>
                          <span className="mt-0.5 block text-xs text-faint">
                            {o.region} · {L.orgs.stature[o.stature]}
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
                    <table className="w-full table-fixed border-collapse text-left text-[13px] leading-snug sm:text-sm">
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
                                c === 1 ? "display text-ink" : "display text-sub",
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
                            <th scope="row" className="px-3 py-3 align-top text-xs font-normal text-faint sm:px-4 sm:text-[13px]">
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
              <section key={i} className="max-w-3xl">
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
              <section key={i} className="max-w-3xl">
                <SectionText heading={s.heading} body={s.body} />
              </section>
            );
          }
          // v2.2.7 (#376): a feature told by several captures (the match viewer): the text, then the row.
          if (typeof shot !== "string") {
            return (
              <section key={i}>
                <div className="max-w-3xl">
                  <SectionText heading={s.heading} body={s.body} />
                </div>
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

      {config.guides.length > 0 ? (
        <nav aria-label={copy.guidesLabel} className="mt-16 md:mt-20">
          <h2 className="kicker mb-3">{copy.guidesLabel}</h2>
          <ul className="panel grid divide-line sm:grid-cols-2 max-sm:divide-y sm:[&>li:nth-child(n+3)]:border-t sm:[&>li:nth-child(even)]:border-l sm:[&>li]:border-line">
            {config.guides.map((g) => (
              <li key={g.href}>
                <AppLink
                  href={g.href}
                  className="display flex h-full min-h-12 items-center justify-between gap-3 px-4 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:text-orange-bright"
                >
                  {g.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {copy.faqs && copy.faqs.length > 0 ? (
        <section className="mt-16 max-w-3xl md:mt-20">
          <SectionTitle title={L.faqTitle} />
          <div className="panel mt-5 divide-y divide-line">
            {copy.faqs.map((f, i) => (
              <div key={i} className="px-4 py-4 sm:px-5">
                <h3 className="display text-base font-semibold text-ink">{f.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-sub">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ---- The two ways in, again, for the reader who scrolled to the end ---- */}
      <section className="mt-16 md:mt-20">
        <SectionTitle title={L.final.title} kicker={L.final.body} />
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <AppLink href={config.foundHref} className={buttonClass("secondary", "lg")}>
            {L.doors.found.action}
          </AppLink>
          <AppLink href={config.takeoverHref} className={buttonClass("primary", "lg")}>
            {L.doors.takeover.action}
          </AppLink>
        </div>
      </section>

      {related && related.length > 0 ? (
        <nav aria-label={relatedLabel} className="mt-16 border-t border-line pt-8">
          <h2 className="kicker mb-3">{relatedLabel}</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {related.map((l) => (
              <li key={l.href}>
                <AppLink href={l.href} className="text-blue-bright underline-offset-4 transition-colors hover:text-cyan hover:underline">
                  {l.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </article>
  );
}
