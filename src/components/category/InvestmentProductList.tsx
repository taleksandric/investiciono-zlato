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
    <article className="grid grid-cols-[90px_minmax(0,1fr)] items-center gap-4 border-b border-gold/20 bg-porcelain p-4 md:grid-cols-[100px_minmax(180px,1.5fr)_1fr_1.2fr_1fr] md:gap-6 md:p-6">
      <a href={p.href}>
        <img
          src={p.image}
          alt={p.name}
          width={120}
          height={140}
          loading="lazy"
          className="h-32 w-full object-contain mix-blend-multiply"
        />
      </a>
      <div>
        <p className="text-sm text-espresso/65">{p.manufacturer}</p>
        <h2 className="mt-1 font-editorial text-2xl leading-tight">
          <a href={p.href}>{p.name}</a>
        </h2>
        <p className="mt-2 text-sm">{p.availability}</p>
      </div>
      <dl className="text-sm leading-relaxed">
        <dt>Gramaža / finoća</dt>
        <dd className="text-base">
          {p.weight} /{" "}
          {p.purity ? (p.purity * 1000).toLocaleString("sr-Latn-RS") : "—"}
        </dd>
      </dl>
      <div>
        <ProductPrice product={p} />
        {p.buybackPrice && (
          <p className="mt-2 text-sm">Otkup: {formatPrice(p.buybackPrice)}</p>
        )}
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-2 md:col-span-1">
        <button
          onClick={props.onQuick}
          className="flex min-h-11 items-center gap-2 text-sm"
        >
          <Eye size={20} />
          Brzi pregled
        </button>
        {p.available ? (
          <button
            onClick={props.onAdd}
            className="flex min-h-12 items-center gap-2 bg-espresso px-4 text-sm text-ivory"
          >
            <ShoppingBag size={20} />
            Dodaj u korpu
          </button>
        ) : (
          <a href={p.href} className="min-h-11 py-3 text-sm underline">
            Proverite dostupnost
          </a>
        )}
        <ProductActions {...props} />
      </div>
    </article>
  );
}
