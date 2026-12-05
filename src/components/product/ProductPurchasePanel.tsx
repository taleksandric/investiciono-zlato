import {
  ArrowRight,
  ShoppingBag,
  Truck,
  Plus,
  CreditCard,
  Scale,
} from "lucide-react";
import { useState, type RefObject } from "react";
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
  const [needMode, setNeedMode] = useState(false);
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
        <p className="mb-2 text-sm text-espresso/85">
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
          <p className="mt-2 text-sm text-espresso/85">
            {formatPrice(summary.unitMinor / 100)} po komadu
          </p>
        )}
      </div>
      <PurchaseOptionSelector
        compact
        detail={detail}
        mode={mode}
        onChange={(m) => {
          setNeedMode(false);
          onMode(m);
        }}
      />
      {needMode && !mode && (
        <p role="status" className="mt-2 text-sm text-espresso">
          Izaberite lager ili avansnu cenu da biste dodali proizvod u korpu.
        </p>
      )}
      {!!summary.option?.tiers.length && (
        <div className="mb-5 text-sm">
          <p className="mb-2">Cena po količini</p>
          {summary.option.tiers.map((t: { min: number; price: number }) => (
            <p
              key={t.min}
              className={`flex justify-between py-2 ${quantity + existing >= t.min ? "font-medium" : "text-espresso/85"}`}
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
        className="mt-5 grid grid-cols-[124px_minmax(0,1fr)] items-end gap-3 sm:grid-cols-[140px_minmax(0,1fr)]"
      >
        <div className="[&>div]:flex [&>div]:h-14 [&>div]:w-full [&>div]:justify-between [&>div]:border-espresso/25 [&_input]:h-full">
          <p className="mb-2 text-sm text-espresso/85">Količina</p>
          <QuantitySelector
            value={quantity}
            max={Math.max(1, summary.max - existing)}
            onChange={onQuantity}
          />
        </div>
        <button
          disabled={mode !== null && !summary.eligible}
          onClick={() => {
            if (!mode) {
              setNeedMode(true);
              buttonsRef.current?.parentElement
                ?.querySelector<HTMLInputElement>('input[type="radio"]')
                ?.focus();
            } else onPurchase(false);
          }}
          className="flex h-14 min-w-0 items-center justify-center gap-2 whitespace-nowrap bg-espresso px-3 text-[15px] text-ivory transition-colors max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-sm sm:text-base hover:bg-vault disabled:cursor-not-allowed disabled:bg-sand disabled:text-espresso"
        >
          <ShoppingBag size={20} className="shrink-0" />
          Dodaj u korpu
        </button>
        <button
          disabled={!summary.eligible}
          onClick={() => onPurchase(true)}
          className="col-span-2 flex min-h-11 items-center justify-center gap-3 px-4 text-sm underline decoration-sand underline-offset-4 hover:decoration-espresso disabled:cursor-not-allowed disabled:text-espresso/65"
        >
          Kupi odmah <ArrowRight size={21} />
        </button>
      </div>
      <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-espresso/80">
        <Truck size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
        Cena proizvoda ne obuhvata dostavu.
      </p>
      {related.length > 1 && (
        <nav
          aria-label="Dostupne gramaže"
          className="mt-7 grid grid-cols-5 gap-2 sm:flex sm:flex-wrap"
        >
          <span className="col-span-full mb-1 w-full text-sm font-medium">
            Izaberite gramažu
          </span>
          {related.map((p) => (
            <a
              key={p.id}
              href={p.href}
              aria-current={p.id === product.id ? "page" : undefined}
              className={`inline-flex min-h-12 min-w-0 items-center justify-center whitespace-nowrap border px-1 text-sm sm:min-w-16 sm:px-4 sm:text-base transition-colors ${p.id === product.id ? "border-espresso bg-espresso font-medium text-ivory" : "border-espresso/25 text-espresso hover:border-espresso"}`}
            >
              {p.weight}
            </a>
          ))}
        </nav>
      )}
      <div className="mt-7 space-y-3 text-sm">
        {detail.modes.some((m) => m.id === "advance") && (
          <details
            key={mode === "advance" ? "advance" : "other"}
            open={mode === "advance"}
            className="group border border-espresso/20 px-4 sm:px-5"
          >
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 text-base font-medium [&::-webkit-details-marker]:hidden">
              <CreditCard size={21} strokeWidth={1.5} aria-hidden="true" />
              Uslovi avansne kupovine
              <Plus
                size={18}
                className="ml-auto shrink-0 transition-transform group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <div
              className="border-t border-sand/50 py-5 text-[15px] text-espresso/85 leading-[1.85] [&_a]:underline [&_a]:underline-offset-4"
              dangerouslySetInnerHTML={{ __html: detail.conditionsHtml }}
            />
          </details>
        )}
        <details className="group border border-espresso/20 px-4 sm:px-5">
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 text-base font-medium [&::-webkit-details-marker]:hidden">
            <Scale size={21} strokeWidth={1.5} aria-hidden="true" />
            Cena po gramu i otkup
            <Plus
              size={18}
              className="ml-auto shrink-0 transition-transform group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <dl className="space-y-4 border-t border-sand/50 py-5 text-[15px] text-espresso/85">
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
      <p className="mt-4 text-xs leading-relaxed text-espresso/65">
        Šifra proizvoda: {summary.option?.sku ?? product.sku}
      </p>
    </div>
  );
}
