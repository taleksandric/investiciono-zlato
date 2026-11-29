import { useLayoutEffect, useRef } from "react";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
import type { Product } from "../../data/products";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { revealCollections } from "../../animations/collections";
import { BudgetSelector } from "../investment/BudgetSelector";
import { PurchasePreferenceSelector } from "../investment/PurchasePreferenceSelector";
import { InvestmentVisualization } from "../investment/InvestmentVisualization";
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
      className="bg-vault px-6 py-14 text-ivory md:px-12 lg:py-20 xl:px-20"
    >
      <div className="mx-auto grid max-w-[1760px] gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <p
            data-collection-eyebrow
            className="text-xs uppercase tracking-[.2em] text-sand"
          >
            Planirajte svoju investiciju
          </p>
          <div className="mt-4 overflow-hidden pb-2">
            <h2
              id="investment-title"
              data-collection-heading
              className="font-editorial text-5xl leading-[1.05] sm:text-6xl xl:text-7xl"
            >
              Vaš budžet. <em className="font-normal text-gold">Vaše zlato.</em>
            </h2>
          </div>
          <p
            data-collection-copy
            className="mt-4 max-w-lg text-base leading-relaxed text-ivory/80"
          >
            Unesite iznos koji želite da investirate i otkrijte kombinaciju
            proizvoda iz naše ponude koja odgovara vašem budžetu.
          </p>
          <div data-collection-copy>
            <BudgetSelector plan={plan} />
            <PurchasePreferenceSelector plan={plan} />
          </div>
          <div className="mt-7 text-sm text-sand">
            <h3 className="text-base text-ivory">
              Kako najbolje investirati u zlato?
            </h3>
            <p className="mt-2">
              Proverite koje su trenutno najbolje ponude za investiciju.
            </p>
            <div className="mt-2 flex gap-5">
              <a
                className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4"
                href="https://investiciono-zlato.rs/najbolja-investicija-do-1000-eur"
              >
                1.000 evra
              </a>
              <a
                className="inline-flex min-h-11 items-center underline decoration-gold underline-offset-4"
                href="https://investiciono-zlato.rs/najbolja-investicija-do-5000-eur"
              >
                5.000 evra
              </a>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <div data-collection-tile>
            <InvestmentVisualization plan={plan} />
          </div>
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
    </section>
  );
}
