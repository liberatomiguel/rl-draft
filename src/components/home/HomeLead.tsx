/** The shared frame of the Home's two leads: words and actions on the left, its picture on the right, on the same colour. */

import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { cx } from "@/lib/util";

const CTA = "w-full whitespace-nowrap !px-3 max-[359px]:!px-1 max-[359px]:!text-sm lg:max-xl:!text-sm";
/** The lead's action, and the quieter one under it, on any ground (`ink` is the ground's text colour). */
export const leadAction = (className?: string) => cx(buttonClass("primary", "lg"), CTA, className);
export const leadSecond = (className?: string) => cx(buttonClass("secondary", "lg"), CTA, className);

export function LeadFrame({ title, line, facts, art, actions, foot, wideArt }: { /** The picture takes the larger side. */ wideArt?: boolean; title: ReactNode; line?: ReactNode; /** Figures under the line. */ facts?: ReactNode; art: ReactNode; actions: ReactNode; /** A row across the bottom. */ foot?: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className={cx("grid flex-1 grid-cols-[minmax(0,1fr)_44%] sm:min-h-[19rem]", wideArt ? "sm:grid-cols-[minmax(0,1fr)_53%]" : "sm:grid-cols-[minmax(0,1fr)_50%]")}>
        <div className="flex min-w-0 flex-col p-4 pr-2 max-sm:min-h-[10.5rem] max-sm:justify-center sm:p-6 sm:pr-5">
          <h2 className="display text-[clamp(1.6rem,8.4vw,2rem)] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[2.75rem] lg:text-[2rem] xl:text-[2.6rem]">{title}</h2>
          {line ? <div className="mt-2.5 text-sm font-medium leading-snug sm:text-[15px]">{line}</div> : null}
          {facts ? <div className="mt-4">{facts}</div> : null}
          <div className="mt-auto space-y-2 pt-5 max-sm:hidden">{actions}</div>
        </div>
        <div className="relative min-h-0">{art}</div>
      </div>
      <div className="grid auto-cols-fr grid-flow-col gap-2 p-4 sm:hidden">{actions}</div>
      {foot}
    </div>
  );
}
