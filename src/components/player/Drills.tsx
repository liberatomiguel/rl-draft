"use client";

/** Player Career: training by hand. The games and their frame load the first time he plays one (`drills/`). */

import dynamic from "next/dynamic";

export const Drill = dynamic(() => import("./drills/DrillHost").then((m) => m.DrillHost), { ssr: false });
