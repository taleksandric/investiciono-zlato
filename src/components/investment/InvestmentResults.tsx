import { Eye, ShoppingBag } from "lucide-react";
import type { Product } from "../../data/products";
import { minor } from "../../utils/investmentCalculator.mjs";
import { money, preferences } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
import { InvestmentSummary } from "./InvestmentSummary";
export function InvestmentResults({
  plan: p,
  onQuick,
  onCustomize,
  onAdd,
}: {
  plan: InvestmentPlan;
  onQuick: (p: Product) => void;
  onCustomize: () => void;
  onAdd: () => void;
}) {
  return (
    <div className="bg-porcelain p-5 text-espresso sm:p-7">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-editorial text-3xl">Predlog vaše investicije</h3>
        <span className="text-[10px] uppercase tracking-wider text-espresso/60">
          {p.manual
            ? "Ručni izbor"
            : preferences.find((o) => o.id === p.preference)?.title}
        </span>
      </div>
      <div className="min-h-28">
        {p.eligible.map((product) => {
          const active = p.summary.rows.find(
            (row) => row.product.id === product.id,
          );
          const r = active ?? {
            product,
            quantity: 0,
            unitMinor: minor(product.price),
            lineMinor: 0,
          };
          return (
            <div
              key={product.id}
              aria-hidden={!active}
              inert={!active}
              className="grid transition-all duration-300"
              style={{
                gridTemplateRows: active ? "1fr" : "0fr",
                opacity: active ? 1 : 0,
              }}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="investment-row flex items-center gap-3 border-t border-gold/15 py-3">
                  <a href={r.product.href} className="shrink-0">
                    <img
                      src={r.product.image}
                      alt={r.product.name}
                      width={48}
                      height={64}
                      className="h-16 w-12 object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </a>
                  <div className="min-w-0 flex-1">
                    <a
                      href={r.product.href}
                      className="text-sm leading-snug hover:underline"
                    >
                      {r.product.name}
                    </a>
                    <p className="mt-1 text-xs text-espresso/60">
                      {r.product.manufacturer} · {r.quantity} ×{" "}
                      {money(r.unitMinor)}
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {money(r.lineMinor)}
                    </p>
                  </div>
                  <button
                    className="icon-button shrink-0"
                    title="Brzi pregled"
                    aria-label={`Brzi pregled: ${r.product.name}`}
                    onClick={() => onQuick(r.product)}
                  >
                    <Eye size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {p.summary.rows.length === 0 && (
          <p className="py-5 text-sm leading-relaxed text-espresso/70">
            {p.budget === null
              ? "Unesite ispravan budžet za predlog kombinacije."
              : p.eligible.length
                ? "Za ovaj iznos nema dostupne kombinacije. Povećajte budžet ili pogledajte ponudu pločica."
                : "Nema proizvoda sa potvrđenim podacima i dostupnošću."}{" "}
            <a
              className="underline decoration-gold underline-offset-4"
              href="https://investiciono-zlato.rs/zlatne-plocice.html"
            >
              Pogledajte pločice
            </a>
          </p>
        )}
      </div>
      <InvestmentSummary plan={p} />
      {(p.error || p.summary.errors[0]) && (
        <p role="alert" className="mt-4 text-sm text-espresso">
          {p.error || p.summary.errors[0]}
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          disabled={!p.summary.valid}
          onClick={onAdd}
          className="flex min-h-12 flex-1 items-center justify-center gap-2 bg-espresso px-4 text-sm text-ivory disabled:opacity-40 hover:bg-vault"
        >
          <ShoppingBag size={18} />
          Dodaj sve u korpu
        </button>
        <button
          onClick={onCustomize}
          disabled={p.budget === null}
          className="min-h-12 flex-1 border border-gold/50 px-4 text-sm disabled:opacity-40"
        >
          Prilagodite kombinaciju
        </button>
      </div>
      {p.manual && (
        <button
          onClick={p.restore}
          className="mt-3 min-h-11 text-sm underline decoration-gold underline-offset-4"
        >
          Vrati automatski predlog
        </button>
      )}
      <p className="mt-4 text-xs leading-relaxed text-espresso/60">
        Snimak kataloga 29.11.2026. · lokalna demo korpa. Dostava i dodatni
        troškovi nisu uključeni. Predlog nije finansijski savet niti garancija
        prinosa.
      </p>
    </div>
  );
}
