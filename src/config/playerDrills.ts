/** Player Career: the numbers of the training games. Lists of five go by the programme's level. Lengths in Rocket League units. Every run lasts 20 to 30 seconds. */

type ByLevel = readonly [number, number, number, number, number];

/** Around a run, in milliseconds: the three beats of the countdown, and the grade before it closes by itself, and how long a press cannot close it. `fonts`: the longest a run waits for the lettering; `load`: for its pictures, before it offers to try again. */
export const DRILL_FLOW = { beat: 620, flash: 1300, hold: 400, fonts: 1500, load: 15000 } as const;

export const DRILLS = {
  /** Aerials: ring to ring on one button, then the ball into the goal. */
  rings: {
    rings: 16,
    radius: [250, 228, 206, 186, 168] as ByLevel,
    /** How far up or down the next ring may be. */
    step: [200, 250, 300, 340, 370] as ByLevel,
    /** How far a ring drifts up and down. */
    drift: [0, 0, 0, 50, 90] as ByLevel,
    gap: 1080,
    fuel: 0.8,
    burn: 0.16,
    refill: 0.17,
    /** What the pads on the floor give him, a second. */
    pads: 0.35,
    /** The speed the air lets him keep, and how fast he gets to it. */
    cruise: 1000,
    /** The share of it he does on the floor. */
    floor: 0.85,
    pull: 700,
    gravity: 1050,
    lift: 2150,
    drag: 0.5,
    /** The nose while he boosts and while he falls, in radians. */
    nose: [0.75, -0.42],
    share: 0.85,
    touched: 0.05,
  },
  /** Shooting: an open goal with a target in it. Where the car meets the ball is where the shot goes. */
  aim: {
    shots: 6,
    /** How fast the ball rolls across. */
    ball: [40, 65, 90, 115, 140] as ByLevel,
    /** Half a side of the target. */
    target: [190, 168, 146, 126, 108] as ByLevel,
    /** The keeper on the line: how fast he goes up and down it (0: nobody), how far, and what he reaches to each side and up. */
    keeper: [0, 0, 1.5, 1.9, 2.3] as ByLevel,
    patrol: 640,
    saves: [225, 330],
    /** How much of the line of the shot he sees; at 1, also where it lands. */
    guide: [1, 1, 0.6, 0.35, 0.15] as ByLevel,
    goal: 893,
    /** How far the car's middle may be from the ball's, and how many times that shows on the goal. */
    reach: 135,
    turn: 5.2,
    /** How he lines up with the arrows: the speed of a tap, the speed of a hold, and how soon one becomes the other. */
    steer: [110, 760, 1500],
    dash: 1700,
    speed: 3700,
    late: 4.1,
    /** Of the target, what counts as its middle. */
    middle: 0.42,
    pts: { best: 1, target: 0.75, goal: 0.25, saved: 0.1 },
  },
  /** Defending: the ball comes from somewhere on the pitch. Read it and dive. */
  reflex: {
    shots: 8,
    flight: [1.55, 1.36, 1.19, 1.04, 0.92] as ByLevel,
    bend: [0, 60, 130, 200, 260] as ByLevel,
    /** Share of the shots that come off the side wall. */
    turned: [0, 0, 0.2, 0.35, 0.45] as ByLevel,
    /** How much of the place where it lands he sees. */
    guide: [0.95, 0.5, 0, 0, 0] as ByLevel,
    hw: 500,
    top: 470,
    speed: 1150,
    size: 175,
    reach: { clean: 100, tip: 185 },
    pts: { clean: 1, tip: 0.8 },
  },
  /** Free play: the ball on the roof, a flick over each board, caught on the other side. The last one is in front of the goal. */
  combo: {
    boards: 7,
    gap: [2550, 2950],
    /** The top of a board: the higher, the shorter the moment that clears it. */
    top: [320, 348, 374, 396, 412] as ByLevel,
    /** How much a board may differ from it, and how far it slides up and down. */
    uneven: [0, 20, 26, 28, 28] as ByLevel,
    slide: [0, 0, 0, 22, 34] as ByLevel,
    /** How far into the board the ball may be and still go over. */
    clip: 52,
    /** How much the ground before a board shows where to flick. */
    guide: [1, 0.7, 0.35, 0, 0] as ByLevel,
    /** How hard the roof throws the ball off, and how much of the car's push it feels. */
    slip: [1.3, 2.3, 3.4, 4.6, 5.8] as ByLevel,
    /** A bump in the pitch, every second or so: how much it moves the ball. */
    bump: [12, 20, 30, 38, 46] as ByLevel,
    feel: [0.3, 0.33, 0.37, 0.42, 0.47] as ByLevel,
    /** How much a flick from the edge of the roof throws the ball away from the car. */
    stray: [0.4, 0.55, 0.7, 0.85, 1] as ByLevel,
    cruise: 980,
    speed: [700, 1260],
    push: 1100,
    pop: 700,
    gravity: 650,
    /** Seconds without a ball after losing it. */
    lost: 0.8,
    pts: { clean: 1, clip: 0.45 },
  },
  /** Mechanics: ramps of different heights, and a wavedash on every landing. */
  dash: {
    jumps: 14,
    /** The lowest jump, and the highest by level. */
    height: [150],
    top: [260, 330, 400, 460, 520] as ByLevel,
    gravity: 900,
    speed: [900, 1900],
    /** What a wavedash adds to his speed, and what a flat landing leaves of it. */
    gain: 190,
    lose: 0.62,
    /** Seconds on the ground between a landing and the next ramp, at full speed. */
    floor: 0.24,
    window: [0.05, 0.105, 0.17],
    pts: [1, 0.7, 0.35],
    guide: [1, 0.8, 0.45, 0, 0] as ByLevel,
  },
  /** Consistency: the wall, on the beat, always at the same height. */
  beat: {
    touches: [15, 16, 18, 20, 22] as ByLevel,
    pace: [1.5, 1.38, 1.27, 1.17, 1.08] as ByLevel,
    /** Each touch comes this much sooner than the last. */
    faster: 0.988,
    window: [0.045, 0.1, 0.17],
    pts: [1, 0.7, 0.35],
    /** The ring that closes on the ball: how much of it shows. */
    guide: [1, 1, 0.6, 0.3, 0] as ByLevel,
  },
  // From here on he has a team: his mates and the other side are on the pitch.

  /** Rotation: first man, second man, third man, and round again. */
  cover: {
    plays: [8, 9, 10, 11, 12] as ByLevel,
    time: [2.9, 2.65, 2.4, 2.2, 2] as ByLevel,
    /** How much the places show. */
    show: [1, 0.8, 0.45, 0, 0] as ByLevel,
    /** Whether he is told which man he is. */
    call: [1, 1, 1, 0, 0] as ByLevel,
    /** Each play comes this much sooner than the last. */
    faster: 0.975,
    speed: 1800,
    /** How fast his mates get to theirs. */
    mates: 2050,
    near: [230, 350, 480],
    pts: [1, 0.75, 0.35],
    /** He has to be there with this much of the time gone for the full mark. */
    early: 0.74,
  },
  /** Team play: the mate who is open, when he is open. */
  pass: {
    plays: 6,
    time: [3.8, 3.6, 3.4, 3.2, 3] as ByLevel,
    /** Seconds an opening lasts. */
    open: [1.7, 1.5, 1.3, 1.15, 1] as ByLevel,
    /** How fast the markers close a lane. */
    press: [0.75, 0.9, 1.05, 1.2, 1.35] as ByLevel,
    lanes: [1, 0.6, 0, 0, 0] as ByLevel,
    ball: 2700,
    cut: 185,
    space: 420,
    pts: { goal: 1, slow: 0.85, kept: 0.5, cut: 0.1 },
  },
  /** Pressure: 0:00, and the ball must not touch the ground. */
  nerve: {
    rounds: 4,
    long: 2900,
    gravity: [880, 960, 1040, 1120, 1200] as ByLevel,
    /** After so many seconds in the air the ball gets heavier, by this much of its weight a second. */
    heavy: { from: 6, rate: 0.35 },
    /** The other car: how fast it comes, and how long it is out of it after it goes up or hits the ball. */
    man: [230, 320, 420, 520, 620] as ByLevel,
    rest: [2, 1.7, 1.4, 1.15, 0.95] as ByLevel,
    /** The highest ball it still goes up for. */
    challenge: 430,
    drive: 1020,
    push: 5200,
    /** How fast he stops with the keys off. */
    brake: 5600,
    /** Of that, what he has in the air. */
    air: 0.3,
    jump: 520,
    /** The flip: what it adds to his speed, how long it lasts, and what it gives the ball. */
    flip: 480,
    spin: 0.5,
    shot: 1050,
    shotUp: 520,
    /** How near the goal the shot is worth it. */
    range: 1250,
    /** What the roof gives the ball from the ground and from a jump, and how much further forward it goes for each unit behind its middle that he hits it. */
    bump: 720,
    lift: 930,
    carry: 6.4,
    fastest: 760,
    /** Share of a goal that carrying it all the way is worth. */
    way: 0.55,
  },
  /** Replays: stop the play and find the mistake, or say where the ball goes. */
  spot: {
    looks: 5,
    run: [1.9, 1.8, 1.7, 1.6, 1.5] as ByLevel,
    think: [3.1, 3, 2.9, 2.7, 2.5] as ByLevel,
    /** The play goes on after the answer, this long. */
    after: 1.1,
    near: [330, 620, 1000],
    pts: [1, 0.75, 0.35],
  },
} as const;

/** The level's figure (a programme he has never run is played at the first). */
export const byLevel = <T>(list: readonly T[], level: number): T => list[Math.min(list.length, Math.max(1, level)) - 1];

/**
 * The variations of each game (PC136): the base one and two more, opened by the programme's levels in `VARIANT_AT`. He
 * runs those he has in turn. A number multiplies the figure (every level of it); a list replaces it.
 */
export const VARIANT_AT = [1, 2, 3] as const;
type Twist = Record<string, number | ByLevel>;
export const VARIANTS: Record<keyof typeof DRILLS, readonly [Twist, Twist, Twist]> = {
  rings: [{}, { step: 0.55, radius: 0.84 }, { step: 1.18, radius: 1.1 }],
  aim: [{}, { ball: 0.4, target: 0.76 }, { ball: 1.6, target: 1.12, keeper: 0.8 }],
  reflex: [{}, { turned: [0.6, 0.6, 0.65, 0.7, 0.75], flight: 1.08 }, { flight: 0.9, bend: 0.25, turned: 0 }],
  combo: [{}, { uneven: [34, 34, 36, 38, 40], top: 0.93 }, { bump: 1.6, slip: 0.85, top: 0.95 }],
  dash: [{}, { top: 1.25 }, { top: 0.72 }],
  beat: [{}, { pace: 1.16, touches: 0.88 }, { pace: 0.88, touches: 1.16 }],
  cover: [{}, { time: 0.88, plays: 1.13 }, { call: 0, show: 0.4, time: 1.1, plays: 0.9 }],
  pass: [{}, { press: 1.2, open: 1.12 }, { open: 0.86, press: 0.85 }],
  nerve: [{}, { gravity: 1.08, man: 0.7 }, { man: 1.2, rest: 0.88, gravity: 0.95 }],
  spot: [{}, { run: 0.86 }, { think: 0.84, run: 1.08 }],
};
const WHOLE = ["touches", "plays"];
/** A game's figures in that variation. */
export function varied<K extends keyof typeof DRILLS>(id: K, v = 0): (typeof DRILLS)[K] {
  const out: Record<string, unknown> = { ...DRILLS[id] };
  for (const [k, x] of Object.entries(VARIANTS[id][v] ?? {})) out[k] = typeof x === "number" ? (out[k] as readonly number[]).map((n) => (WHOLE.includes(k) ? Math.round(n * x) : n * x)) : x;
  return out as (typeof DRILLS)[K];
}
