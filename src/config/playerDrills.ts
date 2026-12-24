/** Player Career: the numbers of the training games. Lists of five go by the programme's level. Lengths in Rocket League units. */

type ByLevel = readonly [number, number, number, number, number];

export const DRILL_TRIES = 3;

export const DRILLS = {
  /** Aerials: ring to ring, then the ball into the goal. */
  rings: {
    rings: 12,
    radius: [240, 220, 200, 182, 166] as ByLevel,
    /** How far up or down the next ring may be. */
    step: [220, 260, 300, 340, 380] as ByLevel,
    /** How far a ring drifts up and down. */
    drift: [0, 0, 0, 60, 110] as ByLevel,
    gap: 1020,
    fuel: 0.7,
    burn: 0.17,
    refill: 0.16,
    /** What the pads on the floor give him, a second. */
    pads: 0.3,
    /** The air that holds the car: about 950 at a steady boost. */
    drag: 0.86,
    gravity: 520,
    boost: 1250,
    /** The nose he holds without steering, in radians: the boost carries the car up and forward. */
    trim: 0.8,
    turn: 4.6,
    share: 0.8,
    touched: 0.06,
  },
  /** Shooting: line up, go, and flip into the ball. */
  aim: {
    shots: 6,
    ball: [170, 210, 250, 290, 330] as ByLevel,
    keeper: [330, 430, 520, 620, 720] as ByLevel,
    /** How much of the line of the shot he sees. */
    guide: [1, 0.75, 0.5, 0.25, 0.12] as ByLevel,
    goal: 893,
    reach: 215,
    dash: 1700,
    speed: 2700,
    power: 4100,
    /** Seconds around the touch that make it a power shot. */
    flip: 0.085,
    late: 6,
    pts: { best: 1, goal: 0.8, saved: 0.35, wide: 0.12 },
  },
  /** Defending: read the shot and dive. */
  reflex: {
    shots: 8,
    flight: [1.5, 1.32, 1.16, 1.02, 0.9] as ByLevel,
    bend: [0, 60, 130, 200, 260] as ByLevel,
    /** Share of the shots that a second man turns on the way. */
    turned: [0, 0, 0.15, 0.3, 0.4] as ByLevel,
    hw: 500,
    top: 470,
    speed: 1150,
    size: 175,
    reach: { clean: 100, tip: 190 },
    pts: { clean: 1, tip: 0.8 },
  },
  /** Free play: the ball on the roof, a flick over whoever comes. */
  combo: {
    men: 5,
    /** How hard the roof throws the ball off, and how much of the car's push it feels. */
    slip: [3.4, 4.6, 5.8, 7, 8.2] as ByLevel,
    /** A bump in the pitch, every second or so: how much it moves the ball. */
    bump: [22, 32, 42, 50, 58] as ByLevel,
    feel: [0.3, 0.36, 0.42, 0.48, 0.54] as ByLevel,
    /** How near he has to come before the flick beats him, and how near is too near. */
    window: [
      [230, 1150],
      [235, 980],
      [240, 850],
      [250, 740],
      [260, 650],
    ] as readonly (readonly [number, number])[],
    man: [380, 520, 660, 800, 940] as ByLevel,
    cruise: 950,
    speed: [420, 1500],
    push: 1250,
    pop: 640,
    gravity: 650,
    tries: [1, 0.55, 0.25],
  },
  /** Consistency: the wall, on the beat, always at the same height. */
  beat: {
    touches: 15,
    pace: [1.5, 1.36, 1.24, 1.12, 1.02] as ByLevel,
    /** Each touch comes this much sooner than the last. */
    faster: 0.985,
    window: [0.042, 0.095, 0.165],
    pts: [1, 0.7, 0.35],
    /** The ring that closes on the ball: how much of it shows. */
    guide: [1, 1, 0.6, 0.3, 0] as ByLevel,
  },
  /** Rotation: two mates take two places, the third is his. */
  cover: {
    plays: 8,
    time: [3.7, 3.3, 2.9, 2.6, 2.3] as ByLevel,
    /** How much the places show. */
    show: [1, 0.8, 0.45, 0, 0] as ByLevel,
    /** Whether a place shows that a mate is on his way to it. */
    claims: [1, 1, 0, 0, 0] as ByLevel,
    /** Each play comes this much sooner than the last. */
    faster: 0.975,
    speed: 1500,
    near: [230, 350, 480],
    pts: [1, 0.75, 0.35],
    /** He has to be there with this much of the time gone for the full mark. */
    early: 0.74,
  },
  /** Team play: the mate who is open, when he is open. */
  pass: {
    plays: 8,
    time: [5.2, 4.8, 4.4, 4, 3.6] as ByLevel,
    /** How fast the markers close a lane. */
    press: [0.75, 0.9, 1.05, 1.2, 1.35] as ByLevel,
    lanes: [1, 0.6, 0, 0, 0] as ByLevel,
    ball: 2500,
    cut: 185,
    space: 420,
    pts: { goal: 1, kept: 0.6, cut: 0.15 },
  },
  /** Pressure: 0:00, and the ball must not touch the ground. */
  nerve: {
    rounds: 3,
    long: 3900,
    gravity: [350, 390, 430, 480, 530] as ByLevel,
    /** After so many seconds in the air the ball gets heavier, by this much of its weight a second. */
    heavy: { from: 7, rate: 0.3 },
    man: [380, 480, 590, 700, 820] as ByLevel,
    drive: 1150,
    push: 6800,
    /** How fast he stops with the keys off. */
    brake: 6000,
    /** Seconds the man is out of it after he goes up or hits it. */
    rest: [2, 1.8, 1.6, 1.4, 1.2] as ByLevel,
    jump: 560,
    flip: 620,
    lift: 620,
    /** Each touch lifts it a little less than the last. */
    tire: 0.955,
    /** Share of a goal that carrying it all the way is worth. */
    way: 0.55,
  },
  /** Replays: stop the play and find the mistake, or say where the ball goes. */
  spot: {
    looks: 6,
    run: [2.6, 2.4, 2.2, 2, 1.8] as ByLevel,
    think: [6, 5.4, 4.8, 4.2, 3.6] as ByLevel,
    near: [330, 620, 1000],
    pts: [1, 0.75, 0.35],
  },
} as const;

/** The level's figure (a programme he has never run is played at the first). */
export const byLevel = <T>(list: readonly T[], level: number): T => list[Math.min(list.length, Math.max(1, level)) - 1];
