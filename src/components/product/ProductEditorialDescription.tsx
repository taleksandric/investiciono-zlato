import type { ProductDetail } from "../../data/product/types";
export function ProductEditorialDescription({
  detail,
  headings,
}: {
  detail: ProductDetail;
  headings: string[];
}) {
  return (
    <section
      id="o-proizvodu"
      className="scroll-mt-[calc(var(--header-height,126px)_+_72px)] overflow-hidden bg-vault text-ivory"
    >
      <div className="mx-auto max-w-[1800px] px-5 py-12 md:px-10 md:py-16 xl:px-12">
        <div className="w-full">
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
            className="text-base leading-[1.8] lg:columns-2 lg:gap-16 [&_p]:break-inside-avoid text-ivory md:text-[18px] [&_p]:mb-5 [&_p:last-child]:mb-0 [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4"
            dangerouslySetInnerHTML={{ __html: detail.descriptionHtml }}
          />
        </div>
      </div>
    </section>
  );
}
