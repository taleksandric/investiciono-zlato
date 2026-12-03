import { cartProducts } from "../../data/categories";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Minus, Plus, Trash2 } from "lucide-react";
import { products, formatPrice, priceSnapshotDate } from "../../data/products";
import { url } from "../../data/navigation";
import { unitPrice } from "../../utils/productPricing.mjs";
import { cartSubtotal } from "../../utils/cart.mjs";
export function MiniCart({
  cart,
  setQuantity,
  initialStage = "cart",
}: {
  cart: Record<string, number>;
  initialStage?: "cart" | "review" | "checkout";
  setQuantity: (id: string, n: number) => void;
}) {
  const [stage, setStage] = useState<"cart" | "review" | "checkout">(
    initialStage,
  );
  const entries = cartProducts.filter((p) => cart[p.id] > 0);
  const subtotal = cartSubtotal(cartProducts, cart);
  return (
    <>
      {entries.length === 0 ? (
        <>
          <p className="mb-6 text-base text-espresso/70">
            Vaša korpa je trenutno prazna.
          </p>
          <a
            href={url("/zlatne-plocice.html")}
            className="group relative mb-7 block h-36 overflow-hidden bg-espresso text-ivory"
          >
            <img
              src="/images/hero/first-desktop-v2.webp"
              width="800"
              height="450"
              alt=""
              className="h-full w-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-vault/90 via-vault/40 to-transparent" />
            <div className="absolute inset-y-0 left-5 flex flex-col justify-center">
              <span className="text-[11px] tracking-[.15em] text-sand">
                VAŠA PRVA INVESTICIJA
              </span>
              <span className="mt-2 font-editorial text-3xl">
                Vrednost u malom.
              </span>
              <span className="mt-3 flex items-center gap-3 text-sm">
                Istražite pločice
                <ArrowRight size={15} />
              </span>
            </div>
          </a>
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-[28px]">Iz naše kolekcije</h3>
            <span className="text-xs text-espresso/55">Predlog za vas</span>
          </div>
          {products.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 border-b border-gold/15 py-4"
            >
              <a
                href={p.href}
                aria-label={p.name}
                className="shrink-0 bg-white"
              >
                <img
                  src={p.image}
                  width="74"
                  height="84"
                  alt=""
                  className="h-21 w-[74px] object-contain"
                />
              </a>
              <div className="min-w-0 flex-1">
                <a
                  href={p.href}
                  className="text-[15px] leading-snug hover:underline"
                >
                  {p.name}
                </a>
                <p className="mt-2 text-sm font-medium">
                  {formatPrice(p.price)}
                </p>
              </div>
              <button
                className="icon-button border border-gold/30"
                aria-label={`Dodaj u korpu: ${p.name}`}
                disabled={p.available === false}
                onClick={() => setQuantity(p.id, 1)}
              >
                <Plus size={17} strokeWidth={1.3} />
              </button>
            </div>
          ))}
          <a
            href={url("/zlatne-poluge.html")}
            className="editorial-link mb-5 mt-6 flex min-h-11 items-center justify-between text-base"
          >
            Istražite ponudu zlata
            <ArrowUpRight size={17} />
          </a>
          <a
            href={url("/investiciono-srebro.html")}
            className="editorial-link mb-6 text-sm"
          >
            Pogledajte ponudu srebra
          </a>
        </>
      ) : (
        <>
          {stage === "checkout" ? (
            <div
              className="mb-6 border-l-2 border-gold bg-ivory p-5"
              role="status"
            >
              <h3 className="font-editorial text-3xl">Pregled kupovine</h3>
              <p className="mt-3 text-sm leading-relaxed">
                Porudžbina nije poslata i naplata nije omogućena. Za kupovinu i
                važeće cene kontaktirajte naš tim.
              </p>
              <a
                href={url("/contact")}
                className="editorial-link mt-4 inline-block text-sm"
              >
                Kontaktirajte Zlatni Standard
              </a>
              <button
                onClick={() => setStage("cart")}
                className="mt-4 block min-h-11 text-sm underline underline-offset-4"
              >
                Nazad na korpu
              </button>
            </div>
          ) : (
            stage === "review" && (
              <p role="status" className="mb-4 text-sm text-espresso/70">
                Pregled korpe · proverite proizvode i količine.
              </p>
            )
          )}
          <div>
            {entries.map((p) => (
              <div
                key={p.id}
                className="flex gap-4 border-b border-gold/20 py-5"
              >
                <a href={p.href} className="shrink-0 self-start bg-white">
                  <img
                    src={p.image}
                    alt={p.name}
                    width="86"
                    height="110"
                    className="h-28 w-[86px] object-contain"
                  />
                </a>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2">
                    <a className="flex-1 text-base leading-snug" href={p.href}>
                      {p.name}
                    </a>
                    <button
                      className="flex h-11 w-11 shrink-0 items-center justify-center text-espresso/55 hover:text-espresso"
                      aria-label={`Ukloni: ${p.name}`}
                      onClick={() => {
                        setQuantity(p.id, 0);
                        setStage("cart");
                      }}
                    >
                      <Trash2 size={16} strokeWidth={1.4} />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-espresso/60">
                    {p.purchaseMode === "advance"
                      ? "Avansna cena"
                      : "Lager cena"}{" "}
                    · {p.weight} · {formatPrice(unitPrice(p, cart[p.id]))} /
                    kom.
                    <span className="mt-1 block text-xs">
                      Snimak: {p.snapshotDate ?? priceSnapshotDate}
                    </span>
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center border border-gold/30">
                      <button
                        className="icon-button"
                        aria-label={`Smanji količinu: ${p.name}`}
                        onClick={() => {
                          setQuantity(p.id, cart[p.id] - 1);
                          setStage("cart");
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <span
                        className="min-w-6 text-center text-sm"
                        aria-label="Količina"
                      >
                        {cart[p.id]}
                      </span>
                      <button
                        className="icon-button"
                        disabled={cart[p.id] >= 99}
                        aria-label={`Povećaj količinu: ${p.name}`}
                        onClick={() => setQuantity(p.id, cart[p.id] + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-sm font-medium tabular-nums">
                      {formatPrice(unitPrice(p, cart[p.id]) * cart[p.id])}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-10">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-base">Međuzbir</span>
              <span
                className="text-xl tabular-nums"
                data-testid="cart-subtotal"
              >
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mb-6 text-xs leading-relaxed text-espresso/60">
              Troškovi isporuke nisu uključeni. Cene su snimak kataloga.
            </p>
            <button
              onClick={() => setStage("checkout")}
              className="group flex min-h-14 w-full items-center justify-between bg-espresso px-6 py-4 text-ivory transition-colors hover:bg-vault"
            >
              Nastavite na kupovinu
              <ArrowRight size={18} strokeWidth={1.4} />
            </button>
            <button
              onClick={() => setStage("review")}
              className="mt-3 min-h-11 w-full text-center text-sm underline decoration-gold underline-offset-4"
            >
              Pregledajte korpu
            </button>
          </div>
        </>
      )}
      <div className="mt-auto border-t border-gold/20 pt-5 text-xs leading-relaxed text-espresso/60">
        <p className="text-sm text-espresso/80">
          Podrška pri izboru · Beograd, Novi Sad i Niš
        </p>
        <p className="mt-2">
          Cene iz kataloga:{" "}
          {entries.length
            ? [
                ...new Set(
                  entries.map((p) => p.snapshotDate ?? priceSnapshotDate),
                ),
              ].join(" / ")
            : priceSnapshotDate}{" "}
          · bez naplate
        </p>
      </div>
    </>
  );
}
