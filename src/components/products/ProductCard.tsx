import { Eye, ShoppingBag } from "lucide-react";
import { formatPrice } from "../../data/products";
import { ProductPrice } from "./ProductPrice";
import { ProductActions, type ProductActionsProps } from "./ProductActions";
export function ProductCard(
  props: ProductActionsProps & {
    onQuick: () => void;
    onAdd: () => void;
    listing?: boolean;
  },
) {
  const p = props.product;
  return (
    <article className="group flex h-full min-w-0 flex-col bg-porcelain">
      <a
        href={p.href}
        aria-label={p.name}
        className={
          props.listing
            ? "relative block aspect-square overflow-hidden bg-ivory/40 p-3 sm:aspect-auto sm:h-[280px] sm:p-6"
            : "relative block aspect-[5/4] overflow-hidden bg-ivory/40 p-9"
        }
      >
        <img
          src={props.listing ? (p.listingImage ?? p.image) : p.image}
          alt={p.name}
          width={400}
          height={400}
          loading="lazy"
          className={`h-full w-full object-contain mix-blend-multiply transition duration-700 motion-reduce:transition-none ${p.images?.length ? "group-hover:opacity-0" : "group-hover:scale-[1.025]"}`}
        />
        {p.images?.[1] && (
          <img
            src={p.images[1]}
            alt=""
            width={400}
            height={400}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain p-9 opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none"
          />
        )}
      </a>
      <div
        className={
          props.listing
            ? "flex flex-1 flex-col p-3 sm:p-5"
            : "flex flex-1 flex-col p-5"
        }
      >
        <p className="mb-2 text-[11px] uppercase tracking-[.12em] text-espresso/65">
          {p.manufacturer}
        </p>
        <h3
          className={
            props.listing
              ? "min-h-14 break-words text-base leading-snug sm:text-lg"
              : "min-h-14 text-lg leading-snug"
          }
        >
          <a href={p.href} className="hover:underline">
            {p.name}
          </a>
        </h3>
        <p className="mb-5 text-sm text-espresso/65">
          {p.weight} · Finoća{" "}
          {((p.purity ?? 0) * 1000).toLocaleString("sr-Latn-RS")}/1000
        </p>
        <div className="mt-auto">
          <ProductPrice product={p} compact={props.listing} />
          {props.listing && p.buybackPrice && (
            <p className="mt-2 text-sm text-espresso/65">
              Otkup: {formatPrice(p.buybackPrice)}
            </p>
          )}
          <p className="my-3 min-h-9 text-xs leading-relaxed text-espresso/65">
            {p.availability}
          </p>
          <button
            disabled={p.available === false}
            onClick={props.onAdd}
            className="flex min-h-12 w-full items-center justify-center gap-2 bg-espresso px-3 text-sm text-ivory transition-colors hover:bg-vault"
          >
            <ShoppingBag size={17} />
            {p.available === false ? "Na upit / avansno" : "Dodaj u korpu"}
          </button>
          <div
            className={
              props.listing
                ? "mt-2 flex flex-wrap items-center justify-between"
                : "mt-2 flex items-center justify-between"
            }
          >
            <button
              onClick={props.onQuick}
              className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-gold"
            >
              <Eye size={18} strokeWidth={1.4} />
              Brzi pregled
            </button>
            <div className="flex">
              <ProductActions {...props} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
