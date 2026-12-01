import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Category } from "../../data/categories";

export function CategoryNavigation({ category }: { category: Category }) {
  const navigation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const active = navigation.current?.querySelector<HTMLElement>(
      '[data-weight][aria-current="page"]',
    );
    if (active) {
      const rail = active.parentElement!;
      rail.scrollLeft =
        active.offsetLeft -
        rail.offsetLeft -
        (rail.clientWidth - active.clientWidth) / 2;
    }
  }, [category.path]);
  return (
    <div ref={navigation} className="bg-porcelain">
      <div className="mx-auto max-w-[1960px] px-5 py-5 md:px-12 lg:py-5 xl:px-20">
        {category.subcategories.length > 0 && (
          <nav aria-label="Gramaže kategorije">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
              <h2 className="font-editorial text-[28px] leading-tight md:text-[34px]">
                Pronađite svoju gramažu.
              </h2>
              <a
                href={category.originalUrl}
                aria-current={
                  category.path === new URL(category.originalUrl).pathname
                    ? "page"
                    : undefined
                }
                className="inline-flex min-h-8 items-center gap-2 text-sm text-espresso/75 hover:text-espresso"
              >
                Sve gramaže{" "}
                {category.path === new URL(category.originalUrl).pathname && (
                  <Check size={15} className="text-gold" />
                )}
              </a>
            </div>
            <div className="relative -mx-5 grid auto-cols-[112px] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-px-5 snap-x snap-mandatory md:scroll-px-0 md:mx-0 md:auto-cols-auto md:grid-cols-6 md:gap-4 md:px-0">
              {category.subcategories.map((item) => {
                const active =
                  new URL(item.href, category.originalUrl).pathname ===
                  category.path;
                return (
                  <a
                    key={item.href}
                    data-weight
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex h-[126px] snap-start flex-col justify-between border px-3 pb-3 pt-2 transition-colors duration-300 motion-reduce:transition-none md:h-[134px] lg:px-5 ${active ? "border-gold bg-espresso text-ivory" : "border-sand/35 bg-ivory/45 text-espresso hover:border-gold/70 hover:bg-ivory"}`}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        width="90"
                        height="90"
                        loading="lazy"
                        className="mx-auto h-[68px] w-[80px] object-contain mix-blend-multiply group-aria-[current=page]:mix-blend-normal transition-transform duration-500 group-hover:-translate-y-1 group-focus-visible:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none md:h-[86px] md:w-[100px]"
                      />
                    )}
                    <span className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap font-editorial text-xl leading-none lg:text-2xl">
                        <span className="sr-only">
                          {item.label.replace(/\s*[\d,.]+\s*g$/, "")}{" "}
                        </span>
                        {item.label.match(/[\d,.]+\s*g$/)?.[0] ?? item.label}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        size={19}
                        className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    </span>
                  </a>
                );
              })}
            </div>
          </nav>
        )}
        {category.manufacturers.length > 0 && (
          <nav aria-label="Kolekcije proizvođača" className="mt-4">
            <h2 className="mb-2 font-editorial text-[26px] leading-tight md:text-[28px]">
              Proizvođači
            </h2>
            <div className="-mx-5 flex gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0">
              {category.manufacturers.map((m) => {
                const active = new URL(m.href).pathname === category.path;
                return (
                  <a
                    data-category-brand
                    key={m.id}
                    href={m.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex h-[76px] w-[172px] shrink-0 items-center justify-center gap-3 border px-4 transition-colors duration-300 hover:border-gold/70 hover:bg-ivory motion-reduce:transition-none md:w-[230px] ${active ? "border-gold bg-ivory" : "border-sand/35"}`}
                  >
                    <img
                      src={m.logo}
                      alt={m.name}
                      width="180"
                      height="46"
                      className={
                        m.id === "argor_heraeus"
                          ? "h-11 w-[92px] object-contain"
                          : "max-h-[42px] w-full max-w-[180px] object-contain"
                      }
                    />
                    {m.id === "argor_heraeus" && (
                      <span
                        aria-hidden="true"
                        className="hidden text-sm leading-snug md:block"
                      >
                        Argor
                        <br />
                        Heraeus
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
