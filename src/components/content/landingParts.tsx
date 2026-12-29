import { AppLink } from "@/components/ui/AppLink";
import { PhoneSection } from "@/components/ui/PhoneSection";
import { ChevronRightIcon } from "@/components/ui/icons";
import { SectionTitle } from "@/components/ui/Panel";
import { careerShotSize, careerShotSrc, type CareerShotId } from "@/lib/assets";
import { cx } from "@/lib/util";
import type { ContentPageCopy, RelatedLink } from "./ContentArticle";

/** The blocks the two career landings share (CareerLanding, PlayerLanding). */

export function Shot({ id, alt, eager = false, sizes }: { id: CareerShotId; alt: string; eager?: boolean; sizes: string }) {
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

export function SectionText({ heading, body }: { heading: string; body: string }) {
  return (
    <div>
      <SectionTitle title={heading} className="!mb-2" />
      <p className="text-[15px] leading-relaxed text-sub">{body}</p>
    </div>
  );
}

/** Two things side by side: a table a reader (and a search engine) can quote. */
export function CompareTable({ data, className }: { data: { caption: string; head: string[]; rows: string[][] }; className?: string }) {
  return (
    <div className={cx("panel overflow-hidden", className)}>
      <table className="w-full table-fixed border-collapse text-left text-[13px] leading-snug sm:text-[15px]">
        <caption className="kicker px-4 pt-4 text-left">{data.caption}</caption>
        <thead>
          <tr className="border-b border-line">
            {data.head.map((h, c) => (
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
          {data.rows.map((row, r) => (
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
  );
}

export function LandingFaq({ title, faqs }: { title: string; faqs: ContentPageCopy["faqs"] }) {
  if (!faqs?.length) return null;
  return (
    <section className="mt-12 max-sm:mt-6 md:mt-16">
      <SectionTitle title={title} className="mb-5" />
      <div className="grid gap-x-12 gap-y-7 max-sm:gap-y-0 max-sm:divide-y max-sm:divide-line md:grid-cols-2">
        {faqs.map((f, i) => (
          <div key={i} className="max-sm:py-1">
            <PhoneSection as="h3" title={f.q} label={f.q} headingClassName="text-base font-semibold leading-snug text-ink">
              <p className="mt-1.5 text-[15px] leading-relaxed text-sub max-sm:mt-0 max-sm:pb-3">{f.a}</p>
            </PhoneSection>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GuideCards({ label, guides }: { label?: string; guides: RelatedLink[] }) {
  if (!guides.length) return null;
  return (
    <nav aria-label={label} className="mt-12 max-sm:mt-6 md:mt-16">
      <h2 className="section-title">{label}</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {guides.map((g) => (
          <li key={g.href}>
            <AppLink href={g.href} className="panel row-link h-full px-4 py-3 hover:!bg-surface-strong">
              <span className="min-w-0 text-[15px] font-semibold text-ink">{g.label}</span>
              <ChevronRightIcon className="row-chevron size-4" />
            </AppLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function RelatedPages({ related, label }: { related?: RelatedLink[]; label?: string }) {
  if (!related?.length) return null;
  return (
    <nav aria-label={label} className="mt-12 border-t border-line pt-8 max-sm:mt-5 max-sm:py-1">
      <PhoneSection title={label} label={label ?? ""} headingClassName="section-title max-sm:!text-lg">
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
  );
}
