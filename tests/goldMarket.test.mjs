import test from "node:test";
import assert from "node:assert/strict";
import {
  parseSpot,
  convertToRsd,
  createSpotService,
  TROY_OUNCE_GRAMS,
} from "../src/services/goldMarket.mjs";
const now = Date.UTC(2026, 0, 1);
// Arithmetic fixtures only: never shipped as financial data.
const raw = {
  symbol: "XAU",
  currency: "EUR",
  price: TROY_OUNCE_GRAMS * 10,
  updatedAt: new Date(now).toISOString(),
};
test("exact troy ounce conversion and reject malformed responses", () => {
  assert.equal(parseSpot(raw, now).price, 10);
  for (const change of [
    { price: 0 },
    { price: "10" },
    { currency: "USD" },
    { updatedAt: "invalid" },
    { symbol: "XAG" },
  ])
    assert.throws(() => parseSpot({ ...raw, ...change }, now));
});
test("historical RSD uses effective NBS intervals and rejects gaps", () => {
  const rates = [
    { source: "NBS", validFrom: 0, validUntil: 2, rsdPerEur: 2 },
    { source: "NBS", validFrom: 2, validUntil: 4, rsdPerEur: 3 },
  ];
  assert.deepEqual(
    convertToRsd(
      [
        { timestamp: 1, price: 10 },
        { timestamp: 2, price: 10 },
      ],
      rates,
    ).map((p) => p.price),
    [20, 30],
  );
  assert.throws(() => convertToRsd([{ timestamp: 4, price: 10 }], rates));
});
test("deduplicates concurrent consumers, caches, preserves quote on failure and backs off", async () => {
  let time = now,
    calls = 0,
    fail = false;
  const service = createSpotService(
    async () => {
      calls++;
      if (fail) throw new Error("offline");
      return new Response(JSON.stringify(raw), {
        headers: { "Cache-Control": "max-age=120" },
      });
    },
    () => time,
  );
  await Promise.all([service.refresh(), service.refresh()]);
  assert.equal(calls, 1);
  time += 60_000;
  await service.refresh();
  assert.equal(calls, 1);
  time += 60_000;
  fail = true;
  await service.refresh();
  assert.equal(calls, 2);
  assert.equal(service.snapshot().quote.price, 10);
  assert.equal(service.snapshot().stale, true);
  await service.refresh();
  assert.equal(calls, 2);
});
test("honors Retry-After without fabricating fallback", async () => {
  let calls = 0,
    time = now;
  const service = createSpotService(
    async () => {
      calls++;
      return new Response("", {
        status: 429,
        headers: { "Retry-After": "300" },
      });
    },
    () => time,
  );
  await service.refresh();
  time += 120_000;
  await service.refresh();
  assert.equal(calls, 1);
  assert.equal(service.snapshot().quote, null);
});
