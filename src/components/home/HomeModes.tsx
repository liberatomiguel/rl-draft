"use client";

/**
 * The Home's two doors, the draft and the career, side by side and equal: each
 * on one of the two sides' colours, with its own picture and its own filled
 * button. The picture has its own band, so nothing is ever drawn over the text.
 */

import type { CSSProperties } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { orgLogoSrc } from "@/lib/assets";
import { clubColorOf } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { AppLink } from "@/components/ui/AppLink";
import { buttonClass } from "@/components/ui/Button";
import { HomeCardFan } from "./HomeCardFan";
import { HOME_CLUBS } from "./homeCards";

interface Warm {
  onPointerEnter: (e: React.PointerEvent) => void;
  onFocus: () => void;
}

const TITLE = "display text-[2.125rem] font-bold uppercase leading-none sm:text-[3rem]";
const LINE = "mt-2 text-[15px] font-medium leading-snug sm:text-base";
const CTA = "whitespace-nowrap max-sm:flex-1 max-sm:!px-3";

/** The clubs a manager can run, each on its colour. */
function ClubWall() {
  return (
    <div className="grid h-full grid-cols-4 grid-rows-2" aria-hidden>
      {HOME_CLUBS.map((id) => {
        const src = orgLogoSrc(id, 128);
        const color = clubColorOf({ realOrgRef: id, colors: { primary: "" } });
        return (
          <span key={id} className="club-tile grid min-h-0 place-items-center" data-club-ink={color.tone} data-mark={color.mark} style={{ "--club": color.field } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts */}
            {src ? <img src={src} alt="" width={128} height={128} decoding="async" className="size-14 object-contain sm:size-20" /> : null}
          </span>
        );
      })}
    </div>
  );
}

const ART = "h-48 shrink-0 sm:h-72";

export function HomeModes({ onClassic, onQuick, warm }: { onClassic: () => void; onQuick: () => void; warm: Warm }) {
  const { HOME } = useCopy();
  const careerOn = FEATURES.careerMode;
  return (
    <section aria-label={HOME.modes} className={cx("grid grid-cols-1 gap-3 sm:gap-4", careerOn && "lg:grid-cols-2")}>
      <div className="solid solid-orange group flex flex-col">
        {/* The whole card starts a draft; Quick Draft sits above its hit area. */}
        <button type="button" aria-label={HOME.playNow} onClick={onClassic} {...warm} className="absolute inset-0 z-[1] cursor-pointer rounded-[inherit] outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-paper-ink/60" />
        <div className={cx(ART, "flex items-center justify-center pt-3 sm:pt-4")}>
          <HomeCardFan className="w-full max-w-[16.5rem] sm:max-w-[20.5rem]" />
        </div>
        <div className="pointer-events-none relative z-[2] flex flex-1 flex-col bg-[#ff6a1a] p-4 sm:p-6">
          <h2 className={TITLE}>{HOME.playClassic}</h2>
          <p className={LINE}>{HOME.playClassicDesc}</p>
          <div className="mt-auto flex gap-2 pt-4 sm:pt-6">
            <span aria-hidden className={cx(buttonClass("primary", "lg"), CTA, "!bg-paper-ink !text-paper group-hover:!bg-[#1c2130]")}>{HOME.playNow}</span>
            <button type="button" onClick={onQuick} {...warm} className={cx(buttonClass("secondary", "lg"), CTA, "pointer-events-auto !bg-paper-ink/15 !text-paper-ink hover:!bg-paper-ink/25")}>{HOME.quickDraftCta}</button>
          </div>
        </div>
      </div>

      {careerOn ? (
        <AppLink href="/career" className="solid solid-blue group flex flex-col">
          <div className={ART}><ClubWall /></div>
          <div className="flex flex-1 flex-col p-4 sm:p-6">
            <h2 className={TITLE}>{HOME.careerTitle}</h2>
            <p className={LINE}>{HOME.careerDesc}</p>
            <div className="mt-auto flex pt-4 sm:pt-6">
              <span className={cx(buttonClass("primary", "lg"), CTA, "!bg-paper !text-paper-ink group-hover:!bg-white")}>{HOME.careerPlay}</span>
            </div>
          </div>
        </AppLink>
      ) : null}
    </section>
  );
}
