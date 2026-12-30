"use client";

/**
 * The Home's two leads, the draft and the career, side by side and equal. The
 * career's one turns into the player's own career once there is one to go on
 * with (`HomeCareer`, loaded only then: a save is large and its club needs the crests).
 */

import dynamic from "next/dynamic";
import type { CSSProperties } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { orgLogoSrc } from "@/lib/assets";
import { hasStoredCareer } from "@/lib/homeCareerKeys";
import { useCloudCareers } from "./useCloudCareers";
import { clubColorOf } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";
import { AppLink } from "@/components/ui/AppLink";
import { HomeCardArt } from "./HomeCardArt";
import { HOME_CLUBS } from "./homeCards";
import { LeadFrame, leadAction, leadSecond } from "./HomeLead";

interface Warm {
  onPointerEnter: (e: React.PointerEvent) => void;
  onFocus: () => void;
}

const HomeCareer = dynamic(() => import("./HomeCareer").then((m) => m.HomeCareer), { ssr: false, loading: () => <CareerWait /> });

/** Holds the card's place while the career is read. */
function CareerWait() {
  return <div className="panel min-h-[18rem] animate-pulse sm:min-h-[19rem]" aria-busy />;
}

/** Clubs a manager can run, each on its colour. */
function ClubWall() {
  return (
    <div className="absolute inset-0 grid grid-cols-2 grid-rows-3 [clip-path:polygon(1.5rem_0,100%_0,100%_100%,0_100%)] sm:[clip-path:polygon(3rem_0,100%_0,100%_100%,0_100%)]" aria-hidden>
      {HOME_CLUBS.map((id) => {
        const src = orgLogoSrc(id, 64);
        const color = clubColorOf({ realOrgRef: id, colors: { primary: "" } });
        return (
          <span key={id} className="club-tile grid min-h-0 place-items-center odd:pl-4 sm:odd:pl-8" data-club-ink={color.tone} data-mark={color.mark} style={{ "--club": color.field } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts */}
            {src ? <img src={src} alt="" width={64} height={64} decoding="async" className="size-9 object-contain sm:size-16" /> : null}
          </span>
        );
      })}
    </div>
  );
}

/** No career yet: the way in, where the kind of career is chosen. `guess`: the saves are not read yet. */
export function CareerDoor({ guess }: { guess?: boolean }) {
  const { HOME } = useCopy();
  return (
    <AppLink href="/career/new" className={cx("solid solid-blue group !block", guess && "home-door-wait")}>
      <LeadFrame
        title={HOME.careerTitle}
        line={HOME.careerDesc}
        art={<ClubWall />}
        actions={<span className={leadAction("!bg-paper !text-paper-ink group-hover:!bg-white")}>{HOME.careerPlay}</span>}
      />
    </AppLink>
  );
}

export function HomeModes({ onClassic, onQuick, warm }: { onClassic: () => void; onQuick: () => void; warm: Warm }) {
  const { HOME } = useCopy();
  const mounted = useMounted();
  const careerOn = FEATURES.careerMode;
  // A career from the account lands on this device: the card reads them again.
  const cloud = useCloudCareers();
  return (
    <section aria-label={HOME.modes} className={cx("grid grid-cols-1 gap-2.5 sm:gap-4", careerOn && "lg:grid-cols-2")}>
      <div className="solid solid-orange">
        <LeadFrame
          wideArt
          title={HOME.playClassic}
          line={HOME.playClassicDesc}
          art={<HomeCardArt />}
          actions={
            <>
              <button type="button" onClick={onClassic} {...warm} className={leadAction("!bg-paper-ink !text-paper hover:!bg-[#1c2130]")}>{HOME.playNow}</button>
              <button type="button" onClick={onQuick} {...warm} className={leadSecond("!bg-paper-ink/15 !text-paper-ink hover:!bg-paper-ink/25")}>{HOME.quickDraftCta}</button>
            </>
          }
        />
      </div>
      {careerOn ? mounted && hasStoredCareer() ? <HomeCareer key={cloud.version} waiting={cloud.waiting} /> : <CareerDoor guess={!mounted} /> : null}
    </section>
  );
}
