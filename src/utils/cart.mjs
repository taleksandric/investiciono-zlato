export const cartSubtotal = (products, quantities) =>
  products.reduce(
    (sum, product) =>
      sum +
      product.price * Math.max(0, Math.min(99, quantities[product.id] ?? 0)),
    0,
  );
