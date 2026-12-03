import {
  CheckoutHeader,
  PurchaseFooter,
} from "./components/checkout/PurchaseChrome";
import { purchaseRules } from "./data/purchase/rules.mjs";
import { emptyCheckout, createDemoOrder } from "./utils/purchaseJourney.mjs";
import type { DemoOrder } from "./data/purchase/types";
import { ProductReviewDrawer } from "./components/product/ProductReviewDrawer";
import { productDetails, detailFor } from "./data/product/details";
import type { PurchaseMode } from "./data/product/types";
import { purchaseSummary } from "./utils/productPurchase.mjs";
import { categories, commerceProducts, cartProducts } from "./data/categories";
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

const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const CheckoutSuccessPage = lazy(() => import("./pages/CheckoutSuccessPage"));
const purchasePaths: string[] = [
  purchaseRules.cartPath,
  purchaseRules.checkoutPath,
  purchaseRules.successPath,
];
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const FullscreenGallery = lazy(() =>
  import("./components/product/ProductImageGallery").then((m) => ({
    default: m.ProductImageGallery,
  })),
);
const HomePage = lazy(() => import("./pages/HomePage"));
function validCartLine(id: string, n: number) {
  const p = cartProducts.find((item) => item.id === id);
  if (!p || !Number.isInteger(n) || n < 0 || n > Math.min(99, p.stock ?? 99))
    return false;
  if (n === 0) return true;
  const audited = detailFor(p.parentId ?? p.id);
  return audited
    ? purchaseSummary(p, audited, p.purchaseMode ?? "stock", n).eligible
    : p.available !== false;
}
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
              ([id, n]) => typeof n === "number" && validCartLine(id, n),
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
  const isCart = path === purchaseRules.cartPath;
  const isCheckout = path === purchaseRules.checkoutPath;
  const isSuccess = path === purchaseRules.successPath;
  const transactionLayout = isCheckout || isSuccess;
  const [checkoutForm, setCheckoutForm] = useState(emptyCheckout);
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const orderLock = useRef(false);
  const navigate = (destination: string) => {
    history.pushState({}, "", destination);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };
  const category = categories.find((c) => c.path === path);
  const browsing = useCategoryBrowsing();
  const detail = productDetails.find((p) => p.path === path);
  const detailProduct = commerceProducts.find((p) => p.id === detail?.id);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [cartReview, setCartReview] = useState(false);
  useEffect(() => setGalleryIndex(0), [path]);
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
          categories.some((c) => c.path === u.pathname) ||
          productDetails.some((p) => p.path === u.pathname) ||
          purchasePaths.includes(u.pathname) ||
          u.pathname === "/"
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
  const quantity = (id: string, n: number) => {
    if (!validCartLine(id, n)) return;
    setCart((c) => ({ ...c, [id]: n }));
  };
  const add = (p: Product, n: number) => {
    if (
      !Number.isInteger(n) ||
      n < 1 ||
      !validCartLine(p.id, (cart[p.id] ?? 0) + n)
    )
      return;
    quantity(p.id, (cart[p.id] ?? 0) + n);
    setCartReview(false);
    setNotice(`${p.name} — dodato u korpu.`);
    setOverlay("cart");
  };
  const purchase = (
    p: Product,
    mode: PurchaseMode,
    n: number,
    buyNow: boolean,
  ) => {
    if (Date.now() < submitLock.current) return;
    const audited = detailFor(p.id);
    if (!audited) return;
    const id = mode === "stock" ? p.id : `${p.id}::${mode}`;
    const result = purchaseSummary(p, audited, mode, n, cart[id] ?? 0);
    if (!result.eligible) {
      setNotice(result.error);
      return;
    }
    submitLock.current = Date.now() + 700;
    setCart((c) =>
      purchaseSummary(p, audited, mode, n, c[id] ?? 0).eligible
        ? { ...c, [id]: (c[id] ?? 0) + n }
        : c,
    );
    setCartReview(false);
    setNotice(`${p.name} · ${result.option?.label} — dodato u korpu.`);
    if (buyNow) navigate(purchaseRules.checkoutPath);
    else setOverlay("cart");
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
  const confirmOrder = async () => {
    if (orderLock.current) return;
    orderLock.current = true;
    try {
      const snapshot = await createDemoOrder(
        cartProducts,
        productDetails,
        cart,
        checkoutForm,
      );
      setOrder(snapshot);
      setCart({});
      setCheckoutForm(emptyCheckout());
      navigate(purchaseRules.successPath);
    } finally {
      orderLock.current = false;
    }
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
      {transactionLayout ? (
        <CheckoutHeader />
      ) : (
        <Header
          solid={!!category || !!detail || isCart}
          onObstructed={setObstructed}
          cart={cart}
          cartReview={cartReview}
          quantity={quantity}
          overlay={overlay}
          setOverlay={setOverlay}
          commerceContent={
            overlay === "review" && detail ? (
              <ProductReviewDrawer key={detail.id} name={detail.name} />
            ) : overlay === "gallery" && detail && detailProduct ? (
              <Suspense fallback={<p>Učitavanje galerije…</p>}>
                <FullscreenGallery
                  fullscreen
                  product={detailProduct}
                  detail={detail}
                  index={galleryIndex}
                  onIndex={setGalleryIndex}
                  saved={saved.includes(detailProduct.id)}
                  compared={compared.includes(detailProduct.id)}
                  onSave={() => save(detailProduct.id)}
                  onCompare={() => compare(detailProduct.id)}
                />
              </Suspense>
            ) : overlay === "filters" && category ? (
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
                  cart={cart}
                  onPurchase={(mode, n) => purchase(selected, mode, n, false)}
                />
              </div>
            ) : (
              <ProductComparison
                products={commerceProducts.filter((p) =>
                  compared.includes(p.id),
                )}
                onRemove={compare}
              />
            )
          }
        />
      )}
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
          {isCart ? (
            <CartPage
              cart={cart}
              quantity={quantity}
              saved={saved}
              onSave={save}
            />
          ) : isCheckout ? (
            <CheckoutPage
              cart={cart}
              form={checkoutForm}
              setForm={setCheckoutForm}
              onConfirm={confirmOrder}
            />
          ) : isSuccess ? (
            <CheckoutSuccessPage order={order} />
          ) : detail && detailProduct ? (
            <ProductPage
              key={detail.id}
              commerce={commerce}
              onReview={() => setOverlay("review")}
              product={detailProduct}
              detail={detail}
              cart={cart}
              saved={saved.includes(detail.id)}
              compared={compared.includes(detail.id)}
              onSave={() => save(detail.id)}
              onCompare={() => compare(detail.id)}
              onPurchase={purchase}
              galleryIndex={galleryIndex}
              onGalleryIndex={setGalleryIndex}
              onFullscreen={() => setOverlay("gallery")}
              obstructed={obstructed || !!overlay}
              related={commerceProducts
                .filter(
                  (p) =>
                    p.manufacturer === detailProduct.manufacturer &&
                    p.category === detailProduct.category &&
                    p.grams &&
                    !p.name.includes("x") &&
                    !p.name.includes("×"),
                )
                .filter(
                  (p, i, rows) =>
                    rows.findIndex((other) => other.grams === p.grams) === i,
                )
                .sort((a, b) => (a.grams ?? 0) - (b.grams ?? 0))}
            />
          ) : category ? (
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
      {transactionLayout ? <PurchaseFooter /> : <NewsletterFooter />}
    </>
  );
}
