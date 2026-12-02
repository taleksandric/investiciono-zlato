import { ArrowRight } from "lucide-react";
import type { Category } from "../../data/categories";

export function CategoryGuide({
  guide,
}: {
  guide: NonNullable<Category["education"]>[number];
}) {
  return (
    <aside
      data-category-guide
      className="relative isolate col-span-full overflow-hidden bg-vault text-ivory"
    >
      <picture className="absolute inset-0 -z-10">
        <source
          media="(max-width: 639px)"
          srcSet="/images/category/commerce/guide-mobile.webp"
        />
        <img
          src="/images/category/commerce/guide-desktop.webp"
          alt=""
          loading="lazy"
          width="1800"
          height="600"
          className="h-full w-full object-cover opacity-45 sm:opacity-80"
        />
      </picture>
      <div className="flex min-h-[190px] flex-col justify-center gap-4 px-6 py-7 sm:pl-[33%] sm:pr-8 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex-1">
          <p className="mb-2 text-xs uppercase tracking-[.18em] text-sand">
            Vodič za kupovinu
          </p>
          <h2 className="font-editorial text-[28px] leading-tight lg:text-[34px]">
            {guide.title}
          </h2>
          <p className="mt-2 max-w-[680px] text-[15px] leading-relaxed text-ivory/80">
            {guide.description}
          </p>
        </div>
        <a
          href={guide.href}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-4 self-start border border-sand/70 px-5 text-sm transition-colors hover:bg-ivory hover:text-vault lg:self-center"
        >
          Pročitajte vodič <ArrowRight size={20} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
