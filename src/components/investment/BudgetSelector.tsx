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
    <div className="mt-5">
      <label htmlFor="investment-budget" className="text-base">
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
          className="min-w-0 w-full border-b border-sand/30 bg-transparent py-1 font-editorial text-[48px] leading-tight tabular-nums outline-offset-4 sm:text-[56px]"
        />
        <span className="text-sm text-sand">{p.currency}</span>
      </div>
      {eur && (
        <select
          aria-label="Valuta budžeta"
          value={p.currency}
          onChange={(e) => p.setCurrency(e.target.value)}
          className="mt-2 min-h-11 bg-espresso px-3 text-sm"
        >
          <option>RSD</option>
          <option>EUR</option>
        </select>
      )}
      <span id="budget-help" className="sr-only">
        Unesite iznos u {p.currency}. Ručni unos može preći raspon klizača.
      </span>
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
        className="investment-range mt-1 w-full"
        style={
          {
            "--budget-fill": `${Math.min(100, ((p.amount ?? 0) / max) * 100)}%`,
          } as CSSProperties
        }
      />
      <div className="flex justify-between text-sm text-sand">
        <span>0 {p.currency}</span>
        <span>
          {number(max)} {p.currency}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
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
            className={`min-h-11 border px-1 text-sm transition-colors ${p.amount === n ? "border-sand bg-sand text-vault" : "border-sand/35 hover:bg-sand/10"}`}
          >
            {number(n)}
          </button>
        ))}
      </div>
      <details className="mt-2 text-sm text-sand/80">
        <summary className="inline-flex min-h-8 cursor-pointer items-center underline decoration-sand/40 underline-offset-4">
          O iznosu i valuti
        </summary>
        <p className="max-w-sm pb-2 leading-relaxed">
          Najniža cena u snimku: {number(min)} RSD. Ručni unos može preći raspon
          klizača.{" "}
          {!eur && "EUR preračun trenutno nije dostupan bez važećeg NBS kursa."}
        </p>
      </details>
    </div>
  );
}
