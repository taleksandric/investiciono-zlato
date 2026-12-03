import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  productRecommendations,
  reviewSummary,
  validateProductReview,
} from "../src/utils/productContent.mjs";
const original = JSON.parse(
  readFileSync(new URL("../src/data/product/details.json", import.meta.url)),
);
const content = JSON.parse(
  readFileSync(new URL("../src/data/product/content.json", import.meta.url)),
);
const text = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
test("every archived technical attribute and subheading survives the structured layout", () => {
  for (const [id, d] of Object.entries(original)) {
    const source = d.sections.find(
      (s) => s.title === "Tehničke specifikacije",
    ).html;
    for (const li of source.matchAll(/<li>(.*?)<\/li>/g))
      assert.ok(
        content[id].attributes.some(
          (a) => text(a.label + " " + a.value) === text(li[1]),
        ),
        id,
      );
    for (const h of source.matchAll(/<h3>(.*?)<\/h3>/g))
      assert.ok(content[id].specHeading.includes(h[1]));
  }
});
test("recommendations exclude current, other metals/families and configurable variants", () => {
  const p = {
    id: "a",
    metal: "gold",
    manufacturer: "M",
    category: "Pločice",
    grams: 10,
  };
  const row = (id, attrs = {}) => ({
    ...p,
    id,
    weight: "20 g",
    grams: 20,
    ...attrs,
  });
  const groups = productRecommendations(p, [
    p,
    row("b"),
    row("c", { metal: "silver" }),
    row("d", { category: "Dukati" }),
    row("variant", { parentId: "b" }),
    row("similar", { manufacturer: "N", grams: 10 }),
    row("multi", { weight: "10 x 1g" }),
  ]);
  assert.deepEqual(
    groups.map((g) => g.products.map((p) => p.id)),
    [["b"], ["similar"]],
  );
  assert.deepEqual(productRecommendations(p, [p]), []);
});
test("review averages require complete valid data and distribution agrees with count", () => {
  assert.equal(reviewSummary([]), null);
  assert.equal(reviewSummary([{ rating: 5 }, {}]), null);
  assert.equal(reviewSummary([{ rating: 6 }]), null);
  const s = reviewSummary([{ rating: 3 }, { rating: 5 }]);
  assert.equal(s.average, 4);
  assert.equal(
    s.distribution.reduce((n, r) => n + r.count, 0),
    2,
  );
});
test("review validates each audited required field, range and email format", () => {
  assert.equal(Object.keys(validateProductReview({})).length, 5);
  const v = {
    price: 5,
    quality: 4,
    nickname: "Test",
    email: "test@example.com",
    detail: "Test tekst",
  };
  assert.deepEqual(validateProductReview(v), {});
  assert.ok(validateProductReview({ ...v, quality: 6 }).quality);
  assert.ok(validateProductReview({ ...v, email: "invalid" }).email);
  assert.ok(validateProductReview({ ...v, detail: "  " }).detail);
});
