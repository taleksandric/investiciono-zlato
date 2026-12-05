import { priceSnapshotDate } from "../../data/products";
import { Scale, Package, ChevronDown } from "lucide-react";
import { useState, useEffect, type ReactNode } from "react";
import type { PurchaseSummary } from "../../data/purchase/types";
export const money = (minor: number) =>
  new Intl.NumberFormat("sr-RS", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(minor / 100) + " RSD";
export function OrderSummary({
  summary,
  products = false,
  children,
  fulfillment = "",
}: {
  summary: PurchaseSummary;
  products?: boolean;
  children?: ReactNode;
  fulfillment?: string;
}) {
  const [expanded, setExpanded] = useState(
    () => window.matchMedia("(min-width:1024px)").matches || !products,
  );
  useEffect(() => {
    const media = window.matchMedia("(min-width:1024px)");
    const update = () => setExpanded(media.matches || !products);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [products]);
  return (
    <aside className="min-w-0 self-start bg-espresso text-ivory lg:sticky lg:top-[calc(var(--header-height,0px)_+_24px)] [@media(max-height:850px)]:static">
      <details
        open={expanded}
        onToggle={(e) => setExpanded(e.currentTarget.open)}
        className="group"
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 lg:hidden [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1 truncate text-sm">
            <span aria-hidden="true" className="sm:hidden">
              Porudžbina · {summary.count}
            </span>
            <span className="max-sm:sr-only">
              Pregled porudžbine · {summary.count}
            </span>
          </span>
          <span className="whitespace-nowrap text-base font-medium">
            {money(summary.totalMinor ?? summary.subtotalMinor)}
          </span>
          <ChevronDown className="shrink-0 group-open:rotate-180" size={18} />
        </summary>
        <div className="p-6 md:p-8 lg:block">
          <p className="text-xs tracking-[.18em] text-sand">PREGLED KUPOVINE</p>
          <h2 className="mt-3 font-editorial text-4xl">Vaša investicija.</h2>
          {products && (
            <div className="mt-6 space-y-5">
              {summary.lines.map((l) => (
                <div key={l.id} className="flex gap-3">
                  <img
                    src={l.product.image}
                    alt=""
                    className="h-20 w-16 shrink-0 bg-[#F8F3ED] object-contain"
                  />
                  <div className="min-w-0">
                    <p className="text-base leading-snug">{l.product.name}</p>
                    <p className="mt-2 text-sm text-ivory/80">
                      {l.quantity} kom. ·{" "}
                      {l.mode === "advance"
                        ? "Avansna kupovina"
                        : "Lager kupovina"}
                    </p>
                    <p className="mt-1 text-base">{money(l.totalMinor)}</p>
                  </div>
                </div>
              ))}
              <a
                href="/checkout/cart/"
                className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              >
                Izmeni korpu
              </a>
            </div>
          )}
          <div className="my-6 space-y-4 border-y border-ivory/20 py-5">
            {Object.entries(summary.weights).map(([metal, grams]) => (
              <p key={metal} className="flex items-center gap-3">
                <Scale size={23} className="text-sand" />
                <span className="flex-1 text-sm">
                  {metal === "gold" ? "Zlato" : "Srebro"} · ukupna masa
                </span>
                <strong className="text-xl font-medium">
                  {new Intl.NumberFormat("sr-RS", {
                    maximumFractionDigits: 4,
                  }).format(grams)}{" "}
                  g
                </strong>
              </p>
            ))}
            <p className="flex items-center gap-3 text-sm">
              <Package size={23} className="text-sand" />
              <span className="flex-1">Broj komada</span>
              {summary.count}
            </p>
          </div>
          <dl className="space-y-3 text-base">
            <div className="flex flex-wrap justify-between gap-2">
              <dt>Međuzbir proizvoda</dt>
              <dd>{money(summary.subtotalMinor)}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-sm text-ivory/85">
              <dt>
                {fulfillment === "pickup" ? "Lično preuzimanje" : "Dostava"}
              </dt>
              <dd>
                {fulfillment === "pickup"
                  ? money(0)
                  : fulfillment === "delivery"
                    ? "Trošak nije potvrđen"
                    : "Izbor u sledećem koraku"}
              </dd>
            </div>
          </dl>
          <p className="mt-7 text-sm text-sand">
            {summary.totalMinor === null
              ? "Vrednost proizvoda"
              : "Ukupno za demonstraciju"}
          </p>
          <p
            aria-live="polite"
            className="mt-2 break-words text-[30px] font-medium tracking-tight xl:text-[36px]"
          >
            {money(summary.totalMinor ?? summary.subtotalMinor)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/80">
            Cene iz snimka kataloga:{" "}
            {[
              ...new Set(
                summary.lines.map(
                  (l) => l.product.snapshotDate ?? priceSnapshotDate,
                ),
              ),
            ].join(" / ")}
            . Cena nije rezervisana.
          </p>
          {children}
        </div>
      </details>
    </aside>
  );
}
