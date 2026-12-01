import { Eye, ShoppingBag } from "lucide-react";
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
    <article className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 border border-gold/15 bg-porcelain p-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[120px_minmax(0,1fr)_190px_220px] lg:p-6 xl:grid-cols-[140px_minmax(0,1fr)_220px_240px]">
      <a href={p.href} className="block bg-ivory/35 p-2">
        <img
          src={p.listingImage ?? p.image}
          alt={p.name}
          width={140}
          height={160}
          loading="lazy"
          className="h-36 w-full object-contain mix-blend-multiply"
        />
      </a>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[.08em] text-espresso/65">
          {p.manufacturer}
        </p>
        <h2 className="mt-2 font-editorial text-[23px] leading-tight sm:text-[28px]">
          <a href={p.href}>{p.name}</a>
        </h2>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
      <div className="col-span-2 border-t border-gold/15 pt-4 lg:col-span-1 lg:border-0 lg:pt-0">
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
          <a
            href={p.href}
            className="flex min-h-12 items-center justify-center border border-gold/30 px-3 text-sm"
          >
            Proverite dostupnost
          </a>
        )}
        <div className="mt-2 flex items-center justify-between gap-1">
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
