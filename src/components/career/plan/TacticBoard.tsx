"use client";

/**
 * R470: the game plan played out on the field, attacking to the right. The
 * game style is where the three start, the plays are how the attack ends: a
 * defender taken out, the ball moving between them, or one man going alone.
 * The arena, the cars and the ball are the match viewer's own models, rendered
 * once (field/, DESIGN-DECISIONS #432); the canvas over the field draws the
 * rest.
 */

import { useEffect, useRef } from "react";
import type { StylePick } from "@/engine/types";
import { cx } from "@/lib/util";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import ballArt from "./field/ball.webp";
import paintArt from "./field/car-paint.webp";
import trimArt from "./field/car-trim.webp";
import fieldArt from "./field/field.webp";
import { FIELD_H, FIELD_W } from "./tacticPlay";
import { TacticStage } from "./tacticStage";

async function load(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}

export function TacticBoard({
  pick,
  names,
  label,
  duel = false,
  className,
}: {
  pick: StylePick;
  /** The three on the field: first man, second man, last man. */
  names: readonly string[];
  /** What the picture shows, for who cannot see it. */
  label: string;
  /** One against one (fixed for the life of the board). */
  duel?: boolean;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<TacticStage | null>(null);
  const still = useMatchReducedMotion();
  const { game, plays } = pick;
  const who = names.join("\n");
  // What the stage is built with when its pictures arrive.
  const latest = useRef({ game, plays, who, still });
  useEffect(() => {
    latest.current = { game, plays, who, still };
  });

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let gone = false;
    const size = new ResizeObserver(([e]) => stage.current?.resize(e.contentRect.width));
    const view = new IntersectionObserver(([e]) => stage.current?.setSeen(e.isIntersecting));
    // Without the pictures (offline) the field stays, and the plan is in words beside it.
    Promise.all([load(paintArt.src), load(trimArt.src), load(ballArt.src)])
      .then(([paint, trim, ball]) => {
        if (gone) return;
        const l = latest.current;
        const s = new TacticStage(el, { paint, trim, ball }, { game: l.game, plays: l.plays }, duel);
        stage.current = s;
        s.setNames(l.who.split("\n"));
        s.setStill(l.still);
        size.observe(el);
        view.observe(el);
      })
      .catch(() => undefined);
    return () => {
      gone = true;
      size.disconnect();
      view.disconnect();
      stage.current?.destroy();
      stage.current = null;
    };
  }, [duel]);

  useEffect(() => stage.current?.setPlay({ game, plays }), [game, plays]);
  useEffect(() => stage.current?.setNames(who.split("\n")), [who]);
  useEffect(() => stage.current?.setStill(still), [still]);

  return (
    <div className={cx("relative w-full", className)} style={{ aspectRatio: `${FIELD_W} / ${FIELD_H}` }} role="img" aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element -- bundled art, hashed by the build */}
      <img src={fieldArt.src} alt="" aria-hidden width={FIELD_W} height={FIELD_H} className="absolute inset-0 size-full" />
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
    </div>
  );
}
