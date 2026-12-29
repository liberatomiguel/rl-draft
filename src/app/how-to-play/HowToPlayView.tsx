"use client";

/** Rules explainer. Client component so it follows the EN/PT language switch. */

import { AppLink } from "@/components/ui/AppLink";
import { DIFFICULTY } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { BackToMenu } from "@/components/layout/LeaveRunGuard";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { cx } from "@/lib/util";

export function HowToPlayView() {
  const { HOWTO, DIFFICULTY_LABELS } = useCopy();
  const phone = usePhoneView(["rules", "difficulties"] as const);

  return (
    <div className="rise-in mx-auto max-w-3xl">
      <BackToMenu />
      <SectionTitle as="h1" kicker={HOWTO.kicker} kickerWide title={HOWTO.title} className="mb-4 sm:mb-8" />
      <PhoneTabs label={HOWTO.title} value={phone.view} onChange={phone.setView} items={[{ value: "rules", label: HOWTO.kicker }, { value: "difficulties", label: HOWTO.difficultiesTitle }]} />

      <ol className={cx("space-y-2 sm:space-y-4", phone.only("rules"))}>
        {HOWTO.steps.map((step, i) => (
          <li key={i}>
            <Panel className="flex gap-3 p-3 sm:gap-4 sm:p-5">
              <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue/15 text-base font-bold text-blue-bright">
                {i + 1}
              </span>
              <div>
                <h2 className="display mb-1 text-lg font-bold uppercase tracking-wide text-ink">
                  {step.title}
                </h2>
                <p className="text-sm leading-relaxed text-sub">{step.body}</p>
              </div>
            </Panel>
          </li>
        ))}
      </ol>

      <SectionTitle title={HOWTO.difficultiesTitle} className="mb-4 mt-10 max-sm:hidden" />
      <div className={cx("grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3", phone.only("difficulties"))}>
        {(Object.keys(DIFFICULTY) as (keyof typeof DIFFICULTY)[]).map((id) => {
          const d = DIFFICULTY[id];
          return (
            <Panel key={id} className="p-3 sm:p-4">
              <div className="mb-1.5 flex items-center justify-between">
                <h3 className="display text-base font-bold uppercase tracking-wide text-ink">
                  {DIFFICULTY_LABELS[id].label}
                </h3>
                {d.requiresLegacyUnlock ? <Badge tone="gold">{HOWTO.unlockable}</Badge> : null}
              </div>
              <p className="mb-2 text-xs sm:mb-3 leading-relaxed text-sub">{DIFFICULTY_LABELS[id].tagline}</p>
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="blue">{HOWTO.reroll(d.rerolls)}</Badge>
                <Badge tone="neutral">
                  {d.overallLockedHidden ? HOWTO.ovrLockedHidden : HOWTO.ovrOptional}
                </Badge>
                <Badge tone="neutral">{HOWTO.xpMult(d.xpMultiplier)}</Badge>
              </div>
            </Panel>
          );
        })}
      </div>

      <Panel className={cx("mt-2 p-3 text-sm leading-relaxed text-sub sm:mt-10 sm:p-5", phone.only("difficulties"))}>
        <h3 className="display mb-2 text-base font-bold uppercase tracking-wide text-ink">
          {HOWTO.raritiesTitle}
        </h3>
        <p>
          {HOWTO.raritiesBefore}
          <span className="font-semibold text-slate-300">{HOWTO.raritySilver}</span>
          {HOWTO.raritiesMid1}
          <span className="font-semibold text-amber-300">{HOWTO.rarityGold}</span>
          {HOWTO.raritiesMid2}
          <span className="font-semibold text-cyan">{HOWTO.rarityBlue}</span>
          {HOWTO.raritiesAfter}
        </p>
      </Panel>

      <p className="mt-5 text-center sm:mt-10">
        <AppLink
          href="/"
          className="display inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-orange-bright to-orange px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#1a0d02] shadow-[0_0_28px_rgba(249,115,22,0.3)] transition-all hover:brightness-110"
        >
          {HOWTO.startFirst}
        </AppLink>
      </p>
    </div>
  );
}
