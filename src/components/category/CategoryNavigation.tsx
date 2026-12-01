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
  const weights = [
    {
      label: "Sve gramaže",
      href: category.originalUrl,
      image: "/images/category/weights/all.svg",
    },
    ...category.subcategories,
  ];
  return (
    <div ref={navigation} className="bg-ivory">
      <div className="mx-auto max-w-[1960px] px-5 pt-3 md:px-12 md:pt-4 xl:px-20">
        {category.subcategories.length > 0 && (
          <nav aria-label="Gramaže kategorije">
            <div className="relative -mx-5 flex snap-x snap-mandatory scroll-px-5 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:justify-center md:px-0">
              {weights.map((item) => {
                const active =
                  new URL(item.href, category.originalUrl).pathname ===
                  category.path;
                return (
                  <a
                    key={item.href}
                    data-weight
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative flex w-[96px] shrink-0 snap-center flex-col items-center pb-4 pt-1 text-espresso outline-offset-[-2px] md:w-[14.28%] md:max-w-[180px]"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        width="140"
                        height="100"
                        loading="lazy"
                        className="h-[82px] w-[115px] max-w-none object-contain transition-[transform,filter] duration-300 group-hover:-translate-y-1 group-hover:brightness-110 group-focus-visible:-translate-y-1 group-focus-visible:brightness-110 motion-reduce:transform-none motion-reduce:transition-none md:h-[96px] md:w-[140px]"
                      />
                    )}
                    <span className="whitespace-nowrap font-editorial text-xl leading-tight transition-colors duration-300 group-hover:text-gold group-focus-visible:text-gold group-aria-[current=page]:text-gold motion-reduce:transition-none md:text-2xl">
                      <span className="sr-only">
                        {item.label.replace(/\s*[\d,.]+\s*g$/, "") !==
                        item.label
                          ? item.label.replace(/\s*[\d,.]+\s*g$/, "") + " "
                          : ""}
                      </span>
                      {(
                        item.label.match(/[\d,.]+\s*g$/)?.[0] ?? item.label
                      ).replace("0.5", "0,5")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 h-[2px] w-8 origin-center scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 group-aria-[current=page]:scale-x-100 motion-reduce:transition-none"
                    />
                  </a>
                );
              })}
            </div>
          </nav>
        )}
        {category.manufacturers.length > 0 && (
          <nav aria-label="Kolekcije proizvođača" className="mt-2">
            <div className="-mx-5 flex items-center gap-5 overflow-x-auto overscroll-x-contain px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:gap-8 md:px-0">
              <a
                href={category.originalUrl}
                className="flex min-h-11 shrink-0 items-center text-sm text-espresso transition-colors hover:text-gold motion-reduce:transition-none md:text-base"
              >
                Svi proizvođači
              </a>
              {category.manufacturers.map((m) => (
                <a
                  data-category-brand
                  key={m.id}
                  href={m.href}
                  aria-current={
                    new URL(m.href).pathname === category.path
                      ? "page"
                      : undefined
                  }
                  className="flex h-12 shrink-0 items-center justify-center border-b-2 border-transparent px-1 transition-colors duration-300 hover:border-gold focus-visible:border-gold aria-[current=page]:border-gold motion-reduce:transition-none"
                >
                  <img
                    src={m.logo}
                    alt={m.name}
                    width="180"
                    height="46"
                    className={
                      m.id === "argor_heraeus"
                        ? "h-11 w-[92px] object-contain"
                        : "h-9 w-[128px] object-contain md:w-[150px]"
                    }
                  />
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
