import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { manufacturers } from "../../data/manufacturers";
import { ManufacturerCard } from "../manufacturers/ManufacturerCard";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { revealManufacturers } from "../../animations/manufacturers";
import {
  galleryBounds,
  moveManufacturerGallery,
  showManufacturer,
} from "../../utils/manufacturerGallery";
export function Manufacturers() {
  const root = useRef<HTMLElement>(null),
    gallery = useRef<HTMLUListElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [active, setActive] = useState(0),
    [visited, setVisited] = useState([0]);
  const [bounds, setBounds] = useState({ previous: false, next: true });
  const select = (index: number) => {
    setActive(index);
    setVisited((v) => (v.includes(index) ? v : [...v, index]));
  };
  useLayoutEffect(() => {
    if (root.current) return revealManufacturers(root.current, reduced);
  }, [reduced]);
  useEffect(() => {
    const el = gallery.current;
    if (!el) return;
    const update = () => setBounds(galleryBounds(el));
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <section
      ref={root}
      id="manufacturers"
      aria-labelledby="manufacturers-title"
      className="overflow-hidden bg-porcelain px-6 py-12 text-espresso md:px-12 lg:py-16 xl:px-20"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <header>
            <p className="mb-4 text-xs uppercase tracking-[.2em]">
              Proizvođači i rafinerije
            </p>
            <div className="-my-3 overflow-hidden py-3">
              <h2
                id="manufacturers-title"
                data-house-heading
                className="font-editorial text-[42px] leading-[1.02] tracking-[-.02em] md:text-[54px] xl:text-[60px]"
              >
                Provereni brendovi{" "}
                <em className="font-normal text-gold">investicionog zlata</em>
              </h2>
            </div>
            <p
              data-house-copy
              className="mt-5 max-w-[760px] text-base leading-relaxed text-espresso/75 md:text-lg"
            >
              U našoj ponudi nalaze se proizvodi renomiranih svetskih rafinerija
              i kovnica, poznatih po kvalitetu, tradiciji i međunarodnom
              poverenju.
            </p>
          </header>
          <div
            aria-hidden="true"
            className="relative hidden h-[220px] overflow-hidden border border-sand/25 bg-ivory lg:block"
          >
            {visited.map((index) => {
              const m = manufacturers[index];
              return (
                <div
                  key={m.id}
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 motion-reduce:transition-none ${active === index ? "opacity-100" : "opacity-0"}`}
                >
                  <img
                    src={m.image}
                    alt=""
                    className={`h-full w-full ${m.photographic ? "object-cover" : "object-contain p-5"}`}
                  />
                  <span className="absolute bottom-0 left-0 bg-porcelain/95 px-3 py-2 text-xs">
                    {m.name} · {m.imageLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mb-5 mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-espresso/60">
            Osam imena. Različiti potpisi plemenitog metala.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              aria-label="Prethodni proizvođači"
              aria-controls="manufacturer-gallery"
              disabled={!bounds.previous}
              onClick={() =>
                gallery.current &&
                moveManufacturerGallery(gallery.current, -1, reduced)
              }
              className="flex h-11 w-11 items-center justify-center border border-gold text-espresso transition-colors hover:bg-ivory disabled:cursor-default disabled:opacity-30"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              aria-label="Sledeći proizvođači"
              aria-controls="manufacturer-gallery"
              disabled={!bounds.next}
              onClick={() =>
                gallery.current &&
                moveManufacturerGallery(gallery.current, 1, reduced)
              }
              className="flex h-11 w-11 items-center justify-center border border-espresso bg-espresso text-ivory transition-colors hover:bg-vault disabled:cursor-default disabled:opacity-30"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <ul
          ref={gallery}
          id="manufacturer-gallery"
          aria-label="Proizvođači i rafinerije"
          tabIndex={0}
          onKeyDown={(e) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
              return;
            e.preventDefault();
            const next =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? manufacturers.length - 1
                  : Math.max(
                      0,
                      Math.min(
                        manufacturers.length - 1,
                        active + (e.key === "ArrowRight" ? 1 : -1),
                      ),
                    );
            select(next);
            if (gallery.current)
              showManufacturer(gallery.current, next, reduced);
          }}
          className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden grid auto-cols-[85%] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain pb-3 snap-x snap-mandatory sm:auto-cols-[46%] md:auto-cols-[calc((100%-40px)/3)] xl:auto-cols-[calc((100%-60px)/4)] 2xl:auto-cols-[calc((100%-80px)/5)]"
        >
          {manufacturers.map((m, i) => (
            <li key={m.id} data-house-card className="min-w-0 snap-start">
              <ManufacturerCard
                manufacturer={m}
                selected={i === active}
                onSelect={() => select(i)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
