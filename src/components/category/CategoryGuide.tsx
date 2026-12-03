import { ArrowUpRight } from "lucide-react";
import type { Category } from "../../data/categories";

export function CategoryGuide({
  guide,
}: {
  guide: NonNullable<Category["education"]>[number];
}) {
  return (
    <aside
      data-category-guide
      className="relative isolate col-span-full grid overflow-hidden bg-[#160F0A] text-ivory md:grid-cols-[.85fr_1.15fr]"
    >
      <div className="relative h-[210px] overflow-hidden md:h-full md:min-h-[330px]">
        <img
          src="/images/category/commerce/guide-mobile.webp"
          alt="Urednička kompozicija zlata i papira na tamnoj podlozi"
          loading="lazy"
          width="700"
          height="507"
          className="h-full w-full object-cover object-center md:absolute md:inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160F0A] via-transparent to-transparent md:bg-gradient-to-l"
        />
      </div>
      <div className="flex flex-col items-start justify-center px-6 pb-8 pt-2 md:px-9 md:py-10 xl:px-14 xl:py-12">
        <p className="mb-3 text-xs uppercase tracking-[.2em] text-sand">
          Vodič za kupovinu
        </p>
        <h2 className="max-w-[760px] font-editorial text-[32px] leading-[1.08] md:text-[38px] xl:text-[46px]">
          {guide.title}
        </h2>
        <p className="mt-4 max-w-[650px] text-base leading-relaxed text-ivory/75">
          {guide.description}
        </p>
        <a
          href={guide.href}
          className="group mt-6 inline-flex min-h-12 items-center justify-center gap-6 bg-sand px-6 text-sm text-vault transition-colors hover:bg-ivory motion-reduce:transition-none"
        >
          Pročitajte vodič{" "}
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </a>
      </div>
    </aside>
  );
}
