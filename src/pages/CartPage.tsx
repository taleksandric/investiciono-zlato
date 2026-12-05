import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Trash2,
  PackageCheck,
  CalendarClock,
  Phone,
  Landmark,
  Store,
  Info,
  Plus,
  Tag,
} from "lucide-react";
import { cartProducts } from "../data/categories";
import { productDetails } from "../data/product/details";
import { summarizePurchase } from "../utils/purchaseJourney.mjs";
import { QuantitySelector } from "../components/products/QuantitySelector";
import { OrderSummary, money } from "../components/checkout/OrderSummary";
import {
  EmptyPurchase,
  PurchaseProgress,
  primaryAction,
} from "../components/checkout/PurchaseChrome";
import { purchaseRules as rules } from "../data/purchase/rules.mjs";
import { revealPurchase, removePurchaseRow } from "../animations/purchase";
export default function CartPage({
  cart,
  quantity,
}: {
  cart: Record<string, number>;
  quantity: (id: string, n: number) => void;
}) {
  const summary = summarizePurchase(cartProducts, productDetails, cart);
  const [undo, setUndo] = useState<{ id: string; quantity: number } | null>(
    null,
  );
  const [error, setError] = useState("");
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const footer = document.getElementById("newsletter");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) =>
      setFooterVisible(entry.isIntersecting),
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const removals = useRef<Set<() => void>>(new Set());
  useEffect(() => {
    const tasks = removals.current;
    return () => tasks.forEach((cancel) => cancel());
  }, []);
  useEffect(() => {
    document.title = "Korpa | Zlatni Standard";
    return root.current ? revealPurchase(root.current) : undefined;
  }, []);
  const proceed = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!summary.eligible) {
      event.preventDefault();
      setError(summary.errors.join(" "));
      requestAnimationFrame(() =>
        document.getElementById("cart-errors")?.focus(),
      );
    }
  };
  return (
    <div
      ref={root}
      className="bg-ivory pt-[var(--header-height,126px)] pb-24 text-espresso lg:pb-0"
    >
      <div className="bg-vault text-ivory">
        <div className="mx-auto max-w-[1800px] px-5 py-7 md:px-10 xl:px-12">
          <a
            href="/zlatne-plocice.html"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-sand"
          >
            <ArrowLeft size={16} /> Nastavite pregled ponude
          </a>
          <p className="mt-3 text-xs tracking-[.18em] text-sand">
            VAŠA INVESTICIJA
          </p>
          {summary.lines.length > 0 ? (
            <h1
              data-purchase-enter
              className="mt-2 font-editorial text-5xl md:text-6xl"
            >
              Korpa.
            </h1>
          ) : (
            <p className="mt-2 font-editorial text-5xl">Korpa.</p>
          )}
        </div>
      </div>
      <PurchaseProgress step={0} />
      {undo && (
        <div
          role="status"
          className="mx-auto flex max-w-[1704px] items-center justify-between gap-4 bg-porcelain px-5 py-3"
        >
          <span>Proizvod je uklonjen.</span>
          <button
            className="min-h-11 underline underline-offset-4"
            onClick={() => {
              quantity(undo.id, (cart[undo.id] ?? 0) + undo.quantity);
              setUndo(null);
            }}
          >
            Vrati proizvod
          </button>
        </div>
      )}
      {!summary.lines.length ? (
        <EmptyPurchase />
      ) : (
        <div className="mx-auto grid max-w-[1800px] grid-cols-[minmax(0,1fr)] items-start gap-8 px-5 pb-12 pt-4 md:px-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)] xl:gap-12 xl:px-12">
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-editorial text-3xl md:text-4xl">
                Odabrani proizvodi
              </h2>
              <p className="text-sm">
                {summary.lines.length} stavki · {summary.count} komada
              </p>
            </div>
            <div className="space-y-4">
              {summary.lines.map((l) => (
                <article
                  key={l.id}
                  data-purchase-enter
                  className="relative grid grid-cols-[84px_minmax(0,1fr)] gap-x-4 gap-y-4 border-b border-espresso/15 pb-5 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-6 sm:border sm:border-espresso/15 sm:p-6"
                >
                  <a href={l.product.href} className="self-start bg-[#F8F3ED]">
                    <img
                      src={l.product.image}
                      alt={l.product.name}
                      width="140"
                      height="170"
                      className="h-[104px] w-full object-contain mix-blend-multiply sm:h-44"
                    />
                  </a>
                  <div className="min-w-0 pr-9 sm:pr-6">
                    <p className="text-[11px] uppercase tracking-[.13em] text-espresso/70 sm:text-xs">
                      {l.product.manufacturer}
                    </p>
                    <a
                      href={l.product.href}
                      className="mt-1 block text-base leading-snug sm:mt-2 sm:text-[22px]"
                    >
                      {l.product.name}
                    </a>
                    <p className="mt-2 flex items-center gap-2 text-sm sm:mt-3">
                      {l.mode === "advance" ? (
                        <CalendarClock size={18} />
                      ) : (
                        <PackageCheck size={18} />
                      )}{" "}
                      {l.mode === "advance"
                        ? "Avansna kupovina"
                        : "Lager kupovina"}
                    </p>
                    <p className="mt-1 text-sm text-espresso/75 sm:mt-2">
                      {l.product.weight}
                      {l.product.available === false && " · Nije dostupno"}
                    </p>
                    {l.error && (
                      <p className="mt-3 text-sm leading-relaxed" role="alert">
                        {l.error}{" "}
                        <a href={l.product.href} className="underline">
                          Proverite proizvod
                        </a>
                      </p>
                    )}
                  </div>
                  <button
                    aria-label={`Ukloni: ${l.product.name}`}
                    className="absolute -right-2.5 -top-2.5 flex h-11 w-11 items-center justify-center text-espresso/70 transition-colors hover:text-espresso sm:right-2 sm:top-2"
                    onClick={(event) => {
                      const row = event.currentTarget.closest("article")!;
                      event.currentTarget.disabled = true;
                      removals.current.add(
                        removePurchaseRow(row, () => {
                          setUndo({ id: l.id, quantity: l.quantity });
                          quantity(l.id, 0);
                        }),
                      );
                    }}
                  >
                    <Trash2 size={19} strokeWidth={1.5} />
                  </button>
                  <div className="col-span-2 flex items-center justify-between gap-3 sm:col-start-2 sm:col-span-1 sm:border-t sm:border-espresso/15 sm:pt-4 [&>div:first-child]:h-12 [&>div:first-child]:border-espresso/25 [&_input]:h-full">
                    <QuantitySelector
                      value={l.quantity}
                      max={l.max}
                      onChange={(n) => quantity(l.id, n)}
                    />
                    <div className="text-right">
                      <p aria-live="polite" className="whitespace-nowrap text-xl font-medium sm:text-[23px]">
                        {money(l.totalMinor)}
                      </p>
                      {l.quantity > 1 && (
                        <p className="mt-1 text-sm text-espresso/70">
                          {money(l.unitMinor)} / kom.
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <details className="group mt-6 border-y border-espresso/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 text-base [&::-webkit-details-marker]:hidden">
                <Tag
                  size={19}
                  strokeWidth={1.5}
                  className="shrink-0 text-gold"
                  aria-hidden="true"
                />
                Imate promo kod?
                <Plus
                  size={18}
                  className="ml-auto shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <form
                className="flex gap-2 pb-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setCouponMessage(
                    "Kod nije primenjen. Potvrda važenja zahteva povezivanje sa prodavnicom.",
                  );
                }}
              >
                <label className="min-w-0 flex-1">
                  <span className="sr-only">Promo kod</span>
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Unesite promo kod"
                    className="h-12 w-full border border-espresso/25 bg-transparent px-3 placeholder:text-espresso/50 focus:border-espresso focus:outline-none"
                  />
                </label>
                <button className="h-12 shrink-0 bg-espresso px-5 text-sm text-ivory transition-colors hover:bg-vault">
                  Primeni
                </button>
              </form>
              <p className="pb-4 text-xs leading-relaxed text-espresso/65">
                Provera važenja koda dostupna je u originalnoj prodavnici. U
                ovom prikazu nema obračuna popusta.
              </p>
              {couponMessage && (
                <p role="status" className="pb-4 text-sm">
                  {couponMessage}
                </p>
              )}
            </details>
            <div className="mt-7 flex items-start gap-3">
              <Info size={23} className="shrink-0 text-gold" />
              <p className="text-base leading-relaxed">
                {summary.deliveryEligible
                  ? "Dostava ili lično preuzimanje. Trošak dostave čeka potvrdu zbog razlike između checkouta i objavljenih uslova."
                  : "Za kupovinu preko 200.000 RSD predviđeno je lično preuzimanje."}
              </p>
            </div>
          </div>
          <OrderSummary summary={summary}>
            <div
              id="cart-errors"
              tabIndex={-1}
              role="status"
              className="mt-4 text-sm leading-relaxed"
            >
              {error || summary.errors.join(" ")}
            </div>
            <a
              href={rules.checkoutPath}
              onClick={proceed}
              className={`${primaryAction} mt-6 w-full`}
            >
              Nastavi na kupovinu <ArrowRight size={20} />
            </a>
          </OrderSummary>
        </div>
      )}
      <section className="border-t border-sand/50 bg-porcelain">
        <div className="mx-auto grid max-w-[1800px] gap-7 px-5 py-10 md:grid-cols-3 md:px-10 xl:px-12">
          {[
            [
              Landmark,
              "Uplata na račun",
              "Prema instrukcijama nakon potvrde kupovine.",
            ],
            [Store, "Lično preuzimanje", "U prostorijama Zlatnog Standarda."],
            [Phone, "Podrška pri kupovini", "+381 63 7709 128"],
          ].map(([Icon, title, text]) => {
            const Symbol = Icon as typeof Phone;
            return (
              <div key={String(title)} className="flex gap-4">
                <Symbol
                  size={36}
                  strokeWidth={1.2}
                  className="shrink-0 text-gold"
                />
                <div>
                  <h2 className="font-editorial text-2xl">{String(title)}</h2>
                  {Icon === Phone ? (
                    <a
                      href="tel:+381637709128"
                      className="mt-2 block text-base"
                    >
                      {String(text)}
                    </a>
                  ) : (
                    <p className="mt-2 text-base text-espresso/80">
                      {String(text)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {!!summary.lines.length && !footerVisible && (
        <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-sand/30 bg-espresso px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] text-ivory lg:hidden">
          <div className="min-w-0">
            <p className="text-[11px] text-sand">Međuzbir</p>
            <p className="whitespace-nowrap text-xl">
              {money(summary.subtotalMinor)}
            </p>
          </div>
          <a
            href={rules.checkoutPath}
            onClick={proceed}
            className="flex min-h-12 shrink-0 items-center gap-2 bg-sand px-4 text-sm text-vault"
          >
            Na kupovinu <ArrowRight size={17} />
          </a>
        </div>
      )}
    </div>
  );
}
