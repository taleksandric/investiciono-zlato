export function percentageChange(current, previous) {
  return previous > 0 ? ((current - previous) / previous) * 100 : 0;
}
export function chartGeometry(points, width, height) {
  if (
    points.length < 2 ||
    points.some(
      (p, i) =>
        !Number.isFinite(p.price) ||
        p.price <= 0 ||
        !Number.isFinite(p.timestamp) ||
        (i > 0 && p.timestamp <= points[i - 1].timestamp),
    )
  )
    throw new Error("Verified ordered observations required");
  const left = width < 500 ? 48 : 64,
    right = 16,
    top = 26,
    bottom = 38;
  const min = Math.min(...points.map((p) => p.price)),
    max = Math.max(...points.map((p) => p.price));
  const padding = Math.max((max - min) * 0.12, 10);
  const low = min - padding,
    high = max + padding;
  const x = (i) =>
    left +
    ((points[i].timestamp - points[0].timestamp) /
      (points.at(-1).timestamp - points[0].timestamp)) *
      (width - left - right);
  const y = (price) =>
    top + ((high - price) / (high - low)) * (height - top - bottom);
  // A stable point count permits lightweight SVG path interpolation between periods.
  const samples = Array.from({ length: 64 }, (_, i) => {
    const pos = (i / 63) * (points.length - 1),
      lo = Math.floor(pos),
      hi = Math.min(lo + 1, points.length - 1);
    return [
      x(lo) + (x(hi) - x(lo)) * (pos - lo),
      y(points[lo].price + (points[hi].price - points[lo].price) * (pos - lo)),
    ];
  });
  const line = samples
    .map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(2)},${b.toFixed(2)}`)
    .join(" ");
  return {
    left,
    right,
    top,
    bottom,
    low,
    high,
    x,
    y,
    line,
    area: `${line} L${width - right},${height - bottom} L${left},${height - bottom} Z`,
  };
}
export function nearestChartIndex(clientX, rect, width, left, right, points) {
  const x = ((clientX - rect.left) / rect.width) * width;
  const t =
    points[0].timestamp +
    ((x - left) / (width - left - right)) *
      (points.at(-1).timestamp - points[0].timestamp);
  return points.reduce(
    (best, point, i) =>
      Math.abs(point.timestamp - t) < Math.abs(points[best].timestamp - t)
        ? i
        : best,
    0,
  );
}
