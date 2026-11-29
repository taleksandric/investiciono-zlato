import { ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { products } from "../../data/products";
import { url } from "../../data/navigation";
export function MiniCart({
  cart,
  setQuantity,
  onExplore,
}: {
  cart: Record<string, number>;
  setQuantity: (id: string, n: number) => void;
  onExplore: () => void;
}) {
  const entries = products.filter((p) => cart[p.id] > 0);
  return (
    <>
      <p className="mb-5 text-sm text-espresso/65">
        Demonstraciona korpa · bez naplate
      </p>
      {entries.length ? (
        <>
          {entries.map((p) => (
            <div key={p.id} className="flex gap-5 border-b border-gold/25 py-6">
              <img
                src={p.image}
                alt={p.name}
                width="90"
                height="100"
                className="h-25 w-22 object-contain"
              />
              <div className="flex-1">
                <a href={p.href} className="text-lg">
                  {p.name}
                </a>
                <p className="mt-2 text-sm text-espresso/60">Cena na upit</p>
                <div className="mt-4 flex items-center gap-3">
                  <button
                    className="icon-button border border-gold/20"
                    onClick={() => setQuantity(p.id, cart[p.id] - 1)}
                    aria-label={`Smanji količinu: ${p.name}`}
                  >
                    <Minus size={15} />
                  </button>
                  <span className="min-w-5 text-center" aria-label="Količina">
                    {cart[p.id]}
                  </span>
                  <button
                    className="icon-button border border-gold/20"
                    disabled={cart[p.id] >= 99}
                    onClick={() => setQuantity(p.id, cart[p.id] + 1)}
                    aria-label={`Povećaj količinu: ${p.name}`}
                  >
                    <Plus size={15} />
                  </button>
                  <button
                    className="icon-button ml-auto"
                    aria-label={`Ukloni: ${p.name}`}
                    onClick={() => setQuantity(p.id, 0)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <p className="my-7 text-sm leading-relaxed">
            Ovaj izbor služi za pregled interakcija. Za aktuelne cene i kupovinu
            kontaktirajte Zlatni Standard.
          </p>
          <a
            className="bg-espresso px-6 py-4 text-center text-ivory hover:bg-vault"
            href={url("/contact")}
          >
            Kontaktirajte nas
          </a>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
          <ShoppingBag size={44} strokeWidth={1} className="mb-7 text-gold" />
          <h3 className="font-editorial text-4xl">Vaš izbor tek počinje.</h3>
          <p className="mt-4 max-w-xs text-espresso/65">
            Istražite plemenite metale i pronađite nešto vredno čuvanja.
          </p>
          <button
            onClick={onExplore}
            className="mt-8 bg-espresso px-7 py-4 text-ivory"
          >
            Istražite proizvode
          </button>
        </div>
      )}
    </>
  );
}
