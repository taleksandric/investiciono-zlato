import { FrequentlyAskedQuestions } from "./components/home/FrequentlyAskedQuestions";
import { StoreLocator } from "./components/home/StoreLocator";
import { InvestmentJournal } from "./components/home/InvestmentJournal";
import { PrivateClientService } from "./components/home/PrivateClientService";
import { ConsultationDrawer } from "./components/consultation/ConsultationDrawer";
import { GoldThroughTheAges } from "./components/home/GoldThroughTheAges";
import { Manufacturers } from "./components/home/Manufacturers";
import { WhyInvestInGold } from "./components/home/WhyInvestInGold";
import { InvestmentBuilder } from "./components/home/InvestmentBuilder";
import { CustomizeInvestmentDrawer } from "./components/investment/CustomizeInvestmentDrawer";
import { useInvestmentPlan } from "./hooks/useInvestmentPlan";
import { mergeCombination } from "./utils/investmentCalculator.mjs";
import { useRef, useState } from "react";
import { Header, type Overlay } from "./components/layout/Header";
import { CinematicHeroSlider } from "./components/home/CinematicHeroSlider";
import { ExploreCollections } from "./components/home/ExploreCollections";
import { TrustHeritage } from "./components/home/TrustHeritage";
import { slides } from "./data/slides";
import { Bestsellers } from "./components/home/Bestsellers";
import { QuickBuyDrawer } from "./components/products/QuickBuyDrawer";
import { ProductComparison } from "./components/products/ProductComparison";
import { products, type Product } from "./data/products";
import { validQuantity } from "./utils/productPricing.mjs";
export function App() {
  const plan = useInvestmentPlan();
  const submitLock = useRef(0);
  const [quickReturn, setQuickReturn] = useState(false);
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
    setNotice(`${p.name} — dodato u korpu.`);
    setOverlay("cart");
  };
  const addCombination = () => {
    if (Date.now() < submitLock.current) return;
    const result = mergeCombination(
      products,
      cart,
      plan.selection,
      plan.budget,
      plan.summary.totalMinor,
    );
    if (result.error) {
      plan.setError(result.error);
      return;
    }
    submitLock.current = Date.now() + 800;
    setCart(result.cart!);
    plan.setError("");
    setNotice("Cela kombinacija je dodata u korpu.");
    setOverlay("cart");
  };
  const builderQuick = (p: Product) => {
    setSelected(p);
    setQuickReturn(true);
    setOverlay("quick");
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
          overlay === "consultation" ? (
            <ConsultationDrawer />
          ) : overlay === "customize" ? (
            <CustomizeInvestmentDrawer
              plan={plan}
              onQuick={builderQuick}
              onAdd={addCombination}
            />
          ) : overlay === "quick" && selected ? (
            <div className="flex min-h-0 flex-1 flex-col">
              {quickReturn && (
                <button
                  className="mb-3 min-h-11 text-left text-sm underline"
                  onClick={() => setOverlay("customize")}
                >
                  ← Nazad na kombinaciju
                </button>
              )}
              <QuickBuyDrawer
                key={selected.id}
                product={selected}
                saved={saved.includes(selected.id)}
                compared={compared.includes(selected.id)}
                onSave={() => save(selected.id)}
                onCompare={() => compare(selected.id)}
                onAdd={(n) => add(selected, n)}
              />
            </div>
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
        <ExploreCollections />
        <TrustHeritage />
        <Bestsellers
          saved={saved}
          compared={compared}
          onSave={save}
          onCompare={compare}
          onQuick={(p) => {
            setSelected(p);
            setQuickReturn(false);
            setOverlay("quick");
          }}
          onAdd={add}
          onComparison={() => setOverlay("compare")}
        />
        <InvestmentBuilder
          plan={plan}
          onQuick={builderQuick}
          onCustomize={() => setOverlay("customize")}
          onAdd={addCombination}
        />
        <WhyInvestInGold />
        <Manufacturers />
        <GoldThroughTheAges />
        <PrivateClientService
          onConsultation={() => setOverlay("consultation")}
        />
        <InvestmentJournal />
        <StoreLocator />
      <FrequentlyAskedQuestions />
      </main>
      <footer className="flex flex-wrap justify-between gap-3 bg-ivory px-6 pb-6 text-xs text-espresso/60 md:px-12 xl:px-20">
        <span>© Zlatni Standard</span>
      </footer>
    </>
  );
}
