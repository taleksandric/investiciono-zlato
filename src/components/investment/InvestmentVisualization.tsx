import type { Product } from "../../data/products";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function InvestmentVisualization({
  plan,
  onQuick,
}: {
  plan: InvestmentPlan;
  onQuick: (p: Product) => void;
}) {
  return (
    <div
      aria-label="Izabrani proizvodi"
      className="mb-3 flex min-h-36 items-center justify-center overflow-x-auto bg-white px-2 sm:min-h-40"
    >
      {plan.eligible.map((product) => {
        const quantity = plan.selection[product.id] ?? 0;
        return (
          <div
            key={product.id}
            aria-hidden={!quantity}
            inert={!quantity}
            className="shrink-0 overflow-hidden transition-all duration-500 ease-out"
            style={{
              width: quantity ? "33.333%" : "0%",
              maxWidth: 180,
              opacity: quantity ? 1 : 0,
              transform: `translateY(${quantity ? 0 : 6}px)`,
            }}
          >
            <button
              onClick={() => onQuick(product)}
              aria-label={`Brzi pregled: ${product.name}`}
              className="group relative flex min-h-36 w-full flex-col items-center justify-center px-2 py-2 sm:min-h-40"
            >
              <img
                src={product.image}
                alt={product.name}
                width={120}
                height={116}
                className="h-24 w-full object-contain transition-opacity duration-300 group-hover:opacity-75 sm:h-28"
                loading="lazy"
              />
              <span className="mt-1 text-xs text-espresso">
                {product.grams} g{" "}
                <span className="ml-2 text-espresso/65">× {quantity}</span>
              </span>
            </button>
          </div>
        );
      })}
      {plan.summary.rows.length === 0 && (
        <p className="text-sm text-espresso/60">Vaša kombinacija proizvoda</p>
      )}
    </div>
  );
}
