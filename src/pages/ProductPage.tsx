import { useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Gem,
  PackageCheck,
  Phone,
  ShoppingBag,
} from "lucide-react";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import type { ProductDetail, PurchaseMode } from "../data/product/types";
import { purchaseLineId, purchaseSummary } from "../utils/productPurchase.mjs";
import { ProductImageGallery } from "../components/product/ProductImageGallery";
import { ProductPurchasePanel } from "../components/product/ProductPurchasePanel";
import { revealProduct } from "../animations/productDetail";
import { ProductContent } from "../components/product/ProductContent";
import type { CommerceProps } from "./CategoryPage";
type Props = {
  commerce: CommerceProps;
  onReview: () => void;
  product: Product;
  detail: ProductDetail;
  related: Product[];
  cart: Record<string, number>;
  compared: boolean;
  onCompare: () => void;
  onPurchase: (
    p: Product,
    mode: PurchaseMode,
    quantity: number,
    buyNow: boolean,
  ) => void;
  galleryIndex: number;
  onGalleryIndex: (i: number) => void;
  onFullscreen: () => void;
  obstructed: boolean;
};
export default function ProductPage(props: Props) {
  const { product, detail } = props;
  const [mode, setMode] = useState<PurchaseMode | null>(detail.defaultMode);
  const [quantity, setQuantity] = useState(1);
  const [past, setPast] = useState(false),
    [footerVisible, setFooterVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null),
    buttons = useRef<HTMLDivElement>(null);
  const existing = mode
    ? (props.cart[purchaseLineId(product.id, mode)] ?? 0)
    : 0;
  const summary = purchaseSummary(product, detail, mode, quantity, existing);
  /** Same default as the purchase panel: stock price is shown before a mode is chosen. */
  const stickyOption =
    summary.option ??
    detail.modes.find((m) => m.id === "stock") ??
    detail.modes[0];
  useEffect(() => {
    const previous = document.title;
    document.title = detail.metadata.title;
    return () => {
      document.title = previous;
    };
  }, [detail]);
  useEffect(() => (root.current ? revealProduct(root.current) : undefined), []);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const headerHeight =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-height",
          ),
        ) || 126;
      const box = buttons.current?.getBoundingClientRect();
      setPast(!!box && box.bottom <= headerHeight);
      const footer =
        document.querySelector("#newsletter") ??
        document.querySelector("footer");
      setFooterVisible(
        !!footer &&
          footer.getBoundingClientRect().top <= window.innerHeight + 100,
      );
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const purchase = (buyNow: boolean) => {
    if (summary.eligible && mode)
      props.onPurchase(product, mode, quantity, buyNow);
  };
  const gold = product.metal === "gold";
  return (
    <div
      ref={root}
      className="bg-ivory pt-[var(--header-height,126px)] text-espresso"
    >
      <nav
        aria-label="Putanja proizvoda"
        className="bg-espresso px-5 py-4 text-[13px] text-sand md:px-12 xl:px-16"
      >
        <ol className="mx-auto flex max-w-[1920px] items-center gap-x-2 gap-y-2 whitespace-nowrap max-sm:overflow-hidden sm:flex-wrap">
          <li>
            <a href="/" className="text-ivory">
              Početna
            </a>
          </li>
          <li aria-hidden="true">
            <ChevronRight size={13} />
          </li>
          <li>
            <a
              href={
                gold
                  ? "https://investiciono-zlato.rs/investiciono-zlato.html"
                  : "https://investiciono-zlato.rs/investiciono-srebro.html"
              }
            >
              {gold ? "Investiciono zlato" : "Investiciono srebro"}
            </a>
          </li>
          {product.category === "Pločice" && (
            <>
              <li aria-hidden="true">
                <ChevronRight size={13} />
              </li>
              <li>
                <a href="/zlatne-plocice.html">Zlatne pločice</a>
              </li>
            </>
          )}
          <li aria-hidden="true" className="max-sm:hidden">
            <ChevronRight size={13} />
          </li>
          <li
            aria-current="page"
            className="truncate text-ivory/80 max-sm:hidden"
          >
            {detail.name}
          </li>
        </ol>
      </nav>
      <section
        aria-label="Proizvod i kupovina"
        className="mx-auto grid max-w-[1800px] py-6 lg:grid-cols-[1fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:px-10 lg:py-10 xl:gap-x-16 xl:px-12"
      >
        <div
          data-pdp-heading
          className="px-5 pb-1 pt-1 sm:px-8 lg:col-start-2 lg:row-start-1 lg:px-0"
        >
          <p className="mb-3 text-sm uppercase tracking-[.1em] text-espresso/85">
            {product.manufacturer}
            {product.country && ` · ${product.country}`}
          </p>
          <h1 className="mb-5 font-editorial text-[32px] leading-[1.08] lg:mb-0 lg:text-[36px] xl:text-[40px]">
            {detail.name}
          </h1>
        </div>
        <div className="grid min-w-0 self-start lg:sticky lg:top-[calc(var(--header-height,126px)_+_24px)] lg:col-start-1 lg:row-start-1 lg:row-span-2">
          <ProductImageGallery
            product={product}
            detail={detail}
            index={props.galleryIndex}
            onIndex={props.onGalleryIndex}
            onFullscreen={props.onFullscreen}
            compared={props.compared}
            onCompare={props.onCompare}
          />
        </div>
        <div className="lg:col-start-2 lg:row-start-2">
          <ProductPurchasePanel
            product={product}
            detail={detail}
            mode={mode}
            onMode={setMode}
            quantity={quantity}
            onQuantity={setQuantity}
            existing={existing}
            onPurchase={purchase}
            buttonsRef={buttons}
            related={props.related}
          />
        </div>
      </section>
      <section
        aria-label="Informacije o proizvodu"
        className="mx-auto grid max-w-[1800px] gap-6 border-t border-sand/40 px-5 py-6 md:grid-cols-3 md:px-12 md:py-8"
      >
        {detail.packaging && (
          <div data-pdp-trust className="flex items-center gap-5">
            <PackageCheck
              size={44}
              strokeWidth={1.2}
              className="shrink-0 text-gold"
            />
            <div>
              <h2 className="font-editorial text-2xl">Originalno pakovanje</h2>
              <p className="mt-1 text-sm text-espresso/70">
                Proizvođačeva zaštitna ambalaža.
              </p>
            </div>
          </div>
        )}
        {product.purity && (
          <div data-pdp-trust className="flex items-center gap-5">
            <Gem size={44} strokeWidth={1.2} className="shrink-0 text-gold" />
            <div>
              <h2 className="font-editorial text-2xl">
                Finoća {(product.purity * 1000).toLocaleString("sr-Latn-RS")}
              </h2>
              <p className="mt-1 text-sm text-espresso/70">
                Podatak iz kataloga proizvoda.
              </p>
            </div>
          </div>
        )}
        <a
          data-pdp-trust
          href="tel:+381637709128"
          className="flex items-center gap-5"
        >
          <Phone size={44} strokeWidth={1.2} className="shrink-0 text-gold" />
          <div>
            <h2 className="font-editorial text-2xl">Podrška pri kupovini</h2>
            <p className="mt-1 text-sm text-espresso/70">
              Proverite dostupnost i uslove otkupa.
            </p>
          </div>
        </a>
      </section>
      <ProductContent
        product={product}
        detail={detail}
        commerce={props.commerce}
        onReview={props.onReview}
      />
      <div
        aria-hidden={!past || props.obstructed || footerVisible}
        inert={!past || props.obstructed || footerVisible}
        className={`fixed inset-x-0 bottom-0 z-20 border-t border-sand/30 bg-espresso px-4 py-3 pb-[max(.75rem,env(safe-area-inset-bottom))] text-ivory transition-[transform,opacity] duration-300 motion-reduce:transition-none ${past && !props.obstructed && !footerVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}
      >
        <div className="mx-auto flex max-w-[1760px] items-center gap-4">
          <img
            src={product.listingImage ?? product.image}
            alt=""
            width="48"
            height="56"
            className="hidden h-14 w-12 object-contain md:block"
          />
          <div className="hidden min-w-0 flex-1 md:block">
            <p className="truncate text-base">{detail.name}</p>
            <p className="mt-1 text-xs text-sand">
              {summary.option?.label ?? "Izaberite opciju"} · {quantity} kom.
            </p>
          </div>
          <div className="min-w-0 flex-1 md:flex-none">
            <p className="truncate text-[11px] text-sand">
              {summary.totalMinor !== null
                ? `Ukupno · ${summary.option?.label}`
                : `${stickyOption?.label ?? "Cena"} · po komadu`}
            </p>
            <p className="whitespace-nowrap text-xl">
              {summary.totalMinor !== null
                ? formatPrice(summary.totalMinor / 100)
                : stickyOption
                  ? formatPrice(stickyOption.price)
                  : "Cena nije dostupna"}
            </p>
          </div>
          <button
            onClick={() =>
              summary.eligible
                ? purchase(false)
                : buttons.current
                    ?.closest("section")
                    ?.querySelector<HTMLInputElement>("input[type=radio]")
                    ?.focus()
            }
            className="flex min-h-12 shrink-0 items-center justify-center gap-2 bg-sand px-4 text-sm text-vault"
          >
            <ShoppingBag size={20} />
            {summary.eligible ? "Dodaj u korpu" : "Izaberite opciju"}
          </button>
        </div>
      </div>
    </div>
  );
}
