export const pureGoldWeight = (p) =>
  Number.isFinite(p.fineGoldGrams) && p.fineGoldGrams > 0
    ? p.fineGoldGrams
    : Number.isFinite(p.grams) && p.grams > 0 && p.purity > 0 && p.purity <= 1
      ? p.grams * p.purity
      : null;
export const unitPrice = (p, quantity = 1) =>
  (p.tiers ?? [])
    .filter((t) => quantity >= t.min)
    .reduce((price, t) => Math.min(price, t.price), p.price);
export const pricePerPureGram = (p, quantity = 1) =>
  pureGoldWeight(p) ? unitPrice(p, quantity) / pureGoldWeight(p) : null;
export const validQuantity = (value, stock) =>
  Math.max(
    1,
    Math.min(
      stock ?? 99,
      Number.isFinite(Number(value)) ? Math.floor(Number(value)) : 1,
    ),
  );
