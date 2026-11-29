import { money, number } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function InvestmentSummary({ plan: p }: { plan: InvestmentPlan }) {
  return (
    <dl className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-gold/20 pt-4">
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <dt className="text-xs text-espresso/65">Ukupna cena</dt>
        <dd
          key={p.summary.totalMinor}
          className="investment-value mt-1 font-editorial text-[32px] leading-none tabular-nums sm:text-[36px]"
        >
          {money(p.summary.totalMinor)}
        </dd>
      </div>
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <dt className="text-xs text-espresso/65">Ukupno čistog zlata</dt>
        <dd
          key={p.summary.gold}
          className="investment-value mt-1 font-editorial text-[32px] leading-none tabular-nums sm:text-[36px]"
        >
          {number(p.summary.gold, 5)} g
        </dd>
      </div>
      <div>
        <dt className="text-[11px] leading-relaxed text-espresso/65">
          Prosečna cena / g čistog zlata
        </dt>
        <dd className="mt-1 text-sm tabular-nums">
          {p.summary.average === null
            ? "—"
            : money(Math.round(p.summary.average * 100))}
        </dd>
      </div>
      <div>
        <dt className="text-[11px] leading-relaxed text-espresso/65">
          Preostali budžet
        </dt>
        <dd className="mt-1 text-sm tabular-nums">
          {p.budget === null ? "—" : money(p.summary.remainingMinor)}
        </dd>
      </div>
    </dl>
  );
}
