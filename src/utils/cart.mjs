import { unitPrice } from "./productPricing.mjs";
/** Shared integer-minor calculation for miniature and full purchase views. */
export const cartSubtotal = (products, quantities) =>
  products.reduce((sum, product) => {
    const quantity = quantities[product.id] ?? 0;
    return (
      sum +
      Math.round(unitPrice(product, quantity) * 100) *
        Math.max(0, Math.min(99, quantity))
    );
  }, 0) / 100;
