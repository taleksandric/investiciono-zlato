import { money, number } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function InvestmentSummary({ plan: p }: { plan: InvestmentPlan }) {
  return (
    <dl className="grid gap-3 border-t border-gold/20 pt-5 text-sm">
      {[
        ["Ukupna cena", money(p.summary.totalMinor)],
        ["Ukupno čistog zlata", `${number(p.summary.gold, 5)} g`],
        [
          "Prosečna cena / g čistog zlata",
          p.summary.average === null
            ? "—"
            : money(Math.round(p.summary.average * 100)),
        ],
        [
          "Preostali budžet",
          p.budget === null ? "—" : money(p.summary.remainingMinor),
        ],
      ].map(([k, v], i) => (
        <div
          key={k}
          className="flex flex-wrap items-baseline justify-between gap-2"
        >
          <dt className="text-espresso/70">{k}</dt>
          <dd
            className={
              i === 0
                ? "text-2xl font-medium tabular-nums"
                : "font-medium tabular-nums"
            }
          >
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}
