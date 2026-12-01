import { CategorySort } from "../components/category/CategorySort";
import { FaqAccordion } from "../components/faq/FaqAccordion";
import { faqs, faqSource } from "../data/faqs";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Home,
  ChevronRight,
  SlidersHorizontal,
  LayoutGrid,
  List,
  SearchX,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import type { Category } from "../data/categories";
import { type Product, priceSnapshotDate } from "../data/products";
import { ProductCard } from "../components/products/ProductCard";
import { InvestmentProductRow } from "../components/category/InvestmentProductList";
import {
  FilterDropdown,
  filterGroups,
  type FilterProps,
} from "../components/category/CategoryFilters";
import {
  browseProducts,
  activeCount,
  emptyBrowse,
  serializeBrowse,
} from "../utils/categoryBrowsing";
import {
  revealCategory,
  arrangeProducts,
  stopProductMotion,
} from "../animations/category";
export type CommerceProps = {
  saved: string[];
  compared: string[];
  onSave: (id: string) => void;
  onCompare: (id: string) => void;
  onQuick: (p: Product) => void;
  onAdd: (p: Product, n: number) => void;
  onComparison: () => void;
};
export default function CategoryPage({
  category,
  state,
  update,
  onFilters,
  ...commerce
}: CommerceProps &
  FilterProps & { category: Category; onFilters: () => void }) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null),
    grid = useRef<HTMLDivElement>(null),
    rects = useRef(new Map<string, DOMRect>());
  useEffect(() => {
    const el = grid.current;
    return () => {
      if (el) stopProductMotion(el);
    };
  }, []);
  const filtered = browseProducts(category.products, state),
    size = 8,
    totalPages = Math.max(1, Math.ceil(filtered.length / size)),
    page = Math.min(state.page, totalPages),
    visible = filtered.slice(
      (page - 1) * size,
      page * size + state.loaded * size,
    );
  useEffect(
    () => (root.current ? revealCategory(root.current) : undefined),
    [],
  );
  useEffect(() => {
    const old = document.title;
    document.title = category.metadata.title;
    return () => {
      document.title = old;
    };
  }, [category]);
  useLayoutEffect(() => {
    if (grid.current)
      rects.current = arrangeProducts(grid.current, rects.current);
  }, [state, category]);
  const clear = () => update({ ...emptyBrowse, view: state.view });
  return (
    <div
      ref={root}
      className="bg-ivory pt-[var(--header-height,118px)] text-espresso"
    >
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-[1960px] px-5 pt-6 md:px-12 xl:px-20">
          <nav
            aria-label="Putanja stranice"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-espresso/70"
          >
            <a href="/" aria-label="Početna">
              <Home size={15} />
            </a>
            <ChevronRight size={12} />
            <a href={category.parent.href}>{category.parent.label}</a>
            <ChevronRight size={12} />
            <span aria-current="page">{category.h1}</span>
          </nav>
        </div>
        <div className="relative mx-auto grid max-w-[1960px] lg:min-h-[350px] lg:grid-cols-[1fr_1fr]">
          <div className="relative z-10 px-5 pb-6 pt-2 md:px-12 lg:pb-10 lg:pt-8 xl:pl-20 xl:pr-12">
            <p className="text-[11px] uppercase tracking-[.2em] text-espresso/65">
              {category.parent.label}
            </p>
            <h1
              data-category-title
              className="py-3 font-editorial text-[48px] leading-none md:text-[64px] xl:text-[76px]"
            >
              {category.h1}
            </h1>
            <p
              data-category-copy
              className="mt-2 max-w-[620px] text-base leading-[1.65] md:text-lg"
            >
              {category.intro}
            </p>
          </div>
          <picture className="relative block h-[210px] overflow-hidden sm:h-[250px] lg:h-full lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]">
            <source media="(max-width:767px)" srcSet={category.hero.mobile} />
            <img
              data-category-photo
              src={category.hero.desktop}
              alt={category.hero.alt}
              width="2172"
              height="724"
              fetchPriority="high"
              className="h-full w-full object-cover object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory via-transparent to-transparent lg:bg-gradient-to-r" />
          </picture>
        </div>
      </section>
      <div className="mx-auto max-w-[1960px] px-5 md:px-12 xl:px-20">
        <div className="grid gap-6 py-6 md:py-8 xl:grid-cols-[1.5fr_1fr] xl:gap-12">
          {category.subcategories.length > 0 && (
            <nav aria-label="Gramaže kategorije" className="min-w-0">
              <div className="mb-3 flex items-center justify-between gap-4">
                <h2 className="text-sm uppercase tracking-[.12em]">
                  Izaberite gramažu
                </h2>
                <a
                  href={category.originalUrl}
                  className="inline-flex items-center gap-2 text-xs text-espresso/65"
                >
                  Sve gramaže
                  <ArrowRight size={14} />
                </a>
              </div>
              <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                {category.subcategories.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    className="flex min-h-14 items-center justify-center border border-gold/25 bg-porcelain/60 px-1 font-editorial text-[23px] transition-colors hover:border-gold hover:bg-sand/25"
                  >
                    <span className="sr-only">
                      {s.label.replace(/\s*[\d,.]+\s*g$/, "")}{" "}
                    </span>
                    <span>{s.label.match(/[\d,.]+\s*g$/)?.[0] ?? s.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          )}
          {category.manufacturers.length > 0 && (
            <nav aria-label="Kolekcije proizvođača" className="min-w-0">
              <h2 className="mb-3 text-sm uppercase tracking-[.12em]">
                Proizvođači
              </h2>
              <div className="flex gap-3">
                {category.manufacturers.map((m) => (
                  <a
                    key={m.id}
                    href={m.href}
                    className="flex h-14 min-w-0 flex-1 items-center justify-center border border-gold/20 px-5 transition-colors hover:border-gold"
                  >
                    <img
                      src={m.logo}
                      alt={m.name}
                      width="160"
                      height="40"
                      className="max-h-8 w-full max-w-40 object-contain mix-blend-multiply"
                    />
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
        <section aria-label="Katalog proizvoda" className="pb-12">
          <div className="sticky top-[var(--header-height,118px)] z-20 flex flex-wrap items-center gap-2 border-y border-gold/20 bg-ivory py-3">
            <button
              onClick={onFilters}
              className="flex min-h-12 items-center gap-2 bg-espresso px-4 text-ivory"
            >
              <SlidersHorizontal size={21} />
              Filteri {activeCount(state) > 0 && `(${activeCount(state)})`}
            </button>
            <div className="hidden gap-2 2xl:flex">
              {filterGroups.map(([group, label]) => (
                <FilterDropdown
                  key={group}
                  group={group}
                  label={label}
                  products={category.products}
                  state={state}
                  update={update}
                />
              ))}
            </div>
            <div className="flex min-w-0 flex-1 lg:ml-auto lg:flex-none">
              <CategorySort
                value={state.sort}
                onChange={(sort) => update({ sort })}
              />
            </div>
            <div className="hidden gap-1 sm:flex">
              {[
                ["gallery", LayoutGrid, "Galerija"],
                ["investment", List, "Investicioni pregled"],
              ].map(([mode, Icon, label]) => {
                const I = Icon as typeof List;
                return (
                  <button
                    key={String(mode)}
                    aria-label={String(label)}
                    aria-pressed={state.view === mode}
                    onClick={() => update({ view: String(mode) }, false)}
                    className={`flex h-12 w-12 items-center justify-center border border-gold/25 ${state.view === mode ? "bg-sand" : "bg-porcelain"}`}
                  >
                    <I size={21} />
                  </button>
                );
              })}
            </div>
          </div>
          {activeCount(state) > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {(["brand", "weight", "availability"] as const).flatMap((k) =>
                state[k].map((v) => (
                  <button
                    key={k + v}
                    onClick={() =>
                      update({ [k]: state[k].filter((x) => x !== v) })
                    }
                    className="flex min-h-10 items-center gap-2 bg-sand/25 px-3 text-sm"
                  >
                    {k === "weight"
                      ? v + " g"
                      : v === "available"
                        ? "Lager opcija"
                        : v === "inquiry"
                          ? "Na upit / avansno"
                          : v}
                    <X size={15} />
                  </button>
                )),
              )}
              {(["min", "max"] as const).map(
                (k) =>
                  state[k] !== "" && (
                    <button
                      key={k}
                      onClick={() => update({ [k]: "" })}
                      className="flex min-h-10 items-center gap-2 bg-sand/25 px-3 text-sm"
                    >
                      {k === "min" ? "Od" : "Do"} {state[k]} RSD
                      <X size={15} />
                    </button>
                  ),
              )}
              <button
                onClick={clear}
                className="min-h-10 px-3 text-sm underline"
              >
                Ukloni sve
              </button>
            </div>
          )}
          <div className="my-4 flex flex-wrap items-center justify-between gap-2 text-sm text-espresso/65">
            <p role="status">
              Prikazano {visible.length} od {filtered.length} proizvoda
            </p>
            <div className="flex gap-1 sm:hidden">
              {[
                ["gallery", LayoutGrid, "Galerija"],
                ["investment", List, "Investicioni pregled"],
              ].map(([mode, Icon, label]) => {
                const I = Icon as typeof List;
                return (
                  <button
                    key={String(mode)}
                    aria-label={String(label)}
                    aria-pressed={state.view === mode}
                    onClick={() => update({ view: String(mode) }, false)}
                    className={`flex h-11 w-11 items-center justify-center ${state.view === mode ? "bg-sand/45" : "bg-porcelain"}`}
                  >
                    <I size={18} />
                  </button>
                );
              })}
            </div>
            <p className="w-full sm:w-auto">
              Cene i dostupnost: {priceSnapshotDate} / 01.12.2026.
            </p>
          </div>
          <div
            ref={grid}
            className={
              state.view === "gallery"
                ? "relative grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
                : "relative space-y-3"
            }
          >
            {visible.map((p) => (
              <div key={p.id} data-product-id={p.id}>
                {state.view === "gallery" ? (
                  <ProductCard
                    listing
                    product={p}
                    saved={commerce.saved.includes(p.id)}
                    compared={commerce.compared.includes(p.id)}
                    onSave={() => commerce.onSave(p.id)}
                    onCompare={() => commerce.onCompare(p.id)}
                    onQuick={() => commerce.onQuick(p)}
                    onAdd={() => commerce.onAdd(p, 1)}
                  />
                ) : (
                  <InvestmentProductRow
                    product={p}
                    saved={commerce.saved.includes(p.id)}
                    compared={commerce.compared.includes(p.id)}
                    onSave={() => commerce.onSave(p.id)}
                    onCompare={() => commerce.onCompare(p.id)}
                    onQuick={() => commerce.onQuick(p)}
                    onAdd={() => commerce.onAdd(p, 1)}
                  />
                )}
              </div>
            ))}
          </div>
          {!filtered.length && (
            <div className="py-16 text-center">
              <SearchX size={36} className="mx-auto mb-5 text-gold" />
              <h2 className="font-editorial text-3xl">
                Nema proizvoda za izabrane kriterijume.
              </h2>
              <p className="mt-3">
                Pokušajte da promenite ili uklonite neki od izabranih filtera.
              </p>
              <button
                onClick={clear}
                className="mt-5 min-h-12 bg-espresso px-6 text-ivory"
              >
                Ukloni sve filtere
              </button>
            </div>
          )}
          {totalPages > 1 && (
            <nav
              aria-label="Stranice proizvoda"
              className="mt-8 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                disabled={page === 1}
                aria-label="Prethodna stranica"
                onClick={() => update({ page: page - 1, loaded: 0 }, false)}
                className="h-12 w-12 border border-gold/30 p-3 disabled:opacity-30"
              >
                <ArrowLeft />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <a
                  key={n}
                  href={"?" + serializeBrowse({ ...state, page: n, loaded: 0 })}
                  aria-current={page === n ? "page" : undefined}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey) return;
                    e.preventDefault();
                    update({ page: n, loaded: 0 }, false);
                  }}
                  className={`flex h-12 w-12 items-center justify-center ${page === n ? "bg-espresso text-ivory" : "border border-gold/30"}`}
                >
                  {n}
                </a>
              ))}
              <button
                disabled={page === totalPages}
                aria-label="Sledeća stranica"
                onClick={() => update({ page: page + 1, loaded: 0 }, false)}
                className="h-12 w-12 border border-gold/30 p-3 disabled:opacity-30"
              >
                <ArrowRight />
              </button>
              {page * size + state.loaded * size < filtered.length && (
                <button
                  onClick={() => update({ loaded: state.loaded + 1 }, false)}
                  className="min-h-12 border border-gold/30 px-5"
                >
                  Učitaj još proizvoda
                </button>
              )}
            </nav>
          )}
          {commerce.compared.length > 0 && (
            <aside
              aria-label="Izabrano za poređenje"
              className="mt-6 flex flex-wrap items-center gap-3 border-y border-gold/30 bg-porcelain p-4"
            >
              <span>{commerce.compared.length} za poređenje</span>
              {category.products
                .filter((p) => commerce.compared.includes(p.id))
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => commerce.onCompare(p.id)}
                    aria-label={"Ukloni iz poređenja: " + p.name}
                    className="relative"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      width="45"
                      height="55"
                      className="h-14 w-12 object-contain"
                    />
                    <X size={12} className="absolute right-0 top-0" />
                  </button>
                ))}
              <button
                onClick={commerce.onComparison}
                className="min-h-11 bg-espresso px-5 text-ivory"
              >
                Uporedite proizvode
              </button>
              <button
                onClick={() => commerce.compared.forEach(commerce.onCompare)}
                className="min-h-11 px-3 underline"
              >
                Ukloni sve
              </button>
            </aside>
          )}
        </section>
        <section
          aria-label="O zlatnim pločicama"
          className="mx-auto max-w-[1000px] border-t border-gold/20 py-12 text-base leading-relaxed md:text-lg [&_h2]:mb-4 [&_h2]:mt-9 [&_h2]:font-editorial [&_h2]:text-4xl [&_h2]:leading-tight [&_p]:mb-5 [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4 [&_li]:ml-5 [&_ul]:list-disc"
          dangerouslySetInnerHTML={{ __html: category.seoHtml }}
        />
        {category.education?.length ? (
          <section className="mx-auto mb-12 max-w-[1050px]">
            <h2 className="mb-5 font-editorial text-4xl">
              Sve što je potrebno da znaš o kupovini investicionog zlata
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {category.education.map((article) => (
                <article
                  key={article.href}
                  className="border-t border-gold/20 pt-5"
                >
                  <h3 className="font-editorial text-2xl">
                    <a href={article.href}>{article.title}</a>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-espresso/75">
                    {article.description}
                  </p>
                  <a
                    href={article.href}
                    className="mt-3 inline-flex min-h-11 items-center gap-3 text-sm underline underline-offset-4"
                  >
                    Read more <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        {category.faqIds?.length ? (
          <section className="mx-auto max-w-[1050px] pb-14">
            <h2 className="mb-6 font-editorial text-4xl">
              Pitanja o ceni i kupovini
            </h2>
            <FaqAccordion
              items={faqs.filter((f) => category.faqIds?.includes(f.id))}
              openId={openFaq}
              onToggle={(id) => setOpenFaq(id === openFaq ? null : id)}
            />
            <a
              className="mt-5 inline-flex min-h-11 items-center gap-3 underline underline-offset-4"
              href={faqSource}
            >
              Pogledajte sva pitanja <ArrowRight size={17} />
            </a>
          </section>
        ) : null}
      </div>
    </div>
  );
}
