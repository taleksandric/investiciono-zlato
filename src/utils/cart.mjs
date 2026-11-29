import { unitPrice } from "./productPricing.mjs";
export const cartSubtotal = (products, quantities) =>
  products.reduce(
    (sum, product) =>
      sum +
      unitPrice(product, quantities[product.id] ?? 0) * Math.max(0, Math.min(99, quantities[product.id] ?? 0)),
    0,
  );
