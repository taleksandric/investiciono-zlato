import {
  ProductPhotograph,
  type ProductPhotographData,
} from "./ProductPhotograph";
import { Eye, ShoppingBag, Info } from "lucide-react";
import { ProductPrice } from "./ProductPrice";
import { ProductActions, type ProductActionsProps } from "./ProductActions";

/** One gallery card for homepage and category listings. Mobile (<sm) is a compact two-column variant. */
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
    <article className="group relative flex h-full min-w-0 flex-col bg-porcelain">
      <div className="relative">
        <ProductPhotograph product={p} />
        {/* Mobile: quick view and comparison sit in the photograph corner instead of a bottom row. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between sm:hidden [&>button]:pointer-events-auto">
          <button
            onClick={props.onQuick}
            aria-label={`Brzi pregled: ${p.name}`}
            title="Brzi pregled"
            className="icon-button text-espresso transition-colors hover:text-gold"
          >
            <Eye size={19} strokeWidth={1.4} />
          </button>
          <ProductActions {...props} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="mb-1 truncate text-[10px] uppercase tracking-[.08em] text-espresso/65 sm:mb-2 sm:text-xs">
          {p.manufacturer}
        </p>
        <h3 className="mb-1.5 line-clamp-3 min-h-[3lh] break-words text-[15px] leading-tight sm:mb-4 sm:text-lg sm:leading-snug">
          <a href={p.href} title={p.name} className="hover:underline">
            {p.name}
          </a>
        </h3>
        <p className="mb-3 truncate text-[11px] leading-snug text-espresso/65 sm:mb-5 sm:text-sm sm:leading-relaxed">
          {p.weight}
          {p.purity != null && (
            <>
              {" · "}
              <span className="max-sm:sr-only">Finoća </span>
              {(p.purity * 1000).toLocaleString("sr-Latn-RS")}/1000
            </>
          )}
        </p>
        <div className="mt-auto">
          <div className="mb-2.5 sm:mb-0">
            <ProductPrice product={p} listing />
          </div>
          <p className="my-3 hidden min-h-9 text-xs leading-relaxed text-espresso/65 sm:block">
            {p.availability}
          </p>
          <button
            onClick={p.available === false ? props.onQuick : props.onAdd}
            className="flex min-h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap bg-espresso px-1.5 text-xs text-ivory transition-colors hover:bg-vault motion-reduce:transition-none sm:min-h-12 sm:gap-2 sm:px-2 sm:text-sm"
          >
            {p.available === false ? (
              <Info size={16} className="shrink-0" />
            ) : (
              <ShoppingBag size={16} className="shrink-0" />
            )}
            {p.available === false ? "Opcije kupovine" : "Dodaj u korpu"}
          </button>
          <div className="mt-2 hidden flex-wrap items-center justify-between gap-x-1 sm:flex">
            <button
              onClick={props.onQuick}
              className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-gold"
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
