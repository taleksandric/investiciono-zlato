import { useLayoutEffect, useRef } from "react";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
import type { Product } from "../../data/products";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { revealCollections } from "../../animations/collections";
import { BudgetSelector } from "../investment/BudgetSelector";
import { PurchasePreferenceSelector } from "../investment/PurchasePreferenceSelector";
import { InvestmentResults } from "../investment/InvestmentResults";
export function InvestmentBuilder({
  plan,
  onQuick,
  onCustomize,
  onAdd,
}: {
  plan: InvestmentPlan;
  onQuick: (p: Product) => void;
  onCustomize: () => void;
  onAdd: () => void;
}) {
  const root = useRef<HTMLElement>(null),
    reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useLayoutEffect(() => {
    if (root.current) return revealCollections(root.current, reduced);
  }, [reduced]);
  return (
    <section
      id="investment-builder"
      ref={root}
      aria-labelledby="investment-title"
      className="investment-surface px-5 py-10 text-ivory md:px-10 lg:py-12 xl:px-16"
    >
      <div className="mx-auto grid max-w-[1600px] items-start gap-7 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <div>
          <p
            data-collection-eyebrow
            className="text-xs uppercase tracking-[.2em] text-sand"
          >
            Planirajte svoju investiciju
          </p>
          <div className="mt-3 overflow-hidden pb-1">
            <h2
              id="investment-title"
              data-collection-heading
              className="font-editorial text-[44px] leading-[1.05] sm:text-[52px] xl:text-[60px]"
            >
              Vaš budžet.{" "}
              <em className="inline-block font-normal text-gold">
                Vaše zlato.
              </em>
            </h2>
          </div>
          <p
            data-collection-copy
            className="mt-3 max-w-lg text-base leading-relaxed text-ivory/80"
          >
            Unesite iznos koji želite da investirate i otkrijte kombinaciju
            proizvoda iz naše ponude koja odgovara vašem budžetu.
          </p>
          <div data-collection-copy>
            <BudgetSelector plan={plan} />
            <PurchasePreferenceSelector plan={plan} />
          </div>
        </div>
        <div className="min-w-0">
          <div data-collection-tile>
            <InvestmentResults
              plan={plan}
              onQuick={onQuick}
              onCustomize={onCustomize}
              onAdd={onAdd}
            />
          </div>
        </div>
      </div>
      <aside className="mx-auto mt-7 flex max-w-[1600px] flex-wrap items-center gap-x-8 gap-y-2 border-t border-sand/20 pt-5 text-sm text-sand">
        <div>
          <h3 className="font-editorial text-2xl text-ivory">
            Kako najbolje investirati u zlato?
          </h3>
          <p className="mt-1 text-xs">
            Proverite koje su trenutno najbolje ponude za investiciju.
          </p>
        </div>
        <nav aria-label="Ponude prema budžetu" className="flex gap-6">
          <a
            className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4"
            href="https://investiciono-zlato.rs/najbolja-investicija-do-1000-eur"
          >
            1.000 evra ↗
          </a>
          <a
            className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4"
            href="https://investiciono-zlato.rs/najbolja-investicija-do-5000-eur"
          >
            5.000 evra ↗
          </a>
        </nav>
      </aside>
    </section>
  );
}
