/** The shared frame of the Home's two leads: words and actions on the left, its picture on the right, on the same colour. */

import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { cx } from "@/lib/util";

const CTA = "w-full whitespace-nowrap !px-3 max-[359px]:!px-1 max-[359px]:!text-sm lg:max-xl:!text-sm";
/** The lead's action, and the quieter one under it, on any ground (`ink` is the ground's text colour). */
export const leadAction = (className?: string) => cx(buttonClass("primary", "lg"), CTA, className);
export const leadSecond = (className?: string) => cx(buttonClass("secondary", "lg"), CTA, className);

export function LeadFrame({ title, line, facts, art, actions, wideArt, tall }: { /** A phone's card at the height its placeholder kept (18rem), whatever the name's length. */ tall?: boolean; /** The picture takes the larger side. */ wideArt?: boolean; title: ReactNode; line?: ReactNode; /** Figures under the line. */ facts?: ReactNode; art: ReactNode; actions: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className={cx("grid flex-1 sm:min-h-[19rem]", wideArt ? "grid-cols-[minmax(0,1fr)_45%] sm:grid-cols-[minmax(0,1fr)_53%]" : "grid-cols-[minmax(0,1fr)_44%] sm:grid-cols-[minmax(0,1fr)_50%]")}>
        <div className={cx("flex min-w-0 flex-col p-4 pr-2 max-sm:justify-center max-sm:py-3 sm:p-6 sm:pr-5", tall ? "max-sm:min-h-[10.25rem]" : "max-sm:min-h-[8.25rem]")}>
          <h2 className="display text-[clamp(1.6rem,8.4vw,2rem)] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[2.75rem] lg:text-[2rem] xl:text-[2.6rem]">{title}</h2>
          {line ? <div className="mt-2.5 text-sm max-sm:mt-1.5 font-medium leading-snug sm:text-[15px]">{line}</div> : null}
          {facts ? <div className="mt-4 max-sm:mt-2">{facts}</div> : null}
          <div className="mt-auto space-y-2 pt-5 max-sm:hidden">{actions}</div>
        </div>
        <div className="relative min-h-0">{art}</div>
      </div>
      <div className="grid auto-cols-fr grid-flow-col gap-2 p-3 pt-2 sm:hidden">{actions}</div>
    </div>
  );
}
