import { ArrowRight, Info, ShoppingBag } from "lucide-react";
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
  return (
    <div
      data-pdp-purchase
      className="min-w-0 bg-porcelain px-5 pb-7 pt-1 sm:px-8 lg:px-9 xl:px-12 xl:pb-9"
    >
      <div className="mb-4 mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="inline-flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${product.available ? "bg-[#2F7854]" : "bg-gold"}`}
          />
          {product.available
            ? "Lager dostupan u snimku"
            : "Proverite opcije kupovine"}
        </span>
        <span className="text-espresso/65">
          Snimak kataloga: {detail.snapshotDate}
        </span>
      </div>
      <PurchaseOptionSelector detail={detail} mode={mode} onChange={onMode} />
      {detail.modes.some((m) => m.id === "advance") && (
        <div className="mt-3 flex gap-3 bg-sand/15 p-3 text-sm leading-relaxed">
          <Info size={21} className="mt-0.5 shrink-0 text-gold" />
          <div>
            <div
              className="[&_a]:underline [&_a]:underline-offset-2"
              dangerouslySetInnerHTML={{ __html: detail.conditionsHtml }}
            />
            {mode === "advance" && (
              <p className="mt-3 font-medium" role="status">
                {summary.option?.blockedReason}
              </p>
            )}
          </div>
        </div>
      )}
      <div className="my-4 grid grid-cols-2 gap-4 border-b border-sand/60 pb-3">
        <div>
          <p className="mb-1 text-sm text-espresso/70">
            Cena po gramu bruto mase
          </p>
          <p className="font-editorial text-[27px] font-semibold">
            {summary.unitMinor !== null && product.grams
              ? formatPrice(summary.unitMinor / 100 / product.grams)
              : "—"}
          </p>
        </div>
        {detail.buybackPrice !== null && (
          <div className="border-l border-sand/60 pl-4">
            <p className="mb-1 text-sm text-espresso/70">
              Indikativna otkupna cena
            </p>
            <p className="font-editorial text-[27px] font-semibold">
              {formatPrice(detail.buybackPrice)}
            </p>
            <a
              href="tel:+381637709128"
              className="mt-2 inline-flex min-h-11 items-center text-xs underline decoration-gold underline-offset-4"
            >
              Proverite uslove otkupa →
            </a>
          </div>
        )}
      </div>
      {related.length > 1 && (
        <nav aria-label="Dostupne gramaže" className="mb-4">
          <p className="mb-2 text-sm text-espresso/70">Dostupne gramaže</p>
          <div className="flex flex-wrap gap-2">
            {related.map((p) => (
              <a
                key={p.id}
                href={p.href}
                aria-current={p.id === product.id ? "page" : undefined}
                className={`inline-flex min-h-11 items-center border px-3 text-sm ${p.id === product.id ? "border-espresso bg-espresso text-ivory" : "border-sand/60 hover:border-gold"}`}
              >
                {p.weight}
              </a>
            ))}
          </div>
        </nav>
      )}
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
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 text-sm">Količina</p>
          <QuantitySelector
            value={quantity}
            max={Math.max(1, summary.max - existing)}
            onChange={onQuantity}
          />
        </div>
        <div>
          <p className="text-sm text-espresso/70">Ukupna cena</p>
          <p
            aria-live="polite"
            className="font-editorial text-[34px] font-semibold sm:text-[40px]"
          >
            {summary.totalMinor === null
              ? "—"
              : formatPrice(summary.totalMinor / 100)}
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-espresso/60">
        Troškovi isporuke nisu uključeni. Najviše 99 komada po stavci u
        prototipu.
      </p>
      {!summary.eligible && (
        <p className="mt-3 text-sm leading-relaxed" role="status">
          {summary.error}
        </p>
      )}
      <div ref={buttonsRef} className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          disabled={!summary.eligible}
          onClick={() => onPurchase(false)}
          className="flex min-h-14 items-center justify-center gap-3 bg-espresso px-4 text-base text-ivory hover:bg-vault disabled:opacity-40"
        >
          <ShoppingBag size={22} />
          Dodaj u korpu
        </button>
        <button
          disabled={!summary.eligible}
          onClick={() => onPurchase(true)}
          className="flex min-h-14 items-center justify-center gap-3 border border-espresso px-4 text-base hover:bg-sand/20 disabled:opacity-40"
        >
          Kupi odmah <ArrowRight size={21} />
        </button>
      </div>
      <p className="mt-4 text-xs text-espresso/55">
        SKU: {summary.option?.sku ?? product.sku}
      </p>
    </div>
  );
}
