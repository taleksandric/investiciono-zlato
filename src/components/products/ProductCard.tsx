import {
  ProductPhotograph,
  type ProductPhotographData,
} from "./ProductPhotograph";
import { Eye, ShoppingBag, Info } from "lucide-react";
import { ProductPrice } from "./ProductPrice";
import { ProductActions, type ProductActionsProps } from "./ProductActions";

/** One gallery card for homepage and category listings. */
export function ProductCard(
  props: ProductActionsProps & {
    onQuick: () => void;
    onAdd: () => void;
    listing?: boolean;
    scene?: ProductPhotographData;
  },
) {
  const p = props.product;
  return (
    <article className="group flex h-full min-w-0 flex-col bg-porcelain">
      <ProductPhotograph product={p} />
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="mb-2 text-[11px] uppercase tracking-[.08em] text-espresso/65 sm:text-xs">
          {p.manufacturer}
        </p>
        <h3 className="mb-4 min-h-14 break-words text-base leading-snug sm:text-lg">
          <a href={p.href} className="hover:underline">
            {p.name}
          </a>
        </h3>
        <p className="mb-5 text-xs leading-relaxed text-espresso/65 sm:text-sm">
          {p.weight}
          {p.purity != null && (
            <> · Finoća {(p.purity * 1000).toLocaleString("sr-Latn-RS")}/1000</>
          )}
        </p>
        <div className="mt-auto">
          <ProductPrice product={p} />
          <p className="my-3 min-h-9 text-xs leading-relaxed text-espresso/65">
            {p.availability}
          </p>
          <button
            onClick={p.available === false ? props.onQuick : props.onAdd}
            className="flex min-h-12 w-full items-center justify-center gap-2 bg-espresso px-2 text-[13px] text-ivory transition-colors hover:bg-vault motion-reduce:transition-none sm:text-sm"
          >
            {p.available === false ? (
              <Info size={17} className="shrink-0" />
            ) : (
              <ShoppingBag size={17} className="shrink-0" />
            )}
            {p.available === false ? "Opcije kupovine" : "Dodaj u korpu"}
          </button>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1">
            <button
              onClick={props.onQuick}
              className="inline-flex min-h-11 items-center gap-2 text-xs hover:text-gold sm:text-sm"
            >
              <Eye size={18} strokeWidth={1.4} className="shrink-0" />
              Brzi pregled
            </button>
            <div className="ml-auto flex shrink-0 items-center">
              <ProductActions {...props} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
