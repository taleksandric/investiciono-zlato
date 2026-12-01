import { formatPrice, type Product } from "../../data/products";
import { pricePerPureGram, unitPrice } from "../../utils/productPricing.mjs";
export function ProductPrice({
  product: p,
  quantity = 1,
  compact = false,
}: {
  product: Product;
  quantity?: number;
  compact?: boolean;
}) {
  const gram = pricePerPureGram(p, quantity);
  return (
    <div>
      <p
        className={
          compact
            ? "text-lg font-medium tabular-nums sm:text-2xl"
            : "text-2xl font-medium tabular-nums"
        }
      >
        {formatPrice(unitPrice(p, quantity))}
      </p>
      {gram !== null && (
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
