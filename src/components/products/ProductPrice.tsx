import { formatPrice, type Product } from "../../data/products";
import { pricePerPureGram, unitPrice } from "../../utils/productPricing.mjs";
export function ProductPrice({
  product: p,
  quantity = 1,
  compact = false,
  listing = false,
}: {
  product: Product;
  quantity?: number;
  compact?: boolean;
  /** Gallery card: smaller mobile price and a two-line per-gram note. */
  listing?: boolean;
}) {
  const gram = pricePerPureGram(p, quantity);
  return (
    <div>
      <p
        className={
          compact || listing
            ? "whitespace-nowrap text-lg font-medium tabular-nums sm:text-2xl"
            : "text-2xl font-medium tabular-nums"
        }
      >
        {formatPrice(unitPrice(p, quantity))}
      </p>
      {gram !== null && listing && (
        <p className="mt-1 hidden text-xs leading-relaxed text-espresso/65 sm:block">
          <span className="whitespace-nowrap tabular-nums">
            {new Intl.NumberFormat("sr-Latn-RS", {
              maximumFractionDigits: 2,
            }).format(gram)}{" "}
            RSD/g
          </span>
          <br />
          Cena po gramu čistog {p.metal === "silver" ? "srebra" : "zlata"}
        </p>
      )}
      {gram !== null && !listing && (
        <p className="mt-1 text-xs leading-relaxed text-espresso/65">
          {new Intl.NumberFormat("sr-Latn-RS", {
            maximumFractionDigits: 2,
          }).format(gram)}{" "}
          RSD/g
          <br />
          Cena po gramu čistog {p.metal === "silver" ? "srebra" : "zlata"}
        </p>
      )}
    </div>
  );
}
