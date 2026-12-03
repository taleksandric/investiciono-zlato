import { ProductPhotograph } from "../products/ProductPhotograph";
import { Eye, ShoppingBag, Info } from "lucide-react";
import { ProductPrice } from "../products/ProductPrice";
import {
  ProductActions,
  type ProductActionsProps,
} from "../products/ProductActions";
import { formatPrice } from "../../data/products";
export function InvestmentProductRow(
  props: ProductActionsProps & { onQuick: () => void; onAdd: () => void },
) {
  const p = props.product;
  return (
    <article className="mx-auto grid max-w-[1600px] grid-cols-[110px_minmax(0,1fr)] items-center gap-4 bg-porcelain p-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6 sm:p-5 lg:grid-cols-[170px_minmax(0,1fr)_180px_210px] xl:grid-cols-[190px_minmax(0,1fr)_210px_230px]">
      <ProductPhotograph product={p} compact />
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[.08em] text-espresso/65">
          {p.manufacturer}
        </p>
        <h2 className="mt-2 text-base leading-snug sm:text-xl">
          <a href={p.href}>{p.name}</a>
        </h2>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div>
            <dt className="text-xs text-espresso/60">Gramaža</dt>
            <dd>{p.weight}</dd>
          </div>
          {p.purity && (
            <div>
              <dt className="text-xs text-espresso/60">Finoća</dt>
              <dd>{(p.purity * 1000).toLocaleString("sr-Latn-RS")}</dd>
            </div>
          )}
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-espresso/65">
          {p.availability}
        </p>
      </div>
      <div className="col-span-2 border-t border-gold/15 pt-4 lg:col-span-1 lg:border-l lg:border-t-0 lg:py-3 lg:pl-5">
        <ProductPrice product={p} />
        {p.buybackPrice && (
          <p className="mt-2 text-sm text-espresso/65">
            Otkup: {formatPrice(p.buybackPrice)}
          </p>
        )}
      </div>
      <div className="col-span-2 min-w-0 lg:col-span-1">
        {p.available ? (
          <button
            onClick={props.onAdd}
            className="flex min-h-12 w-full items-center justify-center gap-2 bg-espresso px-3 text-sm text-ivory transition-colors hover:bg-vault"
          >
            <ShoppingBag size={19} />
            Dodaj u korpu
          </button>
        ) : (
          <button
            onClick={props.onQuick}
            className="flex min-h-12 items-center justify-center border border-gold/30 px-3 text-sm"
          >
            <Info size={18} className="mr-2" /> Opcije kupovine
          </button>
        )}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
          <button
            onClick={props.onQuick}
            className="flex min-h-11 items-center gap-2 text-sm hover:text-gold"
          >
            <Eye size={18} />
            Brzi pregled
          </button>
          <div className="flex shrink-0">
            <ProductActions {...props} />
          </div>
        </div>
      </div>
    </article>
  );
}
