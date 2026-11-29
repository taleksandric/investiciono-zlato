import { useState } from "react";
import { Header, type Overlay } from "./components/layout/Header";
import { CinematicHeroSlider } from "./components/home/CinematicHeroSlider";
import { HomepageIntroduction } from "./components/home/HomepageIntroduction";
import { ExploreCollections } from "./components/home/ExploreCollections";
import { TrustHeritage } from "./components/home/TrustHeritage";
import { slides } from "./data/slides";
import { Bestsellers } from "./components/home/Bestsellers";
import { QuickBuyDrawer } from "./components/products/QuickBuyDrawer";
import { ProductComparison } from "./components/products/ProductComparison";
import { products, type Product } from "./data/products";
import { validQuantity } from "./utils/productPricing.mjs";
export function App() {
  const [obstructed, setObstructed] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [saved, setSaved] = useState<string[]>([]),
    [compared, setCompared] = useState<string[]>([]),
    [notice, setNotice] = useState("");
  const quantity = (id: string, n: number) =>
    setCart((c) => ({
      ...c,
      [id]:
        n <= 0 ? 0 : validQuantity(n, products.find((p) => p.id === id)?.stock),
    }));
  const add = (p: Product, n: number) => {
    quantity(p.id, (cart[p.id] ?? 0) + n);
    setNotice(`${p.name} — dodato u demo korpu.`);
    setOverlay("cart");
  };
  const save = (id: string) => {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    setNotice(
      saved.includes(id)
        ? "Uklonjeno iz liste želja."
        : "Sačuvano u listi želja.",
    );
  };
  const compare = (id: string) => {
    setCompared((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
    );
    setNotice(
      compared.includes(id)
        ? "Uklonjeno iz poređenja."
        : "Dodato za poređenje.",
    );
  };
  return (
    <>
      <Header
        onObstructed={setObstructed}
        cart={cart}
        quantity={quantity}
        overlay={overlay}
        setOverlay={setOverlay}
        commerceContent={
          overlay === "quick" && selected ? (
            <QuickBuyDrawer
              key={selected.id}
              product={selected}
              saved={saved.includes(selected.id)}
              compared={compared.includes(selected.id)}
              onSave={() => save(selected.id)}
              onCompare={() => compare(selected.id)}
              onAdd={(n) => add(selected, n)}
            />
          ) : (
            <ProductComparison
              products={products.filter((p) => compared.includes(p.id))}
              onRemove={compare}
            />
          )
        }
      />
      <div role="status" className="sr-only">
        {notice}
      </div>
      <main id="main">
        <CinematicHeroSlider slides={slides} obstructed={obstructed} />
        <HomepageIntroduction />
        <ExploreCollections />
        <TrustHeritage />
        <Bestsellers
          saved={saved}
          compared={compared}
          onSave={save}
          onCompare={compare}
          onQuick={(p) => {
            setSelected(p);
            setOverlay("quick");
          }}
          onAdd={add}
          onComparison={() => setOverlay("compare")}
        />
      </main>
      <footer className="flex flex-wrap justify-between gap-3 bg-ivory px-6 pb-6 text-xs text-espresso/60 md:px-12 xl:px-20">
        <span>© Zlatni Standard</span>
        <span>Interaktivni dizajn prototip · kupovina nije omogućena</span>
      </footer>
    </>
  );
}
