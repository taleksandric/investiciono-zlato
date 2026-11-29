import type { CSSProperties } from "react";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
import { number, investmentRates } from "../../data/investment";
import { budgetInRsd } from "../../utils/investmentCalculator.mjs";
export function BudgetSelector({ plan: p }: { plan: InvestmentPlan }) {
  const eur = budgetInRsd(1, "EUR", investmentRates) !== null;
  const max = Math.max(5_000_000, p.amount ?? 0);
  const min = p.eligible.length
    ? Math.min(...p.eligible.map((x) => x.price))
    : 0;
  return (
    <div className="mt-7">
      <label htmlFor="investment-budget" className="text-sm">
        Iznos investicije
      </label>
      <div className="mt-2 flex items-baseline gap-3">
        <input
          id="investment-budget"
          inputMode="decimal"
          autoComplete="off"
          value={p.input}
          onChange={(e) => {
            p.setInput(e.target.value);
            p.setError("");
          }}
          aria-invalid={p.budget === null}
          aria-describedby="budget-help"
          className="min-w-0 w-full border-b border-sand/30 bg-transparent py-1 font-editorial text-[44px] leading-tight tabular-nums outline-offset-4 sm:text-[56px]"
        />
        <span className="text-sm text-sand">{p.currency}</span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <label className="sr-only" htmlFor="budget-currency">
          Valuta budžeta
        </label>
        <select
          id="budget-currency"
          value={p.currency}
          onChange={(e) => p.setCurrency(e.target.value)}
          className="min-h-11 border border-sand/40 bg-vault px-3 text-sm"
        >
          <option value="RSD">RSD</option>
          <option value="EUR" disabled={!eur}>
            EUR
          </option>
        </select>
        <p id="budget-help" className="text-xs leading-relaxed text-sand">
          {!eur
            ? "EUR preračun nije dostupan — zvanični NBS kurs nije povezan."
            : "Preračun prema važećem NBS srednjem kursu."}
        </p>
      </div>
      {p.budget === null && (
        <p className="mt-2 text-sm text-sand" role="alert">
          Unesite pozitivan iznos do 1.000.000.000,00. Primer: 100.000,50.
        </p>
      )}
      <input
        aria-label="Budžet klizač"
        type="range"
        min={0}
        max={max}
        step={1}
        value={p.amount ?? 0}
        onChange={(e) => {
          p.setInput(number(Number(e.target.value)));
          p.setError("");
        }}
        className="investment-range mt-4 w-full"
        style={
          {
            "--budget-fill": `${Math.min(100, ((p.amount ?? 0) / max) * 100)}%`,
          } as CSSProperties
        }
      />
      <div className="flex justify-between text-xs text-sand">
        <span>0 {p.currency}</span>
        <span>
          {number(max)} {p.currency}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {(p.currency === "RSD"
          ? [100000, 500000, 1000000, 3000000]
          : [1000, 5000, 10000, 25000]
        ).map((n) => (
          <button
            key={n}
            aria-pressed={p.amount === n}
            onClick={() => {
              p.setInput(number(n));
              p.setError("");
            }}
            className={`min-h-11 border px-3 text-sm transition-colors ${p.amount === n ? "border-sand bg-sand text-vault" : "border-sand/35 hover:bg-sand/10"}`}
          >
            {number(n)} {p.currency}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-sand/80">
        Najniža dostupna cena u snimku: {number(min)} RSD. Ručni unos može preći
        raspon klizača.
      </p>
    </div>
  );
}
