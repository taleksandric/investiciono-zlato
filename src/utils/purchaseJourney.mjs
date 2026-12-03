import { unitPrice } from "./productPricing.mjs";
import { purchaseSummary } from "./productPurchase.mjs";
import { purchaseRules as rules } from "../data/purchase/rules.mjs";
export function summarizePurchase(products, details, cart, fulfillment = "") {
  const errors = [];
  const lines = [];
  const weights = {};
  for (const [id, quantity] of Object.entries(cart)) {
    if (quantity === 0) continue;
    const product = products.find((p) => p.id === id);
    if (!product) {
      errors.push(
        "Proizvod više nije dostupan u katalogu. Uklonite nepoznatu stavku.",
      );
      continue;
    }
    const detail = details.find((d) => d.id === (product.parentId ?? id));
    const mode = product.purchaseMode ?? "stock";
    const evaluated = detail
      ? purchaseSummary(product, detail, mode, quantity)
      : null;
    const unitMinor =
      evaluated?.unitMinor ?? Math.round(unitPrice(product, quantity) * 100);
    const max = Math.min(99, product.stock ?? 99);
    let error = evaluated?.error ?? "";
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > max)
      error = `Dozvoljena količina je od 1 do ${max}.`;
    if (!Number.isSafeInteger(unitMinor) || unitMinor <= 0)
      error = "Cena nije dostupna.";
    if (product.available === false)
      error = "Proizvod nije dostupan u snimku kataloga.";
    if (mode === "advance") error = rules.advanceConflict;
    if (error) errors.push(`${product.name}: ${error}`);
    const totalMinor = Number.isSafeInteger(unitMinor * quantity)
      ? unitMinor * quantity
      : 0;
    lines.push({
      product,
      id,
      quantity,
      mode,
      sku: evaluated?.option?.sku ?? product.sku ?? id,
      unitMinor,
      totalMinor,
      max,
      error,
    });
    if (
      product.metal &&
      product.grams > 0 &&
      Number.isInteger(quantity) &&
      quantity > 0
    )
      weights[product.metal] =
        (weights[product.metal] ?? 0) + product.grams * quantity;
  }
  const subtotalMinor = lines.reduce((n, l) => n + l.totalMinor, 0);
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  if (!lines.length) errors.push("Korpa je prazna.");
  if (new Set(lines.map((l) => l.mode)).size > 1)
    errors.push(rules.mixedConflict);
  const deliveryEligible =
    subtotalMinor > 0 && subtotalMinor <= rules.deliveryLimitMinor;
  const feeMinor = fulfillment === "pickup" ? rules.pickupFeeMinor : null;
  const totalMinor = feeMinor === null ? null : subtotalMinor + feeMinor;
  return {
    lines,
    count,
    subtotalMinor,
    weights,
    errors,
    deliveryEligible,
    feeMinor,
    totalMinor,
    eligible: !errors.length,
  };
}
export const emptyCheckout = () => ({
  type: "individual",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  identity: "",
  company: "",
  pib: "",
  street: "",
  city: "",
  postcode: "",
  differentShipping: false,
  shippingStreet: "",
  shippingCity: "",
  shippingPostcode: "",
  fulfillment: "",
  payment: "",
  accepted: false,
});
export function validateCheckout(form, summary) {
  const errors = {};
  for (const key of [
    "firstName",
    "lastName",
    "email",
    "phone",
    "identity",
    "street",
    "city",
    "postcode",
  ])
    if (!form[key]?.trim()) errors[key] = "Popunite ovo polje.";
  if (form.type === "business" && !form.company.trim())
    errors.company = "Unesite naziv pravnog lica.";
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Unesite ispravnu email adresu.";
  if (
    form.phone &&
    (form.phone.replace(/\D/g, "").length < 7 ||
      form.phone.replace(/\D/g, "").length > 15)
  )
    errors.phone = "Unesite ispravan broj telefona.";
  if (!["pickup", "delivery"].includes(form.fulfillment))
    errors.fulfillment = "Izaberite način preuzimanja.";
  if (form.fulfillment === "delivery") {
    errors.fulfillment = summary.deliveryEligible
      ? rules.deliveryConflict
      : "Za kupovinu preko 200.000 RSD predviđeno je lično preuzimanje.";
    if (form.differentShipping)
      for (const key of ["shippingStreet", "shippingCity", "shippingPostcode"])
        if (!form[key]?.trim()) errors[key] = "Popunite adresu za dostavu.";
  }
  if (form.payment !== "bank")
    errors.payment =
      form.payment === "cash"
        ? rules.cashConflict
        : "Izaberite način plaćanja.";
  if (!form.accepted)
    errors.accepted =
      "Potvrdite da ste pročitali uslove kupovine i privatnosti.";
  if (!summary.eligible) errors.cart = summary.errors.join(" ");
  return errors;
}
/** Local adapter: immutable commerce snapshot only; never copy personal fields. */
export async function createDemoOrder(
  products,
  details,
  cart,
  form,
  options = {},
) {
  const summary = summarizePurchase(products, details, cart, form.fulfillment);
  const errors = validateCheckout(form, summary);
  if (Object.keys(errors).length || summary.totalMinor === null)
    throw new Error("Proverite podatke i uslove kupovine pre potvrde.");
  if (options.fail)
    throw new Error(
      "Lokalna potvrda nije uspela. Korpa je sačuvana; pokušajte ponovo.",
    );
  const snapshot = structuredClone({
    reference: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    summary,
    fulfillment: form.fulfillment,
    payment: form.payment,
    status: "demonstration",
  });
  const freeze = (value) => {
    if (value && typeof value === "object") {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  return freeze(snapshot);
}
