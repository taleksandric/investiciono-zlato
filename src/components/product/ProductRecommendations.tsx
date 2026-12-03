import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "../../data/products";
import type { CommerceProps } from "../../pages/CategoryPage";
import { ProductCard } from "../products/ProductCard";
export function ProductRecommendations({
  groups,
  commerce,
}: {
  groups: { id: string; label: string; products: Product[] }[];
  commerce: CommerceProps;
}) {
  const [selected, setSelected] = useState(groups[0].id);
  const group = groups.find((g) => g.id === selected) ?? groups[0];
  const rail = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ start: true, end: false });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    el.scrollLeft = 0;
    const measure = () =>
      setBounds({
        start: el.scrollLeft <= 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [selected]);
  const move = (direction: number) => {
    const el = rail.current;
    if (el)
      el.scrollBy({
        left: direction * (el.clientWidth * 0.9),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  };
  return (
    <section
      id="povezani-proizvodi"
      className="scroll-mt-[calc(var(--header-height,126px)_+_72px)] bg-[#EAE2D6] px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1268px]">
        <p
          data-product-reveal
          className="mb-3 text-xs uppercase tracking-[.18em] text-espresso/60"
        >
          Povezani proizvodi
        </p>
        <h2
          data-product-reveal
          className="font-editorial text-[38px] leading-[1.08] md:text-[52px]"
        >
          Istražite i druge mogućnosti.
        </h2>
        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-4" aria-label="Izbor povezanih proizvoda">
            {groups.map((g) => (
              <button
                key={g.id}
                aria-pressed={selected === g.id}
                onClick={() => setSelected(g.id)}
                className={`min-h-12 border-b-2 text-sm sm:text-base ${selected === g.id ? "border-gold" : "border-transparent text-espresso/60"}`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            <button
              aria-label="Prethodni povezani proizvodi"
              disabled={bounds.start}
              onClick={() => move(-1)}
              className="flex size-11 items-center justify-center border border-espresso/35 disabled:opacity-30"
            >
              <ArrowLeft size={22} />
            </button>
            <button
              aria-label="Sledeći povezani proizvodi"
              disabled={bounds.end}
              onClick={() => move(1)}
              className="flex size-11 items-center justify-center border border-espresso/35 disabled:opacity-30"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>
        <div
          ref={rail}
          tabIndex={0}
          aria-label={group.label}
          className="grid snap-x snap-mandatory auto-cols-[70%] grid-flow-col items-stretch gap-4 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-gold sm:auto-cols-[45%] lg:auto-cols-[calc((100%-48px)/4)]"
        >
          {group.products.map((p) => (
            <div
              key={p.id}
              className="flex min-w-0 snap-start flex-col [&>article]:h-auto [&>article]:flex-1"
            >
              <ProductCard
                product={p}
                saved={commerce.saved.includes(p.id)}
                compared={commerce.compared.includes(p.id)}
                onSave={() => commerce.onSave(p.id)}
                onCompare={() => commerce.onCompare(p.id)}
                onQuick={() => commerce.onQuick(p)}
                onAdd={() => commerce.onQuick(p)}
              />
              <p className="pt-3 text-xs text-espresso/65">
                Snimak kataloga: {p.snapshotDate}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-espresso/65">
          Cene i dostupnost pripadaju navedenim snimcima kataloga.
        </p>
      </div>
    </section>
  );
}
