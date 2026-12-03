import test from "node:test";
import assert from "node:assert/strict";
import {
  summarizePurchase,
  emptyCheckout,
  validateCheckout,
  createDemoOrder,
} from "../src/utils/purchaseJourney.mjs";
import { purchaseRules } from "../src/data/purchase/rules.mjs";
import { cartSubtotal } from "../src/utils/cart.mjs";
const product = {
  id: "gold",
  name: "Test gold",
  sku: "GS",
  price: 139303.66,
  grams: 10,
  metal: "gold",
  available: true,
  purchaseMode: "stock",
};
const advance = {
  ...product,
  id: "gold::advance",
  parentId: "gold",
  purchaseMode: "advance",
  sku: "GA",
};
const details = [
  {
    id: "gold",
    modes: [
      { id: "stock", sku: "GS", price: 139303.66, tiers: [], available: true },
      {
        id: "advance",
        sku: "GA",
        price: 138643.46,
        tiers: [],
        available: true,
      },
    ],
  },
];
const form = () => ({
  ...emptyCheckout(),
  firstName: "Demo",
  lastName: "Kupac",
  email: "demo@example.invalid",
  phone: "+381 60 000 0000",
  identity: "TEST",
  street: "Primer 1",
  city: "Beograd",
  postcode: "11000",
  fulfillment: "pickup",
  payment: "bank",
  accepted: true,
});
test("integer cart totals stay in sync across quantities and mode identities", () => {
  for (let quantity = 1; quantity <= 99; quantity++) {
    const total = summarizePurchase(
      [product],
      details,
      { gold: quantity },
      "pickup",
    );
    assert.equal(total.subtotalMinor, 13930366 * quantity);
    assert.equal(
      total.subtotalMinor,
      Math.round(cartSubtotal([product], { gold: quantity }) * 100),
    );
    assert.equal(total.count, quantity);
    assert.equal(total.weights.gold, quantity * 10);
    assert.equal(total.lines[0].sku, "GS");
  }
  const mixed = summarizePurchase([product, advance], details, {
    gold: 1,
    "gold::advance": 2,
  });
  assert.equal(mixed.lines.length, 2);
  assert.equal(mixed.lines[1].sku, "GA");
  assert.equal(mixed.eligible, false);
  assert.ok(mixed.errors.includes(purchaseRules.mixedConflict));
});
test("delivery exact boundary and unknown charges cannot become free shipping", () => {
  for (const [price, eligible] of [
    [199999.99, true],
    [200000, true],
    [200000.01, false],
  ]) {
    const result = summarizePurchase(
      [{ ...product, price }],
      [],
      { gold: 1 },
      "delivery",
    );
    assert.equal(result.deliveryEligible, eligible);
    assert.equal(result.totalMinor, null);
    assert.equal(result.feeMinor, null);
    assert.ok(
      validateCheckout({ ...form(), fulfillment: "delivery" }, result)
        .fulfillment,
    );
  }
  const pickup = summarizePurchase([product], details, { gold: 2 }, "pickup");
  assert.equal(pickup.feeMinor, 0);
  assert.equal(pickup.totalMinor, 27860732);
});
test("tiers use merged quantity, gross weights remain separated by metal", () => {
  const silver = {
    ...product,
    id: "silver",
    metal: "silver",
    grams: 311.034768,
    price: 100,
    tiers: [{ min: 3, price: 90 }],
  };
  const s = summarizePurchase([product, silver], [], { gold: 1, silver: 3 });
  assert.equal(s.lines[1].unitMinor, 9000);
  assert.equal(s.lines[1].totalMinor, 27000);
  assert.equal(s.weights.gold, 10);
  assert.equal(s.weights.silver, 311.034768 * 3);
});
test("invalid, unknown, missing price, unavailable, cap and advance remain blocked", () => {
  for (const quantity of [-1, 0.5, 100, NaN])
    assert.equal(
      summarizePurchase([product], details, { gold: quantity }).eligible,
      false,
    );
  assert.equal(
    summarizePurchase([product], details, { bad: 1 }).eligible,
    false,
  );
  assert.equal(
    summarizePurchase([{ ...product, price: NaN }], [], { gold: 1 }).eligible,
    false,
  );
  assert.equal(
    summarizePurchase([{ ...product, available: false }], details, { gold: 1 })
      .eligible,
    false,
  );
  assert.equal(
    summarizePurchase([advance], details, { "gold::advance": 1 }).eligible,
    false,
  );
  assert.equal(summarizePurchase([product], details, {}).eligible, false);
});
test("form, contact, billing, separate address and agreements are validated", () => {
  const s = summarizePurchase([product], details, { gold: 1 }, "pickup");
  assert.deepEqual(validateCheckout(form(), s), {});
  const errors = validateCheckout(emptyCheckout(), s);
  for (const key of [
    "firstName",
    "lastName",
    "email",
    "phone",
    "identity",
    "street",
    "city",
    "postcode",
    "fulfillment",
    "payment",
    "accepted",
  ])
    assert.ok(errors[key]);
  assert.ok(
    validateCheckout(
      { ...form(), email: "x", phone: "12", type: "business" },
      s,
    ).company,
  );
  assert.ok(
    validateCheckout(
      { ...form(), fulfillment: "delivery", differentShipping: true },
      s,
    ).shippingStreet,
  );
  assert.ok(validateCheckout({ ...form(), payment: "cash" }, s).payment);
});
test("local snapshot immutable, no personal data, unique demo references, failure preserves input", async () => {
  const cart = { gold: 2 };
  const f = form();
  const order = await createDemoOrder([product], details, cart, f);
  assert.match(order.reference, /^DEMO-/);
  assert.equal(order.status, "demonstration");
  assert.equal(order.summary.totalMinor, 27860732);
  assert.ok(Object.isFrozen(order.summary.lines[0].product));
  for (const value of [f.email, f.phone, f.identity, f.street])
    assert.equal(JSON.stringify(order).includes(value), false);
  cart.gold = 3;
  f.email = "changed@example.invalid";
  assert.equal(order.summary.count, 2);
  await assert.rejects(
    createDemoOrder([product], details, cart, f, { fail: true }),
    /nije uspela/,
  );
  assert.equal(cart.gold, 3);
  await assert.rejects(createDemoOrder([product], details, {}, f));
  const other = await createDemoOrder([product], details, cart, f);
  assert.notEqual(order.reference, other.reference);
});
