import { Wallet, Scale } from "lucide-react";
import { money, number } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function InvestmentSummary({ plan: p }: { plan: InvestmentPlan }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <dt className="flex items-center gap-2 text-base">
          <Wallet size={24} className="text-gold" />
          Ukupna investicija
        </dt>
        <dd
          key={p.summary.totalMinor}
          className="investment-value mt-2 font-editorial text-[34px] leading-none tabular-nums xl:text-[40px]"
        >
          {money(p.summary.totalMinor)}
        </dd>
      </div>
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <dt className="flex items-center gap-2 text-base">
          <Scale size={24} className="text-gold" />
          Ukupno čistog zlata
        </dt>
        <dd
          key={p.summary.gold}
          className="investment-value mt-2 font-editorial text-[34px] leading-none tabular-nums xl:text-[40px]"
        >
          {number(p.summary.gold, 5)} g
        </dd>
      </div>
      <div className="border-t border-current/15 pt-3">
        <dt className="text-sm leading-snug opacity-75">
          Prosečna cena po gramu čistog zlata
        </dt>
        <dd className="mt-1 text-base tabular-nums">
          {p.summary.average === null
            ? "—"
            : money(Math.round(p.summary.average * 100))}
        </dd>
      </div>
      <div className="border-t border-current/15 pt-3">
        <dt className="text-sm leading-snug opacity-75">Preostali budžet</dt>
        <dd className="mt-1 text-base tabular-nums">
          {p.budget === null ? "—" : money(p.summary.remainingMinor)}
        </dd>
      </div>
    </dl>
  );
}
