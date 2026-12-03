import { unitPrice } from "./productPricing.mjs";
export const purchaseLineId = (id, mode) =>
  mode === "stock" ? id : `${id}::${mode}`;
/** Pure evaluation shared by PDP, cart mutations and sticky controls; minor RSD arithmetic. */
export function purchaseSummary(product, detail, mode, quantity, existing = 0) {
  const option = detail.modes.find((o) => o.id === mode);
  const max = Math.min(99, product.stock ?? 99);
  const valid =
    Number.isInteger(quantity) && quantity >= 1 && quantity + existing <= max;
  const unitMinor =
    option && Number.isFinite(option.price) && option.price > 0
      ? Math.round(
          unitPrice(
            { price: option.price, tiers: option.tiers },
            quantity + existing,
          ) * 100,
        )
      : null;
  const totalMinor =
    unitMinor === null || !Number.isInteger(quantity)
      ? null
      : unitMinor * quantity;
  let error = !option
    ? "Izaberite način kupovine."
    : !option.available
      ? "Ova opcija nije dostupna u snimku kataloga."
      : !valid
        ? `Unesite ceo broj od 1 do ${Math.max(0, max - existing)} (sa postojećom korpom najviše ${max}).`
        : unitMinor === null
          ? "Cena nije dostupna."
          : option.blockedReason || "";
  if (!error && option.minimumMinor && option.minimumScope !== "line")
    error = "Minimum avansne kupovine zahteva potvrdu ukupne kupovine.";
  if (!error && option.minimumMinor && totalMinor < option.minimumMinor)
    error = "Iznos je ispod minimuma za izabranu opciju.";
  return {
    option,
    unitMinor,
    totalMinor,
    max,
    eligible: !error,
    error,
    lineId: option ? purchaseLineId(product.id, option.id) : null,
  };
}
