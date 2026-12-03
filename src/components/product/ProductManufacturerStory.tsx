import { ArrowUpRight } from "lucide-react";
import type { Manufacturer } from "../../data/manufacturers";
export function ProductManufacturerStory({
  manufacturer,
  html,
  why,
}: {
  manufacturer: Manufacturer;
  html: string;
  why?: { title: string; html: string };
}) {
  return (
    <section
      id="proizvodjac"
      className="scroll-mt-[calc(var(--header-height,126px)_+_72px)] px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto grid max-w-[1268px] items-start gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-height,126px)_+_90px)]">
          <div
            data-product-mask
            className="h-[210px] overflow-hidden sm:h-[280px] lg:h-[400px]"
          >
            <img
              data-product-parallax
              src="/images/manufacturers/engelhard-craftsmanship.webp"
              alt="Urednička ilustracija graverskog pribora — nije fotografija fabrike"
              width="900"
              height="600"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-4 text-sm text-espresso/60">
            {manufacturer.country}
          </p>
        </div>
        <div className="min-w-0">
          <img
            src={manufacturer.logo}
            alt={manufacturer.name}
            width="180"
            height="72"
            loading="lazy"
            className="mb-6 h-14 w-44 object-contain object-left"
          />
          <p
            data-product-reveal
            className="mb-3 text-xs uppercase tracking-[.18em] text-espresso/60"
          >
            Iza svakog grama
          </p>
          <h2
            data-product-reveal
            className="mb-6 font-editorial text-[42px] leading-[1.05] md:text-[56px]"
          >
            {manufacturer.name}
          </h2>
          <div
            className="max-w-[65ch] text-base leading-[1.8] text-espresso/80 md:text-[17px] [&_p]:mb-5 [&_h3]:mb-4 [&_h3]:text-sm [&_h3]:tracking-[.08em] [&_a]:underline [&_a]:decoration-gold"
            dangerouslySetInnerHTML={{ __html: html }}
          />
          <a
            href={manufacturer.href}
            className="group mt-2 inline-flex min-h-12 items-center gap-4 border-b border-gold pb-2 text-base"
          >
            Pogledajte sve proizvode proizvođača{" "}
            <ArrowUpRight
              size={22}
              className="shrink-0 transition-transform group-hover:-translate-y-1 motion-reduce:transform-none"
            />
          </a>
        </div>
      </div>
      {why?.html && (
        <div className="mx-auto mt-12 max-w-[1268px] border-t border-sand/60 pt-10">
          <h2 className="mb-6 font-editorial text-[34px] md:text-[42px]">
            {why.title}
          </h2>
          <div
            className="max-w-[85ch] text-base leading-[1.7] text-espresso/80 md:text-[17px] [&_li]:mb-3 [&_li]:pl-2 [&_ul]:ml-5 [&_ul]:list-disc [&_li::marker]:text-gold [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: why.html }}
          />
        </div>
      )}
    </section>
  );
}
