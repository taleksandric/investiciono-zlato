import { useState } from "react";
import { Search } from "lucide-react";
import { products } from "../../data/products";
import { goldCategories, url } from "../../data/navigation";
const normalize = (s: string) =>
  s
    .toLocaleLowerCase("sr-Latn")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export function SearchOverlay({ onAdd }: { onAdd: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const matches = products.filter((p) =>
    normalize(p.name).includes(normalize(query)),
  );
  const categories = goldCategories.filter((c) =>
    normalize(c.label).includes(normalize(query)),
  );
  return (
    <>
      <label htmlFor="search" className="mb-3 text-sm">
        Šta želite da pronađete?
      </label>
      <div className="flex items-center gap-3 border-b border-espresso pb-3">
        <Search size={21} />
        <input
          autoFocus
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Zlatne pločice, dukati, srebro…"
          className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none"
        />
      </div>
      <div className="my-7 flex flex-wrap gap-3">
        {categories.map((c) => (
          <a
            key={c.label}
            href={url(c.href)}
            className="border border-gold/30 px-3 py-2 text-sm hover:bg-ivory"
          >
            {c.label}
          </a>
        ))}
      </div>
      <p className="mb-3 text-sm text-espresso/65" aria-live="polite">
        {query
          ? `${matches.length} rezultata u izboru proizvoda`
          : "Izdvojeni proizvodi"}
      </p>
      {matches.map((p) => (
        <div
          key={p.id}
          className="flex items-center gap-4 border-b border-gold/20 py-5"
        >
          <a href={p.href} className="shrink-0">
            <img
              src={p.image}
              width="80"
              height="80"
              alt=""
              className="h-20 w-20 object-contain"
            />
          </a>
          <div>
            <a className="text-lg hover:underline" href={p.href}>
              {p.name}
            </a>
            <p className="mt-1 text-sm text-espresso/60">
              Aktuelna cena na sajtu
            </p>
            <button
              onClick={() => onAdd(p.id)}
              className="mt-3 border-b border-gold text-sm"
            >
              Dodaj u demo korpu
            </button>
          </div>
        </div>
      ))}
      {!matches.length && (
        <p className="py-8">
          Nema rezultata u ovom izboru. Pokušajte „zlato“, „srebrna“ ili
          „dukat“.
        </p>
      )}
      <p className="mt-8 text-xs leading-relaxed text-espresso/60">
        Pretraga prikazuje lokalni izbor proizvoda. Poručivanje nije omogućeno u
        prototipu.
      </p>
    </>
  );
}
