import { ArrowRight, ShoppingBag } from "lucide-react";
import type { RefObject } from "react";
import type { Product } from "../../data/products";
import { formatPrice } from "../../data/products";
import type { ProductDetail, PurchaseMode } from "../../data/product/types";
import { purchaseSummary } from "../../utils/productPurchase.mjs";
import { QuantitySelector } from "../products/QuantitySelector";
import { PurchaseOptionSelector } from "./PurchaseOptionSelector";
export function ProductPurchasePanel({
  product,
  detail,
  mode,
  onMode,
  quantity,
  onQuantity,
  existing,
  onPurchase,
  buttonsRef,
  related,
}: {
  product: Product;
  detail: ProductDetail;
  mode: PurchaseMode | null;
  onMode: (m: PurchaseMode) => void;
  quantity: number;
  onQuantity: (q: number) => void;
  existing: number;
  onPurchase: (buyNow: boolean) => void;
  buttonsRef: RefObject<HTMLDivElement | null>;
  related: Product[];
}) {
  const summary = purchaseSummary(product, detail, mode, quantity, existing);
  const displayedOption =
    summary.option ??
    detail.modes.find((m) => m.id === "stock") ??
    detail.modes[0];
  return (
    <div data-pdp-purchase className="min-w-0 px-5 pb-6 pt-1 sm:px-8 lg:px-0">
      <div className="mb-5 mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="inline-flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${product.available ? "bg-[#2F7854]" : "bg-gold"}`}
          />
          {product.available
            ? "Lager dostupan u snimku"
            : "Proverite opcije kupovine"}
        </span>
      </div>
      <div className="mb-6">
        <p className="mb-2 text-sm text-espresso/60">
          {displayedOption?.label} ·{" "}
          {mode && quantity > 1 ? `ukupno za ${quantity} komada` : "po komadu"}
        </p>
        <p
          aria-live="polite"
          className="text-[38px] leading-none font-medium tracking-tight sm:text-[44px]"
        >
          {summary.totalMinor !== null
            ? formatPrice(summary.totalMinor / 100)
            : displayedOption
              ? formatPrice(displayedOption.price)
              : "Cena nije dostupna"}
        </p>
        {quantity > 1 && summary.unitMinor !== null && (
          <p className="mt-2 text-sm text-espresso/65">
            {formatPrice(summary.unitMinor / 100)} po komadu
          </p>
        )}
        <p className="mt-3 text-xs text-espresso/55">
          Snimak kataloga: {detail.snapshotDate}
        </p>
      </div>
      <PurchaseOptionSelector
        compact
        detail={detail}
        mode={mode}
        onChange={onMode}
      />
      {!!summary.option?.tiers.length && (
        <div className="mb-5 text-sm">
          <p className="mb-2">Cena po količini</p>
          {summary.option.tiers.map((t: { min: number; price: number }) => (
            <p
              key={t.min}
              className={`flex justify-between py-2 ${quantity + existing >= t.min ? "font-medium" : "text-espresso/65"}`}
            >
              {t.min}+ komada <span>{formatPrice(t.price)} / kom.</span>
            </p>
          ))}
        </div>
      )}
      {!summary.eligible && mode && (
        <p className="mt-3 text-sm leading-relaxed" role="status">
          {summary.error}
        </p>
      )}
      <div
        ref={buttonsRef}
        className="mt-5 grid grid-cols-[140px_1fr] items-end gap-3"
      >
        <div className="[&_input]:h-14">
          <p className="mb-2 text-sm text-espresso/65">Količina</p>
          <QuantitySelector
            value={quantity}
            max={Math.max(1, summary.max - existing)}
            onChange={onQuantity}
          />
        </div>
        <button
          disabled={!summary.eligible}
          onClick={() => onPurchase(false)}
          className="flex min-h-14 items-center justify-center gap-2 bg-espresso px-3 text-sm sm:text-base text-ivory hover:bg-vault disabled:opacity-40"
        >
          <ShoppingBag size={22} />
          Dodaj u korpu
        </button>
        <button
          disabled={!summary.eligible}
          onClick={() => onPurchase(true)}
          className="col-span-2 flex min-h-11 items-center justify-center gap-3 px-4 text-sm underline decoration-sand underline-offset-4 hover:decoration-espresso disabled:opacity-40"
        >
          Kupi odmah <ArrowRight size={21} />
        </button>
      </div>
      <p className="mt-2 text-xs text-espresso/55">
        Troškovi isporuke nisu uključeni.
      </p>
      {related.length > 1 && (
        <nav
          aria-label="Dostupne gramaže"
          className="mt-5 flex flex-wrap items-center gap-x-4"
        >
          <span className="text-sm text-espresso/60">Druge gramaže</span>
          {related.map((p) => (
            <a
              key={p.id}
              href={p.href}
              aria-current={p.id === product.id ? "page" : undefined}
              className={`inline-flex min-h-11 items-center text-sm ${p.id === product.id ? "font-medium underline decoration-gold underline-offset-8" : "text-espresso/65 hover:text-espresso"}`}
            >
              {p.weight}
            </a>
          ))}
        </nav>
      )}
      <div className="mt-3 border-t border-sand/50 text-sm">
        {detail.modes.some((m) => m.id === "advance") && (
          <details
            key={mode === "advance" ? "advance" : "other"}
            open={mode === "advance"}
            className="border-b border-sand/50 py-3"
          >
            <summary className="cursor-pointer py-1">
              Uslovi avansne kupovine
            </summary>
            <div
              className="pt-3 text-espresso/70 leading-relaxed [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: detail.conditionsHtml }}
            />
          </details>
        )}
        <details className="border-b border-sand/50 py-3">
          <summary className="cursor-pointer py-1">
            Cena po gramu i otkup
          </summary>
          <dl className="space-y-3 py-3 text-espresso/70">
            <div className="flex flex-wrap justify-between gap-2">
              <dt>Cena po gramu bruto mase</dt>
              <dd>
                {summary.unitMinor !== null && product.grams
                  ? formatPrice(summary.unitMinor / 100 / product.grams)
                  : "Izaberite cenu"}
              </dd>
            </div>
            {detail.buybackPrice !== null && (
              <div className="flex flex-wrap justify-between gap-2">
                <dt>Indikativna otkupna cena</dt>
                <dd>{formatPrice(detail.buybackPrice)}</dd>
              </div>
            )}
          </dl>
          <a
            href="tel:+381637709128"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            Proverite uslove otkupa →
          </a>
        </details>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-espresso/50">
        SKU: {summary.option?.sku ?? product.sku} · Najviše 99 komada po stavci
        u prototipu.
      </p>
    </div>
  );
}
