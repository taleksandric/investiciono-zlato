import { Eye, ShoppingBag, Info } from "lucide-react";
import { galleryTitle, galleryAvailability } from "../../utils/productDisplay";
import { unitPrice } from "../../utils/productPricing.mjs";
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
  if (props.listing)
    return (
      <article className="group flex h-full min-w-0 flex-col">
        <div className="relative overflow-hidden bg-ivory">
          <a
            href={p.href}
            aria-label={p.name}
            className="block h-[260px] px-2 pb-12 pt-12 sm:h-[340px] sm:pl-2 sm:pr-12 sm:pb-12 sm:pt-4 2xl:px-5"
          >
            <img
              src={p.listingImage ?? p.image}
              alt={p.name}
              width={400}
              height={400}
              loading="lazy"
              className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </a>
          <div className="absolute right-1 top-1 flex bg-ivory/90 [&_svg]:h-5 [&_svg]:w-5 sm:right-2 sm:top-2 sm:flex-col 2xl:flex-row sm:[&_svg]:h-[22px] sm:[&_svg]:w-[22px]">
            <ProductActions {...props} />
          </div>
          <button
            onClick={props.onQuick}
            className="absolute inset-x-0 bottom-0 flex min-h-11 items-center justify-center gap-2 bg-sand/15 text-sm text-espresso transition-[transform,opacity,background-color] duration-300 hover:bg-sand/35 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-80 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transform-none motion-reduce:transition-none sm:text-base"
          >
            <Eye size={19} strokeWidth={1.5} /> Brzi pregled
          </button>
        </div>
        <div className="flex flex-1 flex-col pt-3 sm:pt-4">
          <p className="mb-1 text-[11px] uppercase tracking-[.08em] text-espresso/65 sm:text-xs">
            {p.manufacturer}
          </p>
          <h3 className="mb-3 font-editorial text-lg leading-tight sm:text-2xl">
            <a href={p.href} title={p.name} className="hover:underline">
              {galleryTitle(p)}
            </a>
          </h3>
          <div className="mt-auto">
            <p className="whitespace-nowrap text-xl font-medium tabular-nums sm:text-[28px]">
              {formatPrice(unitPrice(p, 1))}
            </p>
            <p className="mb-3 mt-1 flex min-h-6 items-center gap-1.5 text-xs text-espresso/75 sm:text-sm">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${p.available === true ? "bg-[#68734f]" : "bg-gold"}`}
              />
              {galleryAvailability(p)}
            </p>
            <button
              onClick={p.available === false ? props.onQuick : props.onAdd}
              className={`flex min-h-12 w-full items-center justify-center gap-1.5 px-1 text-[13px] transition-colors motion-reduce:transition-none sm:gap-2 sm:px-3 sm:text-base ${p.available === false ? "border border-espresso/35 text-espresso hover:bg-sand/20" : "bg-espresso text-ivory hover:bg-vault"}`}
            >
              {p.available === false ? (
                <Info size={18} className="shrink-0" />
              ) : (
                <ShoppingBag size={18} className="shrink-0" />
              )}
              {p.available === false ? "Opcije kupovine" : "Dodaj u korpu"}
            </button>
          </div>
        </div>
      </article>
    );
  return (
    <article className="group flex h-full min-w-0 flex-col bg-porcelain">
      <a
        href={p.href}
        aria-label={p.name}
        className={
          props.listing
            ? "relative block h-[190px] overflow-hidden bg-ivory/40 p-3 sm:h-[280px] sm:p-6"
            : "relative block aspect-[5/4] overflow-hidden bg-ivory/40 p-9"
        }
      >
        <img
          src={props.listing ? (p.listingImage ?? p.image) : p.image}
          alt={p.name}
          width={400}
          height={400}
          loading="lazy"
          className={`h-full w-full object-contain mix-blend-multiply transition duration-700 motion-reduce:transition-none ${p.images?.[1] ? "group-hover:opacity-0" : "group-hover:scale-[1.025]"}`}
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
            ? "flex flex-1 flex-col p-2 sm:p-5"
            : "flex flex-1 flex-col p-5"
        }
      >
        <p className="mb-2 text-xs uppercase tracking-[.08em] text-espresso/65">
          {p.manufacturer}
        </p>
        <h3
          className={
            props.listing
              ? "min-h-[84px] break-words text-base leading-snug sm:min-h-14 sm:text-lg"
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
            {p.available === false ? (
              "Na upit / avansno"
            ) : props.listing ? (
              <>
                <span className="sm:hidden">
                  Dodaj<span className="sr-only"> u korpu</span>
                </span>
                <span className="hidden sm:inline">Dodaj u korpu</span>
              </>
            ) : (
              "Dodaj u korpu"
            )}
          </button>
          <div
            className={
              props.listing
                ? "mt-2 flex items-center justify-between border-t border-gold/15 pt-1"
                : "mt-2 flex items-center justify-between"
            }
          >
            <button
              onClick={props.onQuick}
              aria-label="Brzi pregled"
              title="Brzi pregled"
              className={
                props.listing
                  ? "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm hover:text-gold"
                  : "inline-flex min-h-11 items-center gap-2 text-sm hover:text-gold"
              }
            >
              <Eye size={18} strokeWidth={1.4} />
              <span className={props.listing ? "sr-only sm:not-sr-only" : ""}>
                Brzi pregled
              </span>
            </button>
            <div className="flex shrink-0 items-center justify-center">
              <ProductActions {...props} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
