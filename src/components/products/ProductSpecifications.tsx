import type { Product } from "../../data/products";
import { pureGoldWeight } from "../../utils/productPricing.mjs";
export function ProductSpecifications({ product: p }: { product: Product }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-5 text-sm">
      {[
        ["Gramaža", p.weight],
        [
          "Čisto zlato",
          pureGoldWeight(p)?.toLocaleString("sr-Latn-RS", {
            maximumFractionDigits: 5,
          }) + " g",
        ],
        [
          "Finoća",
          ((p.purity ?? 0) * 1000).toLocaleString("sr-Latn-RS") + "/1000",
        ],
        ["Zemlja porekla", p.country],
      ].map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs text-espresso/60">{label}</dt>
          <dd className="mt-1">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
