import { Eye, Plus, Trash2 } from "lucide-react";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
import type { Product } from "../../data/products";
import { quantityLimit } from "../../utils/investmentCalculator.mjs";
import { QuantitySelector } from "../products/QuantitySelector";
import { InvestmentSummary } from "./InvestmentSummary";
import { money } from "../../data/investment";
export function CustomizeInvestmentDrawer({
  plan: p,
  onQuick,
  onAdd,
}: {
  plan: InvestmentPlan;
  onQuick: (p: Product) => void;
  onAdd: () => void;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto pb-5">
        <p className="mb-4 text-sm text-espresso/65">
          Budžet {p.budget === null ? "—" : money(Math.round(p.budget * 100))}.
          Vaš izbor ostaje sačuvan dok ga sami ne promenite.
        </p>
        {p.eligible.map((product) => (
          <div key={product.id} className="border-t border-gold/20 py-4">
            <div className="flex items-center gap-3">
              <img
                src={product.image}
                alt=""
                width={48}
                height={64}
                className="h-16 w-12 object-contain"
              />
              <p className="flex-1 text-sm">{product.name}</p>
              <button
                className="icon-button"
                aria-label={`Brzi pregled: ${product.name}`}
                onClick={() => onQuick(product)}
              >
                <Eye size={18} />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              {p.selection[product.id] ? (
                <>
                  <QuantitySelector
                    value={p.selection[product.id]}
                    max={quantityLimit(product)}
                    onChange={(n) => p.change(product.id, n)}
                  />
                  <button
                    className="icon-button"
                    aria-label={`Ukloni iz kombinacije: ${product.name}`}
                    onClick={() => p.change(product.id, 0)}
                  >
                    <Trash2 size={17} />
                  </button>
                </>
              ) : (
                <button
                  className="inline-flex min-h-11 items-center gap-2 text-sm"
                  onClick={() => p.change(product.id, 1)}
                >
                  <Plus size={17} />
                  Dodaj u kombinaciju
                </button>
              )}
            </div>
          </div>
        ))}
        <button
          className="mt-3 min-h-11 text-sm underline decoration-gold underline-offset-4"
          onClick={p.restore}
        >
          Vrati automatski predlog
        </button>
        <p className="mt-2 text-xs text-espresso/60">
          Limit prototipa je 99 komada po proizvodu; to nije podatak o zalihama.
        </p>
      </div>
      <div className="shrink-0 bg-porcelain pb-[max(1rem,env(safe-area-inset-bottom))]">
        <InvestmentSummary plan={p} />
        {(p.error || p.summary.errors[0]) && (
          <p role="alert" className="mt-2 text-xs">
            {p.error || p.summary.errors[0]}
          </p>
        )}
        <button
          disabled={!p.summary.valid}
          onClick={onAdd}
          className="mt-4 min-h-12 w-full bg-espresso px-4 text-sm text-ivory disabled:opacity-40"
        >
          Dodaj sve u korpu
        </button>
      </div>
    </div>
  );
}
