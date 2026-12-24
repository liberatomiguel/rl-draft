"use client";

/**
 * Player Career: his room, drawn flat. It is the setup itself: every upgrade
 * changes something in it, and the view from the window is the house he lives in.
 */

import type { PlayerCopy } from "@/content/playerCopy";
import { gearLevel, setupTier } from "@/engine/player/life";
import type { PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { colorOf } from "./shared";

const WALL = ["#18223f", "#1b2950", "#1d2f5c", "#203465", "#243b72", "#28437f"];
const FLOOR = ["#0f1730", "#121c3a", "#152245", "#18274e", "#1b2c58", "#1f3263"];
const METAL = "#8d97b3";
const PALE = "#e8ebf5";
const DARK = "#0a1024";

/** What he sees outside: a wall, roofs, a street, a skyline, a garden, the sea. Drawn in a window of 120 by 66. */
function Outside({ home }: { home: number }) {
  if (home === 5)
    return (
      <>
        <rect width="120" height="66" fill="#4a78d8" />
        <rect y="38" width="120" height="28" fill="#1f479f" />
        <circle cx="88" cy="22" r="8" fill="#f3efe4" />
        <path d="M10 46h28M52 52h38M22 58h20M72 44h30" stroke="#7fa4f2" strokeWidth="1.6" />
        <path d="M44 38l9-15v15z" fill="#f3efe4" />
      </>
    );
  if (home === 4)
    return (
      <>
        <rect width="120" height="66" fill="#33579f" />
        <circle cx="24" cy="42" r="19" fill="#1f7a55" />
        <circle cx="58" cy="48" r="16" fill="#196648" />
        <circle cx="96" cy="40" r="21" fill="#1f7a55" />
        <rect y="54" width="120" height="12" fill="#134d37" />
      </>
    );
  const towers = home === 3 ? [[2, 14, 20], [25, 28, 14], [42, 8, 18], [63, 22, 16], [82, 12, 14], [99, 30, 18]] : home === 2 ? [[0, 34, 26], [29, 40, 20], [52, 30, 24], [79, 42, 16], [98, 36, 22]] : [];
  return (
    <>
      <rect width="120" height="66" fill={home === 0 ? "#22305c" : "#2a4488"} />
      {home === 0 ? <path d="M0 20h120M0 36h120M0 52h120M26 20v16M66 20v16M106 20v16M12 36v16M46 36v16M86 36v16M26 52v14M66 52v14M106 52v14" stroke="#17213f" strokeWidth="2" /> : null}
      {home === 1 ? <path d="M0 66V46l24-17 24 17v20zM52 66V50l26-18 26 18v16z" fill="#17244a" /> : null}
      {home === 1 ? <path d="M18 50h10v9H18zM74 52h10v8H74z" fill="#f3c969" /> : null}
      {towers.map(([x, y, w], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={66 - y} fill={i % 2 ? "#17244c" : "#121c3e"} />
          {[0, 1, 2, 3].flatMap((r) => [0, 1].map((c) => (y + 5 + r * 9 < 60 ? <rect key={`${r}${c}`} x={x + 4 + c * 7} y={y + 5 + r * 9} width="3" height="4" fill="#f3c969" opacity={(r + c + i) % 3 ? 0.9 : 0.25} /> : null)))}
        </g>
      ))}
    </>
  );
}

function Trophies({ n, shelves }: { n: number; shelves: readonly number[] }) {
  return shelves.map((y, row) => (
    <g key={y}>
      <rect x="470" y={y} width="104" height="4" fill={PALE} />
      {Array.from({ length: Math.min(6, Math.max(0, n - row * 6)) }, (_, i) => (
        <g key={i} transform={`translate(${476 + i * 16.4} ${y - 18})`} fill="#f0b63f">
          <path d="M0 0h11l-2 9H2z" />
          <path d="M4.5 9h2v5h-2zM2 14h7v4H2z" />
        </g>
      ))}
    </g>
  ));
}

export function Room({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const lv = (id: Parameters<typeof gearLevel>[1]) => gearLevel(s, id);
  const [home, mon, pc, chair, two, studio] = [s.gear.home, lv("monitor"), lv("pc"), lv("chair"), lv("screen2"), lv("studio")];
  const has = (id: PlayerSave["lux"][number]) => s.lux.includes(id);
  const own = colorOf(s).field;
  const [wall, floor] = [WALL[home], FLOOR[home]];
  // The screen gets wider with every step; the first one is the family's television.
  const mw = mon ? 58 + mon * 9 : 50;
  const mh = mon ? 32 + mon * 2.4 : 34;
  const mx = 330 - mw / 2;
  const my = 92 - mh;
  const label = `${C.LIFE.tier(C.SETUP_TIER[setupTier(s)])}, ${C.GEAR.home.steps[home]}`;
  return (
    <svg viewBox="0 0 640 184" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={cx("block aspect-[640/184] min-h-36 w-full", className)}>
      <rect width="640" height="184" fill={wall} />
      <rect y="142" width="640" height="42" fill={floor} />
      <rect y="140" width="640" height="3" fill="#0b1020" opacity=".5" />
      {has("lights") ? <path d="M0 8h640" stroke={own} strokeWidth="4" /> : null}
      <ellipse cx="330" cy="164" rx="112" ry="10" fill={own} opacity=".28" />

      {/* the window */}
      <svg x="52" y="24" width="120" height="66">
        <Outside home={home} />
      </svg>
      <path d="M52 24h120v66H52zM112 24v66" fill="none" stroke={PALE} strokeWidth="4" />
      <rect x="46" y="90" width="132" height="5" fill={PALE} />

      {/* the bed of the first rooms, a sofa in the next ones */}
      {has("sofa") || home >= 2 ? (
        <g>
          <rect x="42" y="102" width="146" height="34" rx="9" fill="#3a57a6" />
          <rect x="42" y="120" width="146" height="28" rx="6" fill="#30498f" />
          <path d="M115 104v32" stroke="#30498f" strokeWidth="3" />
          <rect x="32" y="114" width="18" height="36" rx="7" fill="#2a417f" />
          <rect x="180" y="114" width="18" height="36" rx="7" fill="#2a417f" />
          <rect x="60" y="108" width="22" height="18" rx="4" fill={own} />
        </g>
      ) : (
        <g>
          <rect x="28" y="98" width="7" height="52" fill="#6d5338" />
          <rect x="196" y="116" width="7" height="34" fill="#6d5338" />
          <rect x="33" y="126" width="165" height="16" fill="#6d5338" />
          <rect x="35" y="114" width="161" height="15" rx="4" fill={PALE} />
          <rect x="76" y="112" width="120" height="19" rx="4" fill="#30498f" />
          <rect x="40" y="105" width="34" height="13" rx="5" fill="#c9cfdf" />
        </g>
      )}

      {has("poster") ? (
        <g>
          <rect x="198" y="28" width="38" height="52" fill={own} />
          <path d="M206 68l11-26 11 26z" fill="#f3f5fb" />
          <rect x="242" y="38" width="26" height="36" fill={PALE} />
          <circle cx="255" cy="56" r="8" fill={DARK} />
        </g>
      ) : null}

      {/* the desk */}
      <rect x="252" y="100" width={chair >= 3 ? 176 : 156} height="7" rx="1.5" fill={PALE} />
      <path d={`M264 107v43M${chair >= 3 ? 416 : 396} 107v43`} stroke={METAL} strokeWidth="6" />
      {mon ? null : <path d={`M${mx + 14} ${my}l-9-13M${mx + mw - 14} ${my}l9-13`} stroke={METAL} strokeWidth="2" />}
      <path d="M330 90v8" stroke={METAL} strokeWidth="5" />
      <path d="M314 99h32" stroke={METAL} strokeWidth="4" />
      <rect x={mx} y={my} width={mw} height={mh} rx={mon ? 2.5 : 5} fill={DARK} stroke={METAL} strokeWidth="2" />
      {/* a pitch on the screen */}
      <rect x={mx + 4} y={my + 4} width={mw - 8} height={mh - 8} fill={own} />
      <path d={`M${mx + 4} ${my + mh * 0.62}h${mw - 8}`} stroke={DARK} strokeWidth="1.5" opacity=".5" />
      <circle cx={mx + mw * 0.62} cy={my + mh * 0.42} r="4.5" fill="#f3f5fb" />
      <rect x={mx + mw * 0.28} y={my + mh * 0.55} width="9" height="5" rx="1.5" fill={DARK} />
      {two > 0 ? (
        <g>
          <rect x={mx - 42} y="58" width="38" height="30" rx="2.5" fill={DARK} stroke={METAL} strokeWidth="2" />
          <path d={`M${mx - 36} 66h20M${mx - 36} 72h26M${mx - 36} 78h14`} stroke="#7fa4f2" strokeWidth="2.4" />
          <path d={`M${mx - 23} 88v12`} stroke={METAL} strokeWidth="4" />
        </g>
      ) : null}
      {/* the PC: a grey box under the desk, then a tower on it with a fan for every step */}
      {pc >= 2 ? (
        <g>
          <rect x="383" y={60 - pc * 2} width="24" height={40 + pc * 2} rx="2.5" fill={DARK} stroke={METAL} strokeWidth="2" />
          {Array.from({ length: Math.min(3, pc - 1) }, (_, i) => (
            <circle key={i} cx="395" cy={71 - pc * 2 + i * 13} r="4.8" fill="none" stroke={own} strokeWidth="2.6" />
          ))}
        </g>
      ) : (
        <g>
          <rect x="366" y="114" width="24" height="36" fill="#a9b1c6" />
          <path d="M371 120h14M371 125h14" stroke="#5f6a87" strokeWidth="2" />
          <circle cx="378" cy="140" r="2.2" fill={pc ? own : "#5f6a87"} />
        </g>
      )}
      {/* the chair, from behind */}
      {chair ? (
        <g>
          <rect x="311" y="94" width="38" height="42" rx="8" fill={chair >= 2 ? own : "#4a5c92"} />
          {chair >= 2 ? <rect x="321" y="98" width="18" height="6" rx="3" fill={DARK} opacity=".55" /> : null}
          <rect x="306" y="132" width="48" height="9" rx="4" fill={DARK} />
          <path d="M330 141v12M312 160l18-7 18 7" stroke={DARK} strokeWidth="5" fill="none" />
        </g>
      ) : (
        <g>
          <path d="M313 98h34v30h-34z" fill="none" stroke="#8a6a48" strokeWidth="6" />
          <path d="M313 112h34" stroke="#8a6a48" strokeWidth="5" />
          <rect x="307" y="126" width="46" height="8" fill="#a07b52" />
          <path d="M312 134v26M348 134v26" stroke="#8a6a48" strokeWidth="6" />
        </g>
      )}

      {studio > 0 ? (
        <g>
          <path d="M446 152l12-56M470 152l-12-56M458 96V62" stroke={METAL} strokeWidth="3.4" fill="none" />
          <circle cx="458" cy="52" r={10 + studio * 2} fill="#f3efe4" />
          <circle cx="458" cy="52" r={4 + studio} fill={wall} />
        </g>
      ) : null}
      {s.titles.length || has("trophies") ? <Trophies n={s.titles.length} shelves={has("trophies") ? [46, 78] : [62]} /> : null}
      {has("arcade") ? (
        <g>
          <path d="M486 150V96l10-10h26v64z" fill={own} />
          <rect x="491" y="98" width="26" height="20" fill={DARK} />
          <circle cx="504" cy="108" r="4" fill="#f3f5fb" />
          <path d="M488 126h34" stroke="#f3f5fb" strokeWidth="4" />
        </g>
      ) : null}
      {has("gym") ? (
        <g stroke={PALE}>
          <path d="M538 146h52" strokeWidth="4" />
          <path d="M545 134v24M552 138v16M576 138v16M583 134v24" strokeWidth="7" />
        </g>
      ) : null}
      {has("dog") ? (
        <g fill="#c78a52">
          <rect x="214" y="142" width="32" height="13" rx="6" />
          <circle cx="250" cy="138" r="8" />
          <path d="M244 133l2-9 6 6zM216 145l-9-9" stroke="#c78a52" strokeWidth="3.4" />
          <path d="M219 152v9M241 152v9" stroke="#c78a52" strokeWidth="4.4" />
          <circle cx="253" cy="137" r="1.4" fill={DARK} />
        </g>
      ) : null}
      {has("car") || has("sports") ? (
        <g>
          <path d={has("sports") ? "M528 172l20-11h36l22 11 14 4v7H520v-7z" : "M530 168l14-14h42l16 14 16 4v11H520v-11z"} fill={has("sports") ? own : "#c9cfdf"} />
          <path d={has("sports") ? "M552 164h28l12 7h-52z" : "M549 158h34l10 10h-54z"} fill={DARK} opacity=".6" />
          <circle cx="541" cy="181" r="8" fill={DARK} />
          <circle cx="599" cy="181" r="8" fill={DARK} />
        </g>
      ) : null}
    </svg>
  );
}
