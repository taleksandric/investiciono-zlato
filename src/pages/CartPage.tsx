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
  Heart,
  Info,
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
  saved,
  onSave,
}: {
  cart: Record<string, number>;
  quantity: (id: string, n: number) => void;
  saved: string[];
  onSave: (id: string) => void;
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
        <div className="mx-auto grid max-w-[1800px] items-start gap-8 px-5 pb-12 pt-4 md:px-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)] xl:gap-12 xl:px-12">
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
                  className="relative grid grid-cols-[90px_minmax(0,1fr)] gap-4 bg-porcelain p-4 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-6 sm:p-6"
                >
                  <a href={l.product.href} className="self-start bg-[#F8F3ED]">
                    <img
                      src={l.product.image}
                      alt={l.product.name}
                      width="140"
                      height="170"
                      className="h-32 w-full object-contain mix-blend-multiply sm:h-44"
                    />
                  </a>
                  <div className="min-w-0 pr-6">
                    <p className="text-xs uppercase tracking-[.13em] text-espresso/70">
                      {l.product.manufacturer}
                    </p>
                    <a
                      href={l.product.href}
                      className="mt-2 block text-lg leading-snug sm:text-[22px]"
                    >
                      {l.product.name}
                    </a>
                    <p className="mt-3 flex items-center gap-2 text-sm">
                      {l.mode === "advance" ? (
                        <CalendarClock size={18} />
                      ) : (
                        <PackageCheck size={18} />
                      )}{" "}
                      {l.mode === "advance"
                        ? "Avansna kupovina"
                        : "Lager kupovina"}
                    </p>
                    <p className="mt-2 text-sm text-espresso/75">
                      {l.product.weight} ·{" "}
                      {l.product.available === false
                        ? "Nije dostupno"
                        : "Dostupno u snimku kataloga"}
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
                    className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center hover:bg-ivory"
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
                  <div className="col-span-2 flex flex-wrap items-center justify-between gap-4 border-t border-sand/40 pt-4 sm:col-start-2 sm:col-span-1">
                    <QuantitySelector
                      value={l.quantity}
                      max={l.max}
                      onChange={(n) => quantity(l.id, n)}
                    />
                    <div className="text-right">
                      <p aria-live="polite" className="text-[23px] font-medium">
                        {money(l.totalMinor)}
                      </p>
                      {l.quantity > 1 && (
                        <p className="mt-1 text-sm text-espresso/70">
                          {money(l.unitMinor)} / kom.
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    className="col-span-2 flex min-h-11 items-center gap-2 text-sm sm:col-start-2 sm:col-span-1"
                    onClick={() => onSave(l.product.parentId ?? l.id)}
                  >
                    <Heart
                      size={18}
                      fill={
                        saved.includes(l.product.parentId ?? l.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                    {saved.includes(l.product.parentId ?? l.id)
                      ? "Sačuvano u listi želja"
                      : "Sačuvaj za kasnije"}
                  </button>
                </article>
              ))}
            </div>
            <details className="mt-6 border-b border-sand py-3">
              <summary className="min-h-11 cursor-pointer py-3 text-base">
                Imate promo kod?
              </summary>
              <p className="mb-3 text-sm leading-relaxed">
                Provera važenja koda dostupna je u originalnoj prodavnici. U
                ovom prikazu nema obračuna popusta.
              </p>
              <form
                className="flex flex-wrap gap-3 pb-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setCouponMessage(
                    "Kod nije primenjen. Potvrda važenja zahteva povezivanje sa prodavnicom.",
                  );
                }}
              >
                <label className="flex-1 text-sm">
                  Promo kod
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="mt-2 h-12 w-full border border-sand bg-porcelain px-3"
                  />
                </label>
                <button className="self-end min-h-12 border border-espresso px-5">
                  Proveri kod
                </button>
              </form>
              <p role="status" className="pb-3 text-sm">
                {couponMessage}
              </p>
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
        <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-sand bg-porcelain px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden">
          <div className="text-sm">
            Međuzbir
            <p className="text-lg font-medium">
              {money(summary.subtotalMinor)}
            </p>
          </div>
          <a
            href={rules.checkoutPath}
            onClick={proceed}
            className="flex min-h-12 items-center gap-2 bg-espresso px-4 text-sm text-ivory"
          >
            Na kupovinu <ArrowRight size={17} />
          </a>
        </div>
      )}
    </div>
  );
}
