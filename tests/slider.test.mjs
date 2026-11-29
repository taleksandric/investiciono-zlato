import { test } from "node:test";
import assert from "node:assert/strict";
import {
  wrapIndex,
  advanceClock,
  swipeDirection,
} from "../src/utils/slider.mjs";
test("navigation wraps in both directions", () => {
  assert.equal(wrapIndex(-1, 4), 3);
  assert.equal(wrapIndex(4, 4), 0);
});
test("pausing preserves elapsed time and resumes from the same position", () => {
  assert.equal(advanceClock(3500, 5000, 11000, true).elapsed, 3500);
  assert.equal(advanceClock(3500, 500, 11000, false).elapsed, 4000);
});
test("interval completes only at duration, with capped progress", () => {
  assert.equal(advanceClock(10900, 50, 11000, false).complete, false);
  assert.deepEqual(advanceClock(10900, 150, 11000, false), {
    elapsed: 11000,
    complete: true,
    progress: 1,
  });
});
test("swipes distinguish horizontal intent from page scrolling and taps", () => {
  assert.equal(swipeDirection({ x: 200, y: 100 }, { x: 120, y: 105 }), 1);
  assert.equal(swipeDirection({ x: 100, y: 100 }, { x: 200, y: 105 }), -1);
  assert.equal(swipeDirection({ x: 100, y: 100 }, { x: 110, y: 105 }), 0);
  assert.equal(swipeDirection({ x: 100, y: 100 }, { x: 160, y: 250 }), 0);
});
