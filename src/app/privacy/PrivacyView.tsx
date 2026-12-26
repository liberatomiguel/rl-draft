"use client";

/** Client view so the prose follows the EN/PT language switch (v1.1.0).
 *  Metadata stays on the server page.tsx for SEO. */

import { PhoneSection } from "@/components/ui/PhoneSection";
import { SITE } from "@/config/site";
import { useCopy } from "@/content/copy";
import { BackToMenu } from "@/components/layout/LeaveRunGuard";

export function PrivacyView() {
  const { PRIVACY } = useCopy();

  return (
    <div className="rise-in mx-auto max-w-3xl">
      <BackToMenu />
      <header className="mb-8 max-sm:mb-4">
        <p className="kicker mb-1">{PRIVACY.kicker}</p>
        <h1 className="display text-3xl font-bold uppercase tracking-wide text-ink md:text-4xl">
          {PRIVACY.title}
        </h1>
      </header>

      <div className="space-y-6 max-sm:space-y-2">
        {PRIVACY.sections.map((s, n) => (
          <section key={s.title} className="panel p-5 max-sm:px-4 max-sm:py-1">
            <PhoneSection title={s.title} label={s.title} startOpen={n === 0} headingClassName="display text-sm font-bold uppercase tracking-[0.16em] text-ink sm:mb-2" bodyClassName="space-y-2 max-sm:pb-3">
              {s.body.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-sub">
                  {p}
                </p>
              ))}
            </PhoneSection>
          </section>
        ))}

        <p className="text-xs text-faint">
          {PRIVACY.contactBefore} {SITE.author} {PRIVACY.contactBetween}{" "}
          <a
            href={SITE.authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sub underline-offset-4 hover:text-ink hover:underline"
          >
            X
          </a>
          .
        </p>
      </div>
    </div>
  );
}
