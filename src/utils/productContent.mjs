/** Catalog-derived browsing groups, not Magento merchandising relationships. */
export function productRecommendations(product, catalog) {
  const family = (p) =>
    /krštenje|rođenje|poklon/i.test(p.name ?? "")
      ? "gift"
      : /[x×]/i.test(p.weight ?? "")
        ? "multipack"
        : "standard";
  const eligible = catalog.filter(
    (p) =>
      p.id !== product.id &&
      family(p) === family(product) &&
      !p.parentId &&
      p.metal === product.metal &&
      p.category === product.category &&
      p.grams > 0,
  );
  return [
    {
      id: "weights",
      label: "Druge gramaže",
      products: eligible
        .filter(
          (p) =>
            p.manufacturer === product.manufacturer &&
            p.grams !== product.grams &&
            !/[x×]/i.test(p.weight),
        )
        .sort((a, b) => a.grams - b.grams),
    },
    {
      id: "similar",
      label: "Slični proizvodi",
      products: eligible.filter(
        (p) =>
          p.manufacturer !== product.manufacturer && p.grams === product.grams,
      ),
    },
  ].filter((g) => g.products.length);
}
export function reviewSummary(reviews) {
  const ratings = reviews.map((r) => r.rating);
  if (
    !ratings.length ||
    ratings.some((r) => !Number.isFinite(r) || r < 1 || r > 5)
  )
    return null;
  return {
    count: ratings.length,
    average: ratings.reduce((a, b) => a + b, 0) / ratings.length,
    distribution: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: ratings.filter((r) => Math.round(r) === stars).length,
    })),
  };
}
export function validateProductReview(values) {
  const errors = {};
  for (const key of ["price", "quality"])
    if (![1, 2, 3, 4, 5].includes(Number(values[key])))
      errors[key] = "Izaberite ocenu od 1 do 5.";
  if (!values.nickname?.trim()) errors.nickname = "Unesite svoje ime.";
  if (!values.email?.trim()) errors.email = "Unesite email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Unesite ispravnu email adresu.";
  if (!values.detail?.trim()) errors.detail = "Napišite komentar za proizvod.";
  return errors;
}
