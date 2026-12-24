"use client";

/** The marks the newsroom draws with: a subject's icon and the outlet's logo (50/50, Rocket Street). */

import { useState } from "react";
import type { NewsItem, NewsType } from "@/engine/career/types";
import { CAREER_NEWS } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { partnerLogoSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import { rocketStreetNews } from "./newsView";

// ---------------------------------------------------------------------------
// Type icons — hand-drawn 24×24 currentColor (house icon style)
// ---------------------------------------------------------------------------

export function NewsTypeIcon({ type, className }: { type: NewsType | "archive"; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (type) {
    case "archive":
      return (
        <svg {...common}>
          <rect x="3.5" y="4.5" width="17" height="4" rx="1" />
          <path d="M5 8.5v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-10M10 12.5h4" />
        </svg>
      );
    case "result":
      return (
        <svg {...common}>
          <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
          <path d="M8 5H5.5a2.5 2.5 0 0 0 2.8 3.3M16 5h2.5a2.5 2.5 0 0 1-2.8 3.3" />
          <path d="M12 12v4M9 19h6" />
        </svg>
      );
    case "transfer":
      return (
        <svg {...common}>
          <path d="M4 9h13l-3-3M20 15H7l3 3" />
        </svg>
      );
    case "beat":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
          <path d="M8.8 15.2a4.6 4.6 0 0 1 0-6.4M15.2 8.8a4.6 4.6 0 0 1 0 6.4" />
          <path d="M6.2 17.8a8.2 8.2 0 0 1 0-11.6M17.8 6.2a8.2 8.2 0 0 1 0 11.6" />
        </svg>
      );
    case "org":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />
        </svg>
      );
    case "training":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "milestone":
      return (
        <svg {...common}>
          <path d="M6 21V4" />
          <path d="M6 5h11l-2.5 3.5L17 12H6" />
        </svg>
      );
    case "window":
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M4 9.5h16M8 3v4M16 3v4" />
        </svg>
      );
    case "rep":
      return (
        <svg {...common}>
          <path d="m12 3 2.5 5.4 5.5.7-4 4 1 5.9-5-2.9-5 2.9 1-5.9-4-4 5.5-.7L12 3Z" />
        </svg>
      );
    case "flavor":
      return (
        <svg {...common}>
          <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z" />
          <path d="M6 11a6 6 0 0 0 12 0M12 17v3.5" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// The desk's brand (the wire, or the 50/50 presentation)
// ---------------------------------------------------------------------------

/** The partner art's id under public/partners/ (assets.partnerLogoSrc). */
const PARTNER_ART: Record<string, string> = { fiftyFifty: "fiftyfifty", duds: "duds", rocketStreet: "rocketstreet" };

export function BrandMark({ brand, name, size = "md" }: { brand: string; name: string; size?: "sm" | "md" | "lg" }) {
  const art = PARTNER_ART[brand];
  const src = art ? partnerLogoSrc(art) : null;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (src && failedSrc !== src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts (WebP in production)
      <img src={src} alt={name} className={cx("w-auto object-contain", size === "sm" ? "h-4 max-w-12" : size === "lg" ? "h-10 max-w-32 sm:h-12" : "h-7 max-w-24")} onError={() => setFailedSrc(src)} />
    );
  }
  // The styled fallback: the game's own broadcast glyph and the desk's name in plain text — never a redrawn logo.
  return (
    <span className="flex items-center gap-1.5">
      <span
        className="flex size-7 items-center justify-center rounded-md bg-white/[0.06] text-sub"
      >
        <NewsTypeIcon type="beat" className="h-4 w-4" />
      </span>
      <span className="text-[13px] font-semibold text-ink">{name}</span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Who signs a story
// ---------------------------------------------------------------------------

export interface Outlet {
  brand: string;
  name: string;
  /** The flat ground its logo reads on: the 50/50's is white, Rocket Street's is green. */
  ground: string;
}

export const NEWS_BLUE = "#1f52e0";
export const STREET_GROUND = "#07150e";

export const streetOutlet = (C: CareerCopy): Outlet => ({ brand: "rocketStreet", name: C.launch.rocketStreet, ground: STREET_GROUND });

export const deskOutlet = (C: CareerCopy): Outlet => ({ brand: CAREER_NEWS.brand, name: (C.news.brand[CAREER_NEWS.brand] ?? C.news.brand.wire).name, ground: NEWS_BLUE });

/** Rocket Street signs its own coverage (engine/career/rocketStreet); the desk's presenter signs the rest. */
export const outletOf = (item: NewsItem, C: CareerCopy): Outlet => (rocketStreetNews(item) ? streetOutlet(C) : deskOutlet(C));

/** The outlet's logo on its own ground, cut at the game's angle: it sits on a picture's corner. */
export function OutletTag({ outlet, large, className }: { outlet: Outlet; large?: boolean; className?: string }) {
  return (
    <span
      className={cx("flex items-center justify-center text-white", large ? "h-11 pl-4 pr-8" : "h-7 pl-2.5 pr-5", className)}
      style={{ background: outlet.ground, clipPath: `polygon(0 0, 100% 0, calc(100% - ${large ? 16 : 10}px) 100%, 0 100%)` }}
    >
      <BrandMark brand={outlet.brand} name={outlet.name} size={large ? "md" : "sm"} />
    </span>
  );
}
