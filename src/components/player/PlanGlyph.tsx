/** Player Career: what an option of the plan looks like on the field, attacking to the right (PC89). His side is drawn full, the other one in outline. */

import type { PlayId, StanceId } from "@/config/playerCareer";

const W = 72;
const H = 40;

const Car = ({ x, y, theirs }: { x: number; y: number; theirs?: boolean }) => <rect x={x - 4.5} y={y - 2.75} width={9} height={5.5} rx={1.6} fill={theirs ? "none" : "currentColor"} stroke="currentColor" strokeWidth={theirs ? 1.4 : 0} />;
const Ball = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r={2.4} fill="currentColor" />;
const Way = ({ d, dashed }: { d: string; dashed?: boolean }) => <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? "2.5 3" : undefined} />;

/** Where the three are (one, in a 1v1): the first man leads. */
const PLACES: Record<StanceId, readonly (readonly [number, number])[]> = {
  attack: [[60, 13], [54, 27], [44, 20]],
  balanced: [[52, 12], [36, 28], [18, 20]],
  defend: [[28, 12], [22, 28], [11, 20]],
};

export function PlanGlyph({ id, solo }: { id: StanceId | PlayId; solo?: boolean }) {
  const places = id in PLACES ? PLACES[id as StanceId] : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="block h-9 w-auto sm:h-11">
      <g fill="none" stroke="currentColor" strokeWidth={1.2} opacity={0.32}>
        <path d={`M7 1.5h${W - 14}l4 4v${H - 11}l-4 4H7l-4-4V5.5z`} />
        <path d={`M${W / 2} 1.5v${H - 3}`} />
      </g>
      <path d="M69 14v12" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" />
      {places ? (solo ? places.slice(0, 1).map(([x]) => <Car key={x} x={x} y={20} />) : places.map(([x, y]) => <Car key={`${x}:${y}`} x={x} y={y} />)) : null}
      {id === "passing" ? (
        <>
          <Car x={18} y={11} />
          <Car x={42} y={29} />
          <Way d="M24 13L36 25" dashed />
          <Way d="M48 27L58 21" dashed />
          <Ball x={62} y={19} />
        </>
      ) : null}
      {id === "solo" ? (
        <>
          <Car x={13} y={26} />
          <Way d="M20 26C27 26 26 12 33 12S42 27 49 27S54 21 57 20" />
          <Ball x={61} y={20} />
        </>
      ) : null}
      {id === "demos" ? (
        <>
          <Car x={22} y={20} />
          <Way d="M29 20H40" />
          <Car x={56} y={20} theirs />
          <Way d="M46 20h2M47 14l2.5 2.5M47 26l2.5-2.5" />
        </>
      ) : null}
    </svg>
  );
}
