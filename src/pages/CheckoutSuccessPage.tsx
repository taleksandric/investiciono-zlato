import { useEffect, useRef } from "react";
import { Mail, Landmark, Store, ArrowRight } from "lucide-react";
import type { DemoOrder } from "../data/purchase/types";
import {
  EmptyPurchase,
  PurchaseProgress,
} from "../components/checkout/PurchaseChrome";
import { money } from "../components/checkout/OrderSummary";
import { revealPurchase } from "../animations/purchase";
export default function CheckoutSuccessPage({
  order,
}: {
  order: DemoOrder | null;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.title = "Potvrda demonstracije | Zlatni Standard";
    return root.current ? revealPurchase(root.current) : undefined;
  }, []);
  if (!order) return <EmptyPurchase confirmation />;
  return (
    <div ref={root} className="bg-ivory text-espresso">
      <PurchaseProgress step={2} />
      <section className="bg-vault px-5 py-8 text-center text-ivory md:py-16">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="mx-auto mb-6 text-sand"
          aria-hidden="true"
        >
          <circle data-success-stroke cx="40" cy="40" r="36" />
          <path data-success-stroke d="m23 40 12 12 23-25" />
        </svg>
        <p className="text-xs tracking-[.18em] text-sand">
          LOKALNA DEMONSTRACIJA
        </p>
        <h1
          data-purchase-enter
          className="mt-4 font-editorial text-[36px] leading-tight md:text-[56px]"
        >
          Demonstracija je uspešno završena.
        </h1>
        <p
          data-purchase-enter
          className="mx-auto mt-5 max-w-[65ch] text-base leading-relaxed text-ivory/85"
        >
          Ovo je potvrda lokalnog prikaza. Porudžbina nije poslata prodavnici,
          email nije poslat i uplata nije izvršena.
        </p>
        <p className="mt-6 text-lg text-sand">{order.reference}</p>
        <p className="mt-2 text-sm">
          {new Intl.DateTimeFormat("sr-RS", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(new Date(order.createdAt))}
        </p>
      </section>
      <div className="mx-auto max-w-[1800px] px-5 py-10 md:px-10 xl:px-12">
        <section>
          <h2 className="font-editorial text-4xl">
            Šta sledi u stvarnoj kupovini?
          </h2>
          <div className="mt-7 grid gap-8 md:grid-cols-3">
            {[
              [
                Mail,
                "Instrukcije za uplatu",
                "Prodavnica šalje potvrdu i instrukcije na email kupca.",
              ],
              [
                Landmark,
                "Evidentiranje uplate",
                "Kupovina se obrađuje prema instrukcijama i važećim uslovima.",
              ],
              [
                Store,
                "Dogovoreno preuzimanje",
                "Nakon evidentirane uplate dogovara se preuzimanje proizvoda.",
              ],
            ].map(([Icon, title, text]) => {
              const Symbol = Icon as typeof Mail;
              return (
                <div key={String(title)} className="flex gap-4">
                  <Symbol
                    size={34}
                    strokeWidth={1.2}
                    className="shrink-0 text-gold"
                  />
                  <div>
                    <h3 className="font-editorial text-2xl">{String(title)}</h3>
                    <p className="mt-2 text-base leading-relaxed">
                      {String(text)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="mt-12 grid gap-8 border-t border-sand pt-9 lg:grid-cols-[1.8fr_1fr]">
          <div>
            <h2 className="mb-6 font-editorial text-4xl">
              Pregled vaše demonstracije
            </h2>
            {order.summary.lines.map((l) => (
              <div
                key={l.id}
                className="flex items-center gap-4 border-b border-sand/50 py-5"
              >
                <img
                  src={l.product.image}
                  alt={l.product.name}
                  className="h-24 w-20 shrink-0 bg-[#F8F3ED] object-contain"
                />
                <div className="min-w-0 flex-1">
                  <a href={l.product.href} className="text-lg">
                    {l.product.name}
                  </a>
                  <p className="mt-2 text-sm">
                    {l.quantity} kom. ·{" "}
                    {l.mode === "advance"
                      ? "Avansna kupovina"
                      : "Lager kupovina"}
                  </p>
                  <p className="mt-2 text-lg font-medium">
                    {money(l.totalMinor)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="self-start bg-porcelain p-6 md:p-8">
            <p className="text-sm uppercase tracking-[.12em]">
              Sačuvani pregled
            </p>
            <p className="mt-5 text-base">
              Lično preuzimanje · Balkanska 2, Beograd
            </p>
            <p className="mt-3 text-base">Uplata na račun · nije izvršena</p>
            <dl className="mt-6 space-y-4 border-t border-sand pt-6">
              <div className="flex justify-between gap-3">
                <dt>Proizvodi</dt>
                <dd>{money(order.summary.subtotalMinor)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Preuzimanje</dt>
                <dd>{money(order.summary.feeMinor ?? 0)}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm">Ukupno u demonstraciji</p>
            <p className="mt-2 text-3xl font-medium">
              {money(order.summary.totalMinor!)}
            </p>
          </div>
        </section>
        <div className="mt-10 flex flex-wrap gap-6">
          <a
            href="/zlatne-plocice.html"
            className="inline-flex min-h-14 items-center gap-4 bg-espresso px-6 text-ivory"
          >
            Nastavite pregled ponude <ArrowRight size={20} />
          </a>
          <a
            href="/"
            className="inline-flex min-h-14 items-center underline underline-offset-4"
          >
            Povratak na početnu
          </a>
          <a
            href="tel:+381637709128"
            className="inline-flex min-h-14 items-center underline underline-offset-4"
          >
            Kontaktirajte nas
          </a>
        </div>
      </div>
    </div>
  );
}
