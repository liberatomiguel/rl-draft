/**
 * The number an eased count-up shows `elapsed` ms into a `duration` ms run:
 * 0 → value, ease-out cubic, never outside [0, value].
 *
 * v2.2.15 root cause: the old loop took its start from `performance.now()`
 * and its frames from requestAnimationFrame's timestamp, which is the START
 * of the frame and can be ~16 ms earlier. The first frame then had a
 * negative elapsed time, the cubic eased to a negative fraction and the
 * event digest showed "-$639" / "+ -14" for a 3rd place worth $12k / 260
 * points (frozen there when the browser painted no further frames).
 */
export function countUpAt(value: number, elapsed: number, duration: number): number {
  const p = duration > 0 ? Math.min(1, Math.max(0, elapsed / duration)) : 1;
  const eased = 1 - Math.pow(1 - p, 3);
  return Math.round(value * eased);
}
