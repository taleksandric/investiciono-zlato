import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import {
  bestsellerProducts,
  priceSnapshotDate,
  type Product,
} from "../../data/products";
import { ProductCard } from "../products/ProductCard";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { revealCollections } from "../../animations/collections";
export function Bestsellers({
  saved,
  compared,
  onSave,
  onCompare,
  onQuick,
  onAdd,
  onComparison,
}: {
  saved: string[];
  compared: string[];
  onSave: (id: string) => void;
  onCompare: (id: string) => void;
  onQuick: (p: Product) => void;
  onAdd: (p: Product, n: number) => void;
  onComparison: () => void;
}) {
  const [filter, setFilter] = useState("Svi proizvodi");
  const root = useRef<HTMLElement>(null),
    grid = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useLayoutEffect(
    () => (root.current ? revealCollections(root.current, reduced) : undefined),
    [reduced],
  );
  useLayoutEffect(() => {
    if (reduced || !grid.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        grid.current,
        { opacity: 0.3, y: 6 },
        { opacity: 1, y: 0, duration: 0.28, clearProps: "all" },
      );
    }, grid);
    return () => ctx.revert();
  }, [filter, reduced]);
  const choose = (f: string) => {
    if (f === filter) return;
    if (reduced || !grid.current) {
      setFilter(f);
      return;
    }
    gsap.to(grid.current, {
      opacity: 0,
      y: 3,
      duration: 0.12,
      onComplete: () => setFilter(f),
    });
  };
  return (
    <section
      ref={root}
      id="bestsellers"
      aria-labelledby="bestsellers-title"
      className="scroll-mt-28 bg-ivory px-6 py-14 text-espresso md:px-12 xl:px-20"
    >
      <div className="mx-auto max-w-[1800px]">
        <p data-collection-eyebrow className="mb-3 text-xs tracking-[.2em]">
          NAJTRAŽENIJI IZBOR
        </p>
        <h2
          id="bestsellers-title"
          className="-my-[.2em] overflow-hidden py-[.2em] font-editorial text-[44px] leading-[1.08] md:text-[64px]"
        >
          <span data-collection-heading className="block">
            Vrednost kojoj se <em className="font-normal text-gold">veruje.</em>
          </span>
        </h2>
        <p data-collection-copy className="mt-4 text-base text-espresso/75">
          Otkrijte najtraženije proizvode iz naše ponude investicionog zlata.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-espresso/60">
          Demo izbor · snimak cena i dostupnosti {priceSnapshotDate} · nije
          rangiranje prodaje ni ponuda uživo.
        </p>
        <div
          data-collection-copy
          className="my-7 flex gap-2 overflow-x-auto"
          aria-label="Kategorije proizvoda"
        >
          {["Svi proizvodi", "Poluge", "Pločice", "Dukati"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className={`min-h-11 shrink-0 px-5 text-sm transition-colors ${filter === f ? "bg-espresso text-ivory" : "hover:bg-sand/25"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div ref={grid} className="min-h-[580px]">
          <div className="-mx-6 grid auto-cols-[85%] grid-flow-col gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid-flow-row sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
            {bestsellerProducts
              .filter(
                (p) => filter === "Svi proizvodi" || p.category === filter,
              )
              .map((p) => (
                <div key={p.id} data-collection-tile>
                  <ProductCard
                    product={p}
                    saved={saved.includes(p.id)}
                    compared={compared.includes(p.id)}
                    onSave={() => onSave(p.id)}
                    onCompare={() => onCompare(p.id)}
                    onQuick={() => onQuick(p)}
                    onAdd={() => onAdd(p, 1)}
                  />
                </div>
              ))}
          </div>
        </div>
        {compared.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-gold/25 py-3">
            <span className="text-sm">
              Izabrano za poređenje: {compared.length}
            </span>
            <button
              className="min-h-11 px-4 text-sm underline decoration-gold underline-offset-4"
              onClick={onComparison}
            >
              Uporedite proizvode →
            </button>
          </div>
        )}
        <div className="mt-8 text-center">
          <a
            href="https://investiciono-zlato.rs/investiciono-zlato.html"
            className="inline-flex min-h-12 items-center gap-4 border border-gold px-7 text-sm"
          >
            Pogledajte sve proizvode
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
