/**
 * v2.3 friends league (Miguel, 17/12): a series game as a broadcast. "The game must happen at the same time for
 * both players": every screen on a series shows the same moment. Where the game stands is a function of the
 * room's clock, the game's start, the series' speed, highlights and replay switches (events at room times) and
 * the game's own track (its length, its highlight clips, its goal replays), which every screen gets from the same
 * simulation. The whole game by default (Miguel, 18/12); highlights is a vote, on and off, like the replays.
 * A screen that drifts, or was put aside (a hidden tab stops drawing), jumps back to it.
 *
 * The track mirrors the match viewer's playback (public/match-viewer 0.9.0, `advance`): outside a goal replay
 * the game runs at the speed; a replay window [start, end) lasts `wall × min(1, wallAt / speed)` seconds; in
 * highlights the play jumps from clip to clip; a skipped replay jumps to its end. Pure, no viewer import.
 */

/** A game's playback, read from the viewer once its simulation is complete. */
export interface PlayTrack {
  /** Seconds of game recorded. */
  duration: number;
  /** The highlight clips, in order (null: the viewer has none, the whole game only). */
  clips: readonly { from: number; to: number }[] | null;
  /** The goal replays as the viewer keeps them: `REPLAY_STRIDE` numbers each, [start, end, ..., wall s at 5]. */
  replays: ArrayLike<number>;
}

/**
 * Something a series' friends did, at a room time: a speed, highlights on or off, one replay skipped, every
 * replay skipped from then (`v` false: replays back on; an event without `v` is off, as before 18/12).
 */
export type PlayEvent =
  | { at: number; k: "speed"; v: number }
  | { at: number; k: "hl"; v: boolean }
  | { at: number; k: "skip"; g: number; rep: number }
  | { at: number; k: "all"; v?: boolean };

export const REPLAY_STRIDE = 8;
/** The viewer's replay pace: a replay keeps its wall length up to this speed and shortens past it. */
const REPLAY_WALL_AT = 1.5;
/** The integration step (ms of room time): the viewer's own frame. */
const STEP_MS = 1000 / 60;
/** No game plays longer than this (room ms): a guard against a track that never ends. */
const MAX_PLAY_MS = 30 * 60_000;

/** The replay (its ordinal) that `t` is in, or -1. */
export function replayAt(track: PlayTrack, t: number): number {
  const r = track.replays;
  for (let n = 0; n + 1 < r.length; n += REPLAY_STRIDE) if (t >= r[n] && t < r[n + 1]) return n / REPLAY_STRIDE;
  return -1;
}

function rateAt(track: PlayTrack, t: number, speed: number): number {
  const i = replayAt(track, t);
  if (i < 0) return speed;
  const r = track.replays;
  const n = i * REPLAY_STRIDE;
  const wall = (r[n + 5] ?? 0) * Math.min(1, REPLAY_WALL_AT / speed);
  return wall > 0 ? (r[n + 1] - r[n]) / wall : Number.POSITIVE_INFINITY;
}

function pastReplay(track: PlayTrack, t: number): number {
  const i = replayAt(track, t);
  return i < 0 ? t : track.replays[i * REPLAY_STRIDE + 1];
}

export interface LiveSettings {
  speed: number;
  skipAll: boolean;
  /** Highlights (else the whole game). */
  hl: boolean;
}

/** The speed, the replays switch and highlights in force at room time `at`. */
export function liveSettings(events: readonly PlayEvent[], at: number, defaultSpeed: number, defaultHl = false): LiveSettings {
  let speed = defaultSpeed;
  let skipAll = false;
  let hl = defaultHl;
  for (const e of [...events].sort((x, y) => x.at - y.at)) {
    if (e.at > at) continue;
    if (e.k === "speed") speed = e.v;
    else if (e.k === "all") skipAll = e.v !== false;
    else if (e.k === "hl") hl = e.v;
  }
  return { speed, skipAll, hl };
}

export interface Playhead {
  /** Seconds of game on screen. */
  t: number;
  /** The game's play is over (its final score on screen). */
  done: boolean;
  /** The goal replay on screen (its ordinal), or -1. */
  replay: number;
  speed: number;
  skipAll: boolean;
  hl: boolean;
  /** Room time the play ended (when `done`), else null. */
  endedAt: number | null;
}

/**
 * Where game `game` of a series stands at room time `until` (Infinity: run it to its end), when it started at
 * `startAt`. `events` are the series' own (any game), in any order.
 */
export function playheadAt(
  track: PlayTrack,
  events: readonly PlayEvent[],
  game: number,
  startAt: number,
  until: number,
  defaultSpeed: number,
  defaultHl = false,
): Playhead {
  const start = liveSettings(events, startAt, defaultSpeed, defaultHl);
  let speed = start.speed;
  let skipAll = start.skipAll;
  let hl = start.hl;
  const all = track.clips && track.clips.length ? track.clips : null;
  // The clips in play: highlights on and the viewer has some.
  let clips = hl ? all : null;
  let clip = 0;
  let t = clips ? clips[0].from : 0;
  let done = !clips && track.duration <= 0;
  let endedAt: number | null = done ? startAt : null;
  const later = events.filter((e) => e.at > startAt && (e.k !== "skip" || e.g === game)).sort((x, y) => x.at - y.at);
  let next = 0;
  let now = startAt;
  const end = Math.min(until, startAt + MAX_PLAY_MS);

  const clamp = (x: number): number => (clips ? Math.min(x, clips[clip]?.to ?? x) : Math.min(x, track.duration));
  const settle = () => {
    if (clips) {
      const a = clips[clip];
      if (!a) {
        done = true;
        return;
      }
      if (t >= a.to - 1e-6) {
        const b = clips[clip + 1];
        if (b) {
          clip += 1;
          t = b.from;
        } else {
          t = a.to;
          done = true;
        }
      }
    } else if (t >= track.duration - 1e-6) {
      t = track.duration;
      done = true;
    }
  };
  // Highlights switched on mid-game: the clip the play is in, or the next one (none left: the game is over).
  const toClips = () => {
    if (!all) return;
    const i = all.findIndex((c) => t < c.to);
    clips = all;
    if (i < 0) {
      clip = all.length - 1;
      t = all[clip].to;
      done = true;
      return;
    }
    clip = i;
    if (t < all[i].from) t = all[i].from;
  };

  while (!done && now < end) {
    const to = Math.min(end, now + STEP_MS);
    while (next < later.length && later[next].at <= to) {
      const e = later[next++];
      if (e.k === "speed") speed = e.v;
      else if (e.k === "hl") {
        if (e.v === hl) continue;
        hl = e.v;
        if (hl) toClips();
        else clips = null;
      } else if (e.k === "all") {
        skipAll = e.v !== false;
        if (skipAll) t = clamp(pastReplay(track, t));
      } else if (replayAt(track, t) === e.rep) t = clamp(pastReplay(track, t));
    }
    if (done) {
      endedAt = to;
      break;
    }
    settle();
    if (done) {
      endedAt = to;
      break;
    }
    if (clips && t < clips[clip].from) t = clips[clip].from;
    const dt = (to - now) / 1000;
    t = clamp(t + dt * rateAt(track, t, speed));
    if (skipAll) t = clamp(pastReplay(track, t));
    settle();
    now = to;
    if (done) endedAt = to;
  }
  return { t, done, replay: done ? -1 : replayAt(track, t), speed, skipAll, hl, endedAt };
}

/** When game `game`'s play ends (room ms), the events known so far applying. */
export function playEndsAt(track: PlayTrack, events: readonly PlayEvent[], game: number, startAt: number, defaultSpeed: number, defaultHl = false): number {
  const p = playheadAt(track, events, game, startAt, Number.POSITIVE_INFINITY, defaultSpeed, defaultHl);
  return p.endedAt ?? startAt + MAX_PLAY_MS;
}
