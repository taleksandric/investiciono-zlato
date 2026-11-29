import { pureGoldWeight, unitPrice } from "./productPricing.mjs";
import { convertToRsd } from "../services/goldMarket.mjs";
export const PROTOTYPE_LIMIT = 99;
export const MAX_BUDGET = 1_000_000_000;
export const minor = (value) => Math.round(value * 100);
export function parseBudget(value) {
  const text = String(value).trim();
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(text)) return null;
  const number = Number(text.replaceAll(".", "").replace(",", "."));
  return number > 0 &&
    number <= MAX_BUDGET &&
    Number.isSafeInteger(minor(number))
    ? number
    : null;
}
export function budgetInRsd(
  amount,
  currency = "RSD",
  rates = [],
  now = Date.now(),
) {
  if (!Number.isFinite(amount) || amount <= 0 || amount > MAX_BUDGET)
    return null;
  if (currency === "RSD") return amount;
  if (currency !== "EUR") return null;
  try {
    return convertToRsd([{ price: amount, timestamp: now }], rates)[0].price;
  } catch {
    return null;
  }
}
export function eligibleProducts(catalog) {
  return catalog.filter(
    (p) =>
      p.metal === "gold" &&
      p.available === true &&
      Number.isFinite(p.price) &&
      p.price > 0 &&
      pureGoldWeight(p) > 0 &&
      (p.stock === undefined || (Number.isInteger(p.stock) && p.stock > 0)),
  );
}
export const quantityLimit = (p) =>
  Math.min(PROTOTYPE_LIMIT, p.stock ?? PROTOTYPE_LIMIT);
export function summarize(catalog, quantities, budget) {
  const rows = [];
  const errors = [];
  let totalMinor = 0,
    gold = 0;
  for (const [id, quantity] of Object.entries(quantities)) {
    if (quantity === 0) continue;
    const product = catalog.find((p) => p.id === id);
    if (
      !product ||
      !eligibleProducts([product]).length ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > quantityLimit(product)
    ) {
      errors.push("Proizvod ili količina više nisu dostupni.");
      continue;
    }
    const unitMinor = minor(unitPrice(product, quantity)),
      lineMinor = unitMinor * quantity;
    if (!Number.isSafeInteger(lineMinor) || unitMinor <= 0) {
      errors.push("Cena proizvoda nije ispravna.");
      continue;
    }
    totalMinor += lineMinor;
    gold += pureGoldWeight(product) * quantity;
    rows.push({ product, quantity, unitMinor, lineMinor });
  }
  const budgetMinor =
    Number.isFinite(budget) && budget > 0 && budget <= MAX_BUDGET
      ? minor(budget)
      : 0;
  if (!budgetMinor) errors.push("Unesite ispravan budžet.");
  if (totalMinor > budgetMinor)
    errors.push("Kombinacija prelazi raspoloživi budžet. Smanjite količine.");
  return {
    rows,
    totalMinor,
    gold,
    average: gold ? totalMinor / 100 / gold : null,
    remainingMinor: budgetMinor - totalMinor,
    errors,
    valid: errors.length === 0 && rows.length > 0,
  };
}
function score(candidate, preference) {
  const { gold, weights, units } = candidate;
  if (preference === "balanced")
    return gold * (1 + 0.1 * (1 - Math.max(0, ...weights) / Math.max(gold, 1)));
  if (preference === "flexible")
    return candidate.flexGold / (1 + Math.max(0, units - 30) * 0.005);
  return gold;
}
// Bounded deterministic beam search. No price quantization: every candidate is
// checked in minor RSD units, including whole-line quantity tiers. Not a proof
// of global optimality. 256 retained states x <=100 quantities x catalog size.
export function recommend(catalog, budget, preference = "maximum") {
  if (!Number.isFinite(budget) || budget <= 0 || budget > MAX_BUDGET) return {};
  const eligible = eligibleProducts(catalog).sort(
    (a, b) => b.grams - a.grams || a.id.localeCompare(b.id),
  );
  let beam = [
    { quantities: {}, cost: 0, gold: 0, weights: [], units: 0, flexGold: 0 },
  ];
  const budgetMinor = minor(budget);
  for (const p of eligible) {
    const candidates = [];
    const cap =
      preference === "flexible" && p.grams <= 1
        ? Math.min(12, quantityLimit(p))
        : quantityLimit(p);
    for (const state of beam)
      for (let q = 0; q <= cap; q++) {
        const cost = state.cost + (q ? minor(unitPrice(p, q)) * q : 0);
        if (cost > budgetMinor) continue;
        const weight = pureGoldWeight(p) * q;
        candidates.push({
          quantities: q ? { ...state.quantities, [p.id]: q } : state.quantities,
          cost,
          gold: state.gold + weight,
          weights: q ? [...state.weights, weight] : state.weights,
          units: state.units + q,
          flexGold: state.flexGold + weight * (1 + 0.25 / (1 + p.grams / 10)),
        });
      }
    candidates.sort(
      (a, b) =>
        score(b, preference) - score(a, preference) ||
        b.gold - a.gold ||
        a.cost - b.cost ||
        a.units - b.units,
    );
    // Reserve cheapest states so large denominations cannot crowd out affordable
    // smaller-product combinations before later products are considered.
    const cheap = [...candidates].sort((a, b) => a.cost - b.cost).slice(0, 32);
    beam = [...candidates.slice(0, 224), ...cheap];
  }
  beam.sort(
    (a, b) =>
      score(b, preference) - score(a, preference) ||
      b.gold - a.gold ||
      a.cost - b.cost,
  );
  return beam[0]?.quantities ?? {};
}
export function mergeCombination(
  catalog,
  cart,
  selection,
  budget,
  expectedTotalMinor,
) {
  const plan = summarize(catalog, selection, budget);
  if (!plan.valid)
    return { error: plan.errors[0] ?? "Izaberite najmanje jedan proizvod." };
  if (
    expectedTotalMinor !== undefined &&
    plan.totalMinor !== expectedTotalMinor
  )
    return {
      error: "Cene su promenjene. Pregledajte novi obračun pre dodavanja.",
    };
  const next = { ...cart };
  for (const row of plan.rows) {
    const q = (cart[row.product.id] ?? 0) + row.quantity;
    if (!Number.isInteger(q) || q > quantityLimit(row.product))
      return {
        error:
          "Ukupna količina u korpi prelazi dozvoljeni limit. Nijedan proizvod nije dodat.",
      };
    next[row.product.id] = q;
  }
  // Tier prices may change after merging; validate incremental cart cost too.
  let increment = 0;
  for (const r of plan.rows) {
    const before = cart[r.product.id] ?? 0;
    increment +=
      minor(unitPrice(r.product, next[r.product.id])) * next[r.product.id] -
      (before ? minor(unitPrice(r.product, before)) * before : 0);
  }
  if (increment > minor(budget))
    return { error: "Nova cena prelazi budžet. Nijedan proizvod nije dodat." };
  return { cart: next, error: null };
}
