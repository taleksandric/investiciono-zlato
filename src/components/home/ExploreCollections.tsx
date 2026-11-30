import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { homepageSeo } from "../../data/homepageSeo";
import { collections } from "../../data/collections";
import { url } from "../../data/navigation";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { revealCollections } from "../../animations/collections";
export function ExploreCollections() {
  const root = useRef<HTMLElement>(null),
    reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useLayoutEffect(() => {
    if (root.current) return revealCollections(root.current, reduced);
  }, [reduced]);
  return (
    <section
      ref={root}
      aria-labelledby="collections-title"
      className="bg-ivory px-6 py-12 text-espresso md:px-12 lg:py-16 xl:px-20"
    >
      <div className="mx-auto max-w-[1800px]">
        <header className="mb-7 lg:mb-9">
          <p
            data-collection-eyebrow
            className="mb-3 text-xs font-medium tracking-[.2em]"
          >
            IZDVOJENE KATEGORIJE
          </p>
          <h1
            id="collections-title"
            className="-my-[.2em] overflow-hidden py-[.2em] font-editorial text-[42px] leading-[1.06] tracking-[-.025em] md:text-[54px] xl:text-[64px]"
          >
            <span data-collection-heading className="block">
              {homepageSeo.heading.slice(0, -"vrhunskog kvaliteta".length)}
              <em className="font-normal text-gold">vrhunskog kvaliteta</em>
            </span>
          </h1>
          <p
            data-collection-copy
            className="mt-4 max-w-[760px] text-base leading-relaxed text-espresso/75"
          >
            {homepageSeo.introduction}
          </p>
          <a
            data-collection-copy
            href={url("/zlatne-poluge.html")}
            className="group mt-3 inline-flex min-h-11 items-center gap-3 text-base underline decoration-gold underline-offset-8"
          >
            Pogledajte celu ponudu{" "}
            <ArrowRight
              aria-hidden="true"
              size={18}
              strokeWidth={1.4}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
            />
          </a>
        </header>
        <ul
          aria-label="Kolekcije investicionog zlata"
          className="-mx-6 grid snap-x snap-mandatory auto-cols-[80%] grid-flow-col gap-4 overflow-x-auto px-6 pb-3 sm:auto-cols-[44%] md:-mx-12 md:auto-cols-[31%] md:px-12 lg:mx-0 lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {collections.map((c) => (
            <li key={c.id} data-collection-tile className="min-w-0 snap-start">
              <a
                href={c.href}
                className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <div className="aspect-[4/5] overflow-hidden bg-sand/25">
                  <img
                    src={`/images/collections/${c.id}.webp`}
                    alt={c.alt + " — urednička interpretacija"}
                    width="800"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] group-focus-visible:scale-[1.035] motion-reduce:transform-none"
                  />
                </div>
                <div className="bg-sand/10 px-4 py-5 transition-colors duration-300 group-hover:bg-sand/25 group-focus-visible:bg-sand/25">
                  <div className="flex min-h-11 items-center justify-between gap-3">
                    <h3 className="text-sm font-medium uppercase leading-relaxed tracking-[.12em] xl:text-base">
                      {c.title}
                    </h3>
                    <ArrowRight
                      aria-hidden="true"
                      size={18}
                      strokeWidth={1.3}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-espresso/65">
                    {c.description}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
