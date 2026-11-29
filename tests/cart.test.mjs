import { test } from "node:test";
import assert from "node:assert/strict";
import { cartSubtotal } from "../src/utils/cart.mjs";
const products = [
  { id: "gold", price: 15479 },
  { id: "silver", price: 192289 },
];
test("cart subtotal updates with quantity and removal without floating point errors", () => {
  assert.equal(cartSubtotal(products, {}), 0);
  assert.equal(cartSubtotal(products, { gold: 2, silver: 1 }), 223247);
  assert.equal(cartSubtotal(products, { gold: 0, silver: 1 }), 192289);
});
test("cart rejects negative quantities and caps excessive quantities", () => {
  assert.equal(cartSubtotal(products, { gold: -2 }), 0);
  assert.equal(cartSubtotal(products, { gold: 100 }), 15479 * 99);
});
