"use client";

/** Player Career: training by hand. The games and their frame load the first time he plays one (`drills/`). */

import dynamic from "next/dynamic";

const Wait = () => <div aria-hidden className="aspect-[4/5] max-h-[78svh] min-h-72 w-full rounded-xl bg-[#060a18] sm:aspect-video" />;

export const Drill = dynamic(() => import("./drills/DrillHost").then((m) => m.DrillHost), { ssr: false });
/** The same run inside a card. */
export const DrillInline = dynamic(() => import("./drills/DrillHost").then((m) => m.DrillStage), { ssr: false, loading: Wait });
