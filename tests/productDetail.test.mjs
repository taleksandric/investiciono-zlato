import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  purchaseSummary,
  purchaseLineId,
} from "../src/utils/productPurchase.mjs";
const audits = JSON.parse(fs.readFileSync("src/data/product/details.json"));
const product = { id: "gold-10g", grams: 10, purity: 0.9999 };
test("Audited stock and advance retain distinct prices and SKU identities", () => {
  const d = audits["gold-10g"];
  assert.equal(d.defaultMode, null);
  assert.equal(purchaseSummary(product, d, null, 1).eligible, false);
  const stock = purchaseSummary(product, d, "stock", 2);
  assert.equal(stock.unitMinor, 13930366);
  assert.equal(stock.totalMinor, 27860732);
  assert.equal(stock.eligible, true);
  const advance = purchaseSummary(product, d, "advance", 2);
  assert.equal(advance.unitMinor, 13864346);
  assert.equal(advance.eligible, false);
  assert.match(advance.error, /08–17.*08–16/);
  assert.notEqual(
    purchaseLineId(product.id, "stock"),
    purchaseLineId(product.id, "advance"),
  );
});
test("Unavailable stock, advance-only and stock-only product configurations", () => {
  for (const id of ["plate-1", "ducat"])
    assert.equal(
      purchaseSummary({ id }, audits[id], "stock", 1).eligible,
      false,
    );
  assert.equal(audits.silver.modes.length, 1);
  assert.equal(
    purchaseSummary({ id: "silver" }, audits.silver, "stock", 1).eligible,
    true,
  );
  assert.equal(
    purchaseSummary({ id: "silver" }, audits.silver, "advance", 1).eligible,
    false,
  );
});
test("Quantity, existing cart and stock bounds cannot be bypassed", () => {
  const d = audits["gold-10g"];
  for (const n of [0, -1, 1.5, NaN, Infinity, 100])
    assert.equal(purchaseSummary(product, d, "stock", n).eligible, false);
  assert.equal(purchaseSummary(product, d, "stock", 2, 98).eligible, false);
  assert.equal(
    purchaseSummary({ ...product, stock: 3 }, d, "stock", 2, 2).eligible,
    false,
  );
});
test("Verified tier and minimum evaluation is mode-specific (synthetic unit fixtures)", () => {
  const d = {
    modes: [
      {
        id: "stock",
        price: 100,
        available: true,
        tiers: [{ min: 5, price: 90 }],
      },
      {
        id: "advance",
        price: 80,
        available: true,
        tiers: [],
        minimumMinor: 16000,
        minimumScope: "line",
      },
    ],
  };
  assert.equal(purchaseSummary(product, d, "stock", 2, 3).unitMinor, 9000);
  assert.equal(purchaseSummary(product, d, "advance", 1).eligible, false);
  assert.equal(purchaseSummary(product, d, "advance", 2).eligible, true);
  assert.equal(
    purchaseSummary(
      product,
      { modes: [{ ...d.modes[1], minimumScope: "unknown" }] },
      "advance",
      2,
    ).eligible,
    false,
  );
  assert.equal(
    purchaseSummary(
      product,
      { modes: [{ id: "stock", price: null, available: true, tiers: [] }] },
      "stock",
      1,
    ).eligible,
    false,
  );
});
test("Local authentic gallery sources and original lower content are retained", () => {
  for (const d of Object.values(audits)) {
    assert.ok(d.descriptionHtml.length > 0);
    assert.ok(d.sections.length >= 3);
    assert.equal(d.priceUpdatedAt, null);
    for (const im of d.images) {
      assert.ok(fs.existsSync("public" + im.src));
      assert.ok(fs.existsSync("public" + im.full));
      assert.ok(im.source.startsWith("https://investiciono-zlato.rs/media/"));
    }
    assert.doesNotMatch(
      JSON.stringify(d.sections),
      /<script|<form|form_key|javascript:/,
    );
  }
});
