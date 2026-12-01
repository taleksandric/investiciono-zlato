import { formatPrice, type Product } from "../../data/products";
import {
  pureGoldWeight,
  pricePerPureGram,
} from "../../utils/productPricing.mjs";
export function ProductComparison({
  products,
  onRemove,
}: {
  products: Product[];
  onRemove: (id: string) => void;
}) {
  return (
    <>
      <p className="mb-5 text-xs text-espresso/65">
        Poređenje proizvoda prema sačuvanim kataloškim cenama.
      </p>
      {products.length === 0 ? (
        <p>Nema proizvoda za poređenje.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Poređenje proizvoda</caption>
            <thead>
              <tr>
                <th className="p-3">Osobine</th>
                {products.map((p) => (
                  <th key={p.id} className="min-w-48 p-3 font-normal">
                    <img
                      src={p.image}
                      alt=""
                      width={100}
                      height={100}
                      className="mb-3 h-24 w-24 object-contain"
                    />
                    <a href={p.href}>{p.name}</a>
                    <button
                      onClick={() => onRemove(p.id)}
                      className="mt-2 block min-h-11 text-xs underline"
                    >
                      Ukloni {p.name}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                "Proizvođač",
                "Bruto masa",
                "Čisto zlato",
                "Finoća",
                "Prodajna cena",
                "Otkupna cena",
                "Cena / g čistog zlata",
                "Dostupnost u snimku",
              ].map((label, i) => (
                <tr key={label} className="border-t border-gold/20">
                  <th className="p-3 font-normal">{label}</th>
                  {products.map((p) => (
                    <td key={p.id} className="p-3">
                      {
                        [
                          p.manufacturer,
                          p.weight,
                          `${pureGoldWeight(p)?.toLocaleString("sr-Latn-RS", { maximumFractionDigits: 5 })} g`,
                          `${((p.purity ?? 0) * 1000).toLocaleString("sr-Latn-RS")}/1000`,
                          formatPrice(p.price),
                          p.buybackPrice ? formatPrice(p.buybackPrice) : "—",
                          pricePerPureGram(p)
                            ? formatPrice(pricePerPureGram(p)!)
                            : "—",
                          p.availability,
                        ][i]
                      }
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
