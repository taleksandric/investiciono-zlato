import { categories, commerceProducts } from "./data/categories";
import { useCategoryBrowsing } from "./hooks/useCategoryBrowsing";
import { CategoryFilterDrawer } from "./components/category/CategoryFilters";
import { NewsletterFooter } from "./components/footer/NewsletterFooter";
import { ConsultationDrawer } from "./components/consultation/ConsultationDrawer";
import { CustomizeInvestmentDrawer } from "./components/investment/CustomizeInvestmentDrawer";
import { useInvestmentPlan } from "./hooks/useInvestmentPlan";
import { mergeCombination } from "./utils/investmentCalculator.mjs";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Header, type Overlay } from "./components/layout/Header";
import { QuickBuyDrawer } from "./components/products/QuickBuyDrawer";
import { ProductComparison } from "./components/products/ProductComparison";
import { products, type Product } from "./data/products";
import { validQuantity } from "./utils/productPricing.mjs";
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
function readCommerce<T>(key: string, fallback: T): T {
  try {
    const data = JSON.parse(sessionStorage.getItem("zs-" + key) ?? "null");
    if (Array.isArray(fallback))
      return (
        Array.isArray(data)
          ? data.filter(
              (x) =>
                typeof x === "string" &&
                commerceProducts.some((p) => p.id === x),
            )
          : fallback
      ) as T;
    return (
      data && typeof data === "object" && !Array.isArray(data)
        ? Object.fromEntries(
            Object.entries(data).filter(
              ([id, n]) =>
                commerceProducts.some((p) => p.id === id) &&
                typeof n === "number" &&
                n >= 0 &&
                n <= 99,
            ),
          )
        : fallback
    ) as T;
  } catch {
    return fallback;
  }
}
export function App() {
  const plan = useInvestmentPlan();
  const [path, setPath] = useState(location.pathname);
  const category = categories.find((c) => c.path === path);
  const browsing = useCategoryBrowsing();
  useEffect(() => {
    const pop = () => {
      setPath(location.pathname);
      setOverlay(null);
      requestAnimationFrame(() =>
        window.scrollTo(0, history.state?.scrollY ?? 0),
      );
    };
    const click = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.download) return;
      const u = new URL(a.href);
      if (
        ![location.origin, "https://investiciono-zlato.rs"].includes(
          u.origin,
        ) ||
        !(
          categories.some((c) => c.path === u.pathname) || u.pathname === "/"
        ) ||
        u.hash
      )
        return;
      e.preventDefault();
      history.replaceState({ ...history.state, scrollY: window.scrollY }, "");
      history.pushState({}, "", u.pathname + u.search);
      setPath(u.pathname);
      setOverlay(null);
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", pop);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("popstate", pop);
      document.removeEventListener("click", click);
    };
  }, []);
  const submitLock = useRef(0);
  const [quickReturn, setQuickReturn] = useState(false);
  const [obstructed, setObstructed] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>(() =>
    readCommerce("cart", {}),
  );
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [saved, setSaved] = useState<string[]>(() => readCommerce("saved", [])),
    [compared, setCompared] = useState<string[]>(() =>
      readCommerce("compared", []),
    ),
    [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      sessionStorage.setItem("zs-cart", JSON.stringify(cart));
      sessionStorage.setItem("zs-saved", JSON.stringify(saved));
      sessionStorage.setItem("zs-compared", JSON.stringify(compared));
    } catch {
      /* Storage may be disabled; in-memory behavior remains. */
    }
  }, [cart, saved, compared]);
  const quantity = (id: string, n: number) =>
    setCart((c) => ({
      ...c,
      [id]:
        n <= 0
          ? 0
          : validQuantity(n, commerceProducts.find((p) => p.id === id)?.stock),
    }));
  const add = (p: Product, n: number) => {
    if (p.available === false || !Number.isFinite(n) || n < 1) return;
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
  const commerce = {
    saved,
    compared,
    onSave: save,
    onCompare: compare,
    onAdd: add,
    onQuick: (p: Product) => {
      setSelected(p);
      setQuickReturn(false);
      setOverlay("quick");
    },
    onComparison: () => setOverlay("compare"),
  };
  return (
    <>
      <Header
        solid={!!category}
        onObstructed={setObstructed}
        cart={cart}
        quantity={quantity}
        overlay={overlay}
        setOverlay={setOverlay}
        commerceContent={
          overlay === "filters" && category ? (
            <CategoryFilterDrawer
              products={category.products}
              state={browsing.state}
              update={browsing.update}
              close={() => setOverlay(null)}
            />
          ) : overlay === "consultation" ? (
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
              products={commerceProducts.filter((p) => compared.includes(p.id))}
              onRemove={compare}
            />
          )
        }
      />
      <div role="status" className="sr-only">
        {notice}
      </div>
      <main id="main">
        <Suspense
          fallback={
            <div
              className="min-h-screen bg-ivory"
              aria-label="Učitavanje stranice"
            />
          }
        >
          {category ? (
            <CategoryPage
              category={category}
              products={category.products}
              state={browsing.state}
              update={browsing.update}
              onFilters={() => setOverlay("filters")}
              {...commerce}
            />
          ) : (
            <HomePage
              {...commerce}
              obstructed={obstructed}
              plan={plan}
              builderQuick={builderQuick}
              addCombination={addCombination}
              onCustomize={() => setOverlay("customize")}
              onConsultation={() => setOverlay("consultation")}
            />
          )}
        </Suspense>
      </main>
      <NewsletterFooter />
    </>
  );
}
