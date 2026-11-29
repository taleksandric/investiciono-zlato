import { Eye } from "lucide-react";
import type { Product } from "../../data/products";
import { money } from "../../data/investment";
export function InvestmentProductCard({
  product,
  quantity,
  unitMinor,
  lineMinor,
  single,
  onQuick,
}: {
  product: Product;
  quantity: number;
  unitMinor: number;
  lineMinor: number;
  single: boolean;
  onQuick: (p: Product) => void;
}) {
  return (
    <article
      data-investment-product={product.id}
      className={`investment-row min-w-0 ${single ? "grid items-center gap-5 sm:grid-cols-[minmax(140px,1fr)_2fr]" : ""}`}
    >
      <button
        onClick={() => onQuick(product)}
        aria-label={`Brzi pregled: ${product.name}`}
        className="relative flex w-full items-center justify-center bg-white py-4"
      >
        <div className="relative h-[200px] w-[126px] overflow-hidden rounded-sm">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={
              product.id === "gold-10g"
                ? "absolute -left-[100%] -top-[20%] w-[302%] max-w-none object-contain"
                : ["gold-1g", "gold-100g"].includes(product.id)
                  ? "absolute -left-[43%] -top-[10%] w-[188%] max-w-none object-contain"
                  : "h-full w-full object-contain"
            }
          />
        </div>
        <span
          key={quantity}
          className="investment-value absolute right-3 top-3 bg-espresso px-3 py-1.5 text-base text-ivory"
        >
          × {quantity}
        </span>
      </button>
      <div className={single ? "min-w-0" : "min-w-0 pt-4"}>
        <p className="text-sm text-espresso/65">
          {product.manufacturer} · {product.grams} g
        </p>
        <h4 className={`mt-1 text-lg leading-snug xl:text-xl ${single ? "" : "sm:min-h-14"}`}>
          <a href={product.href}>
            {product.name.replace(`${product.manufacturer} `, "")}
          </a>
        </h4>
        <p className="mt-3 text-sm leading-relaxed text-espresso/75">
          {quantity} × {money(unitMinor)}
        </p>
        <p className="mt-1 text-xl font-medium tabular-nums xl:text-2xl">
          {money(lineMinor)}
        </p>
        <button
          onClick={() => onQuick(product)}
          className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm underline decoration-gold/60 underline-offset-4"
        >
          <Eye size={18} />
          Brzi pregled
        </button>
      </div>
    </article>
  );
}
