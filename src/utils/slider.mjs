// Framework-independent primitives; directly portable to Alpine/vanilla JavaScript.
export const wrapIndex = (index, count) => ((index % count) + count) % count;
export function advanceClock(elapsed, delta, duration, paused) {
  const next = paused ? elapsed : elapsed + Math.max(0, delta);
  return {
    elapsed: Math.min(next, duration),
    complete: next >= duration,
    progress: Math.min(next / duration, 1),
  };
}
export function swipeDirection(start, end) {
  const dx = end.x - start.x,
    dy = end.y - start.y;
  return Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5
    ? dx < 0
      ? 1
      : -1
    : 0;
}
