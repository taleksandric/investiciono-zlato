import {
  ChevronRight,
  Home,
  ShieldCheck,
  Layers,
  PackageCheck,
} from "lucide-react";
import type { Category } from "../../data/categories";

export function CategoryHero({ category }: { category: Category }) {
  return (
    <section
      data-category-hero
      className="relative isolate flex flex-col overflow-hidden bg-vault text-ivory"
    >
      <div
        data-category-curtain
        className="pointer-events-none relative order-last h-[210px] overflow-hidden sm:h-[240px] lg:absolute lg:inset-y-0 lg:right-0 lg:w-full lg:h-auto"
      >
        <picture className="block h-full w-full">
          <source media="(max-width: 1023px)" srcSet={category.hero.mobile} />
          <img
            data-category-photo
            src={category.hero.desktop}
            alt={category.hero.alt}
            width="2172"
            height="724"
            fetchPriority="high"
            className="h-full w-full object-cover object-[65%_65%] sm:max-lg:mx-auto sm:max-lg:w-[500px] sm:max-lg:max-w-full sm:max-lg:[mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] lg:ml-auto lg:max-w-[1110px] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)] lg:object-cover lg:object-right"
          />
        </picture>
        <img
          src="/images/category/commerce/product-11.webp"
          alt="C. Hafner zlatna pločica 10 g u originalnom pakovanju"
          width="210"
          height="320"
          className="absolute bottom-3 left-1/2 h-[190px] w-auto -translate-x-1/2 object-contain drop-shadow-[12px_8px_8px_rgba(0,0,0,.5)] sm:h-[220px] lg:bottom-5 lg:left-[78%] lg:h-[320px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-vault via-transparent to-transparent lg:bg-gradient-to-r lg:from-vault/60 lg:via-vault/10 lg:to-transparent" />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1960px] flex-col px-5 pb-1 pt-5 md:px-12 lg:min-h-[390px] lg:justify-center lg:py-5 xl:px-20">
        <nav
          data-category-breadcrumb
          aria-label="Putanja stranice"
          className="mb-5 flex flex-wrap items-center gap-2 text-[13px] leading-relaxed text-sand lg:mb-5 lg:text-sm"
        >
          <a
            href="/"
            aria-label="Početna"
            className="inline-flex min-h-6 items-center hover:text-ivory"
          >
            <Home size={16} strokeWidth={1.5} />
          </a>
          <ChevronRight size={12} aria-hidden="true" />
          <a href={category.parent.href} className="hover:text-ivory">
            {category.parent.label}
          </a>
          <ChevronRight size={12} aria-hidden="true" />
          <span aria-current="page" className="text-ivory">
            {category.h1}
          </span>
        </nav>
        <div className="max-w-[650px] lg:w-[52%]">
          <p
            data-category-eyebrow
            className="text-[13px] uppercase tracking-[.19em] text-sand"
          >
            {category.parent.label}
          </p>
          <h1 className="my-3 overflow-hidden font-editorial text-[48px] leading-[1.04] tracking-[-.025em] md:text-[64px] xl:text-[68px]">
            <span data-category-title className="block">
              {category.h1}
            </span>
          </h1>
          <p
            data-category-copy
            className="text-base leading-[1.5] text-ivory/90 lg:text-base xl:text-[17px]"
          >
            {category.intro}
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 pb-4 lg:pb-0">
            {[
              [ShieldCheck, "999,9", "čistoća zlata"],
              [Layers, "C. Hafner", "Argor-Heraeus"],
              [PackageCheck, "Originalno", "pakovanje"],
            ].map(([Icon, title, detail]) => {
              const Symbol = Icon as typeof ShieldCheck;
              return (
                <li
                  key={String(title)}
                  data-category-trust
                  className="flex items-center gap-2.5"
                >
                  <Symbol
                    size={32}
                    strokeWidth={1.25}
                    className="shrink-0 text-sand"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] leading-[1.35] sm:text-sm">
                    {String(title)}
                    <span className="block text-ivory/75">
                      {String(detail)}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
