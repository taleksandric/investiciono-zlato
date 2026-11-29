import test from "node:test";
import assert from "node:assert/strict";
import {
  parseBudget,
  budgetInRsd,
  recommend,
  summarize,
  mergeCombination,
  eligibleProducts,
} from "../src/utils/investmentCalculator.mjs";
import { pureGoldWeight } from "../src/utils/productPricing.mjs";
// Synthetic unit fixtures only; never imported by the application.
const catalog = [
  {
    id: "large",
    metal: "gold",
    available: true,
    grams: 100,
    purity: 0.9999,
    price: 1304448,
  },
  {
    id: "medium",
    metal: "gold",
    available: true,
    grams: 10,
    purity: 0.9999,
    price: 134848,
  },
  {
    id: "small",
    metal: "gold",
    available: true,
    grams: 1,
    purity: 0.9999,
    price: 15479,
  },
];
test("Serbian budgets, invalid inputs and unavailable FX", () => {
  assert.equal(parseBudget("1.000.000,50"), 1000000.5);
  for (const x of ["", 0, -1, "NaN", "1e6", "1.20", "1,001", "1000000001"])
    assert.equal(parseBudget(x), null);
  assert.equal(budgetInRsd(100, "EUR"), null);
  assert.equal(budgetInRsd(100), 100);
});
test("verified fine weight and unknown/invalid product exclusion", () => {
  assert.equal(pureGoldWeight({ grams: 3.49, purity: 0.986 }), 3.49 * 0.986);
  assert.equal(
    pureGoldWeight({ grams: 3.49, purity: 0.986, fineGoldGrams: 3.44 }),
    3.44,
  );
  assert.equal(
    eligibleProducts([
      ...catalog,
      { ...catalog[0], available: false },
      { ...catalog[0], stock: 0 },
      { ...catalog[0], metal: "silver" },
      { ...catalog[0], grams: undefined },
    ]).length,
    3,
  );
});
test("bounded preferences differ and all totals remain exact", () => {
  const combinations = new Set();
  for (const pref of ["maximum", "balanced", "flexible"]) {
    for (const budget of [
      1, 15479, 100000, 500000, 1000000, 3000000, 10000000, 1e9,
    ]) {
      const q = recommend(catalog, budget, pref),
        s = summarize(catalog, q, budget);
      assert.ok(s.totalMinor <= budget * 100);
      assert.equal(s.remainingMinor, budget * 100 - s.totalMinor);
      assert.equal(
        s.totalMinor,
        s.rows.reduce((a, r) => a + r.lineMinor, 0),
      );
      if (s.gold) assert.equal(s.average, s.totalMinor / 100 / s.gold);
      assert.deepEqual(recommend(catalog, budget, pref), q);
      if (budget === 3000000) combinations.add(JSON.stringify(q));
    }
  }
  assert.equal(combinations.size, 3);
});
test("tiers and stock are used by search, summary and atomic merge", () => {
  const p = {
    ...catalog[2],
    price: 10,
    stock: 5,
    tiers: [{ min: 3, price: 8 }],
  };
  const q = recommend([p], 40);
  assert.equal(q.small, 5);
  assert.equal(summarize([p], q, 40).totalMinor, 4000);
  const cart = { small: 1 };
  assert.deepEqual(mergeCombination([p], cart, { small: 3 }, 24, 2400).cart, {
    small: 4,
  });
  assert.equal(cart.small, 1);
  assert.ok(mergeCombination([p], cart, { small: 5 }, 40).error);
  assert.ok(
    mergeCombination(
      [{ ...p, price: 12, tiers: [] }],
      {},
      { small: 1 },
      40,
      1000,
    ).error,
  );
  assert.ok(
    mergeCombination([{ ...p, available: false }], {}, { small: 1 }, 40).error,
  );
  assert.ok(mergeCombination([p], {}, { small: 1 }, 1).error);
});
test("official dated FX only; expired and other sources rejected", () => {
  const rates = [
    { source: "NBS", validFrom: 100, validUntil: 200, rsdPerEur: 117 },
  ];
  assert.equal(budgetInRsd(100, "EUR", rates, 150), 11700);
  assert.equal(budgetInRsd(100, "EUR", rates, 200), null);
  assert.equal(
    budgetInRsd(100, "EUR", [{ ...rates[0], source: "demo" }], 150),
    null,
  );
});
