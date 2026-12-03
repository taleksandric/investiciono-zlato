import { Scale, Gem, Factory, MapPin, Ruler } from "lucide-react";
const icons = {
  Gramaža: Scale,
  Finoća: Gem,
  Brend: Factory,
  "Zemlja porekla": MapPin,
};
export function ProductTechnicalSpecifications({
  attributes,
}: {
  attributes: { label: string; value: string }[];
}) {
  return (
    <section
      id="specifikacije"
      className="scroll-mt-[calc(var(--header-height,126px)_+_72px)] bg-porcelain px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1268px]">
        <div data-product-reveal>
          <p className="mb-3 text-xs uppercase tracking-[.18em] text-espresso/60">
            Tehničke specifikacije
          </p>
          <h2 className="font-editorial text-[38px] leading-[1.08] md:text-[52px]">
            Preciznost u svakom detalju.
          </h2>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-10 md:grid-cols-4 md:gap-8">
          {attributes.map(({ label, value }) => {
            const Icon = icons[label as keyof typeof icons] ?? Ruler;
            return (
              <div
                key={label}
                data-product-reveal
                className="border-t border-sand/65 pt-6"
              >
                <Icon
                  aria-hidden
                  size={40}
                  strokeWidth={1.2}
                  className="mb-4 text-gold"
                />
                <dt className="text-[15px] text-espresso/65">{label}</dt>
                <dd className="mt-2 font-editorial text-[26px] leading-tight md:text-[28px]">
                  {value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
