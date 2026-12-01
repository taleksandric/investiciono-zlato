import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { buildSync } from "esbuild";
function bundle(file) {
  const result = buildSync({
    entryPoints: [file],
    bundle: true,
    platform: "node",
    format: "cjs",
    write: false,
  });
  const module = { exports: {} };
  vm.runInNewContext(result.outputFiles[0].text, {
    module,
    exports: module.exports,
    Intl,
    Date,
  });
  return module.exports;
}
const { openingStatus } = bundle("src/utils/openingHours.ts");
const { storeLocations, directionsHref } = bundle("src/data/storeLocations.ts");
const { travelToLocation } = bundle("src/utils/mapCamera.ts");
test("Belgrade business hours use local timezone and honest weekend states", () => {
  const hours = storeLocations[0].hours;
  assert.equal(openingStatus(hours, new Date("2026-12-01T08:00:00Z")), "open");
  assert.equal(
    openingStatus(hours, new Date("2026-12-01T16:00:00Z")),
    "closed",
  );
  assert.equal(openingStatus(hours, new Date("2026-07-01T07:00:00Z")), "open");
  assert.equal(
    openingStatus(hours, new Date("2026-12-05T10:00:00Z")),
    "appointment",
  );
  assert.equal(
    openingStatus(storeLocations[1].hours, new Date("2026-12-05T10:00:00Z")),
    "unknown",
  );
});
test("Overnight hours carry into next local day", () => {
  const hours = Array.from({ length: 7 }, () => ({ intervals: [] }));
  hours[1] = { intervals: [[1320, 120]] };
  assert.equal(openingStatus(hours, new Date("2026-12-01T00:30:00Z")), "open");
  assert.equal(
    openingStatus(hours, new Date("2026-12-01T01:00:00Z")),
    "closed",
  );
});
test("Camera stops prior flight and respects reduced motion", () => {
  const calls = [];
  const map = {
    stop: () => calls.push("stop"),
    jumpTo: (o) => calls.push(o),
    flyTo: (o) => calls.push(o),
    getContainer: () => ({ clientWidth: 800 }),
  };
  travelToLocation(map, storeLocations[1], false);
  assert.equal(calls[0], "stop");
  assert.equal(calls[1].duration, 2300);
  travelToLocation(map, storeLocations[2], true);
  assert.equal(calls[2], "stop");
  assert.equal(calls[3].duration, undefined);
  assert.equal(calls[3].center[0], storeLocations[2].coordinates[0]);
});
test("All three verified branches provide address-based directions", () => {
  assert.equal(storeLocations.length, 3);
  for (const location of storeLocations) {
    const url = new URL(directionsHref(location));
    assert.equal(url.hostname, "www.google.com");
    assert.ok(url.searchParams.get("destination").includes(location.address));
  }
});
