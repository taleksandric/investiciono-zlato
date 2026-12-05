import { detailFor } from "../../data/product/details";
import type { PurchaseMode } from "../../data/product/types";
import {
  purchaseSummary,
  purchaseLineId,
} from "../../utils/productPurchase.mjs";
import { PurchaseOptionSelector } from "../product/PurchaseOptionSelector";
import { useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { formatPrice, priceSnapshotDate } from "../../data/products";
import { unitPrice } from "../../utils/productPricing.mjs";
import { ProductGallery } from "./ProductGallery";
import { ProductSpecifications } from "./ProductSpecifications";
import { ProductPrice } from "./ProductPrice";
import { QuantitySelector } from "./QuantitySelector";
import { ProductActions, type ProductActionsProps } from "./ProductActions";
export function QuickBuyDrawer(
  props: ProductActionsProps & {
    onAdd: (quantity: number) => void;
    onPurchase?: (mode: PurchaseMode, quantity: number) => void;
    cart?: Record<string, number>;
  },
) {
  const [quantity, setQuantity] = useState(1);
  const p = props.product;
  const detail = detailFor(p.id);
  const [mode, setMode] = useState<PurchaseMode | null>(
    detail?.defaultMode ?? null,
  );
  const existing = mode ? (props.cart?.[purchaseLineId(p.id, mode)] ?? 0) : 0;
  const purchase = detail
    ? purchaseSummary(p, detail, mode, quantity, existing)
    : null;
  const priced = purchase?.option
    ? { ...p, price: purchase.option.price, tiers: purchase.option.tiers }
    : p;
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6">
        <ProductGallery product={p} />
        <div className="quick-reveal">
          <p className="mt-5 text-xs uppercase tracking-widest text-espresso/65">
            {p.manufacturer}
          </p>
          <div className="my-2 flex items-start justify-between gap-3">
            <h3 className="font-editorial text-[32px] leading-tight">
              {p.name}
            </h3>
            <div className="flex">
              <ProductActions {...props} />
            </div>
          </div>
          {detail && (
            <div className="my-5">
              <PurchaseOptionSelector
                detail={detail}
                mode={mode}
                onChange={setMode}
              />
            </div>
          )}
          {(!detail || mode) && (
            <ProductPrice product={priced} quantity={quantity} />
          )}
          {detail && mode === "advance" && (
            <div
              className="my-4 bg-sand/15 p-4 text-sm leading-relaxed [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: detail.conditionsHtml }}
            />
          )}
          {p.buybackPrice && (
            <p className="mt-2 text-sm">
              Otkupna cena iz snimka: {formatPrice(p.buybackPrice)}
            </p>
          )}
          <p className="my-3 text-xs text-espresso/65">
            {p.availability} · snimak kataloga
          </p>
          <p className="mt-5 text-sm leading-relaxed">{p.description}</p>
          <ProductSpecifications product={p} />
          <details className="border-y border-gold/20 py-4 text-sm">
            <summary className="cursor-pointer py-1">
              Dodatne informacije
            </summary>
            <p className="mt-3 break-words text-xs leading-relaxed">
              SKU: {p.sku}
              <br />
              Proizvođač: {p.manufacturer}
              <br />
              Lager cena iz kataloga: {p.snapshotDate ?? priceSnapshotDate}.
              {detail
                ? "Kupovne opcije i uslovi prikazani su iz istog snimka kataloga."
                : "Avansne opcije i raspoloživost proverite na originalnom sajtu."}
            </p>
            {p.tiers?.map((t) => (
              <p key={t.min}>
                {t.min}+ kom: {formatPrice(t.price)}
              </p>
            ))}
          </details>
          <a
            href={p.href}
            className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm underline decoration-gold underline-offset-4"
          >
            Pogledajte sve detalje proizvoda
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <div className="shrink-0 border-t border-gold/25 bg-porcelain pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mb-3 flex items-baseline justify-between text-sm">
          <span>Ukupno · {quantity} kom.</span>
          <strong className="text-xl tabular-nums" aria-live="polite">
            {purchase
              ? purchase.totalMinor === null
                ? "—"
                : formatPrice(purchase.totalMinor / 100)
              : formatPrice(unitPrice(p, quantity) * quantity)}
          </strong>
        </div>
        {purchase && !purchase.eligible && (
          <p className="mb-3 text-sm" role="status">
            {purchase.error}
          </p>
        )}
        <div className="flex flex-wrap gap-3 [&>div:first-child]:h-12 [&>div:first-child]:border-espresso/25 [&_input]:h-full">
          <QuantitySelector
            value={quantity}
            onChange={setQuantity}
            max={purchase ? Math.max(1, purchase.max - existing) : p.stock}
          />
          <button
            disabled={purchase ? !purchase.eligible : p.available === false}
            onClick={() =>
              detail && mode && props.onPurchase
                ? props.onPurchase(mode, quantity)
                : props.onAdd(quantity)
            }
            className="flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap bg-espresso px-3 text-sm text-ivory transition-colors hover:bg-vault"
          >
            <ShoppingBag size={18} className="shrink-0" />
            Dodaj u korpu
          </button>
        </div>
      </div>
    </div>
  );
}
