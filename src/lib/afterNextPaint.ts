/**
 * Runs `fn` once the next frame is on screen (v2.3.17): a tap whose work is
 * heavy answers first (its button's pressed state paints) and computes after.
 * The timer covers a hidden tab, where no frame ever comes. Returns a cancel.
 */
export function afterNextPaint(fn: () => void): () => void {
  let done = false;
  let inner: ReturnType<typeof setTimeout> | undefined;
  const run = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(frame);
    clearTimeout(fallback);
    fn();
  };
  // The frame callback runs BEFORE the paint; the task it queues runs after it.
  const frame = requestAnimationFrame(() => {
    inner = setTimeout(run, 0);
  });
  const fallback = setTimeout(run, 200);
  return () => {
    done = true;
    cancelAnimationFrame(frame);
    clearTimeout(fallback);
    if (inner !== undefined) clearTimeout(inner);
  };
}
