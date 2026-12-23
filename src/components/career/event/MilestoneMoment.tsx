"use client";
import { TrophyIcon, StarIcon } from "@/components/ui/icons";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";

/** A title won, on the club's field: the trophy and its headline arrive once. Only transform and opacity move. */
export function MilestoneMoment({ title, kind }: { title: string; kind: "major" | "worlds" | "sunday" }) {
  const reduced = useOsReducedMotion();
  const Icon = kind === "sunday" ? StarIcon : TrophyIcon;
  return <div className="moment flex items-center gap-4 sm:gap-6" data-motion={reduced ? "still" : "animate"} data-milestone={kind} role="status">
    <span aria-hidden className="emblem shrink-0"><Icon className="size-14 sm:size-24" /></span>
    <h1 className="headline display text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:text-[4rem]">{title}</h1>
    <style jsx>{`
      [data-motion="animate"] .emblem { animation: trophy-arrive 900ms cubic-bezier(.16,1,.3,1) both; }
      [data-motion="animate"] .headline { animation: title-arrive 800ms 180ms cubic-bezier(.16,1,.3,1) both; }
      @keyframes trophy-arrive { 0% { opacity: 0; transform: translateY(24px) scale(.35) rotate(-15deg); } 60% { opacity: 1; transform: translateY(-5px) scale(1.12) rotate(3deg); } 100% { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); } }
      @keyframes title-arrive { from { opacity: 0; transform: translateY(18px) scale(.94); } to { opacity: 1; transform: translateY(0) scale(1); } }
      @media (prefers-reduced-motion: reduce) { .moment .emblem, .moment .headline { animation: none; } }
      :global(html.reduce-fx) .moment .emblem, :global(html.reduce-fx) .moment .headline { animation: none; }
    `}</style>
  </div>;
}
