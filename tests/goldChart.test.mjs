import test from "node:test";
import assert from "node:assert/strict";
import {
  chartGeometry,
  nearestChartIndex,
  percentageChange,
} from "../src/utils/goldChart.mjs";
test("geometry preserves unequal time spacing and does not mutate data", () => {
  const points = [
    { timestamp: 0, price: 10 },
    { timestamp: 10, price: 20 },
    { timestamp: 100, price: 15 },
  ];
  const original = JSON.stringify(points),
    g = chartGeometry(points, 600, 390);
  assert.ok(Math.abs((g.x(1) - g.left) / (g.x(2) - g.left) - 0.1) < 1e-10);
  assert.equal(
    nearestChartIndex(
      g.x(1),
      { left: 0, width: 600 },
      600,
      g.left,
      g.right,
      points,
    ),
    1,
  );
  assert.equal(JSON.stringify(points), original);
  assert.equal(percentageChange(15, 10), 50);
  assert.throws(() => chartGeometry([], 600, 390));
});
