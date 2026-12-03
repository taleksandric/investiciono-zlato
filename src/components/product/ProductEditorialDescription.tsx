import type { ProductDetail } from "../../data/product/types";
export function ProductEditorialDescription({
  detail,
  gold,
  headings,
}: {
  detail: ProductDetail;
  gold: boolean;
  headings: string[];
}) {
  return (
    <section
      id="o-proizvodu"
      className="scroll-mt-[calc(var(--header-height,126px)_+_72px)] overflow-hidden bg-vault text-ivory"
    >
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-[48%_52%]">
        <div
          data-product-mask
          className="relative order-2 h-[230px] overflow-hidden md:order-1 md:h-auto md:min-h-[500px]"
        >
          <picture>
            <source
              media="(max-width:767px)"
              srcSet={
                gold
                  ? "/images/product/editorial/material-mobile.webp"
                  : "/images/manufacturers/engelhard-craftsmanship.webp"
              }
            />
            <img
              data-product-parallax
              src={
                gold
                  ? "/images/product/editorial/material-desktop.webp"
                  : "/images/manufacturers/engelhard-craftsmanship.webp"
              }
              alt={
                gold
                  ? "Urednička ilustracija teksture zlata bez žigova i oznaka"
                  : "Urednička ilustracija graverskog pribora, nije pogon proizvođača"
              }
              width="1536"
              height="1024"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </picture>
        </div>
        <div className="order-1 self-center px-5 py-10 md:order-2 md:px-10 md:py-14 xl:px-16">
          <p
            data-product-reveal
            className="mb-4 text-xs uppercase tracking-[.18em] text-sand"
          >
            O proizvodu
          </p>
          <h2
            data-product-reveal
            className="mb-6 font-editorial text-[38px] leading-[1.08] md:text-[52px]"
          >
            Vrednost u svakom detalju.
          </h2>
          {headings.map((h) => (
            <h3 key={h} className="mb-5 text-sm tracking-[.08em] text-sand">
              {h}
            </h3>
          ))}
          <div
            data-product-reveal
            className="max-w-[62ch] text-base leading-[1.8] text-ivory/85 md:text-[17px] [&_p]:mb-5 [&_p:last-child]:mb-0 [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4"
            dangerouslySetInnerHTML={{ __html: detail.descriptionHtml }}
          />
        </div>
      </div>
    </section>
  );
}
