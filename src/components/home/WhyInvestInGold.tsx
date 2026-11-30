import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { whyInvestInGold as content } from "../../data/whyInvestInGold";
import { revealWhyGold } from "../../animations/whyInvestInGold";
export function WhyInvestInGold() {
  const root = useRef<HTMLElement>(null),
    reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useLayoutEffect(() => {
    if (root.current) return revealWhyGold(root.current, reduced);
  }, [reduced]);
  return (
    <section
      ref={root}
      id="why-invest-in-gold"
      aria-labelledby="why-gold-title"
      className="overflow-hidden bg-ivory px-5 py-12 text-espresso md:px-10 lg:py-16 xl:px-16"
    >
      <div className="mx-auto grid max-w-[1600px] items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <p
            data-why-eyebrow
            className="text-xs uppercase tracking-[.2em] sm:text-sm"
          >
            {content.eyebrow}
          </p>
          <div className="mt-5 overflow-hidden pb-2">
            <h2
              id="why-gold-title"
              data-why-heading
              className="max-w-[680px] font-editorial text-[42px] leading-[1.05] sm:text-[52px] xl:text-[60px]"
            >
              {content.heading.slice(0, -"u svoju budućnost".length)}
              <em className="font-normal text-gold">u svoju budućnost</em>
            </h2>
          </div>
          <div className="mt-5 max-w-[660px] space-y-5 text-[17px] leading-[1.7] xl:text-lg">
            {content.paragraphs.map((text, i) => (
              <p data-why-copy key={i} data-source-id={`P${21 + i}`}>
                {i === 0 ? (
                  <>
                    <strong className="font-medium">Investiciono zlato </strong>
                    {text.slice("Investiciono zlato ".length)}
                  </>
                ) : (
                  text
                )}
              </p>
            ))}
          </div>
          <a
            data-why-copy
            href={content.cta.href}
            className="group mt-6 inline-flex min-h-14 items-center justify-between gap-5 bg-espresso px-5 py-3 text-base text-ivory transition-colors hover:bg-vault sm:px-7"
          >
            {content.cta.label}
            <ArrowRight
              size={20}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <p className="mt-4 max-w-[620px] text-xs leading-relaxed text-espresso/65">
            Originalni tekst sa postojećeg sajta, prenet radi SEO pregleda.
            Tvrdnje o sigurnosti i rastu vrednosti čekaju klijentsku proveru;
            nisu garancija budućeg prinosa.
          </p>
        </div>
        <figure className="min-w-0 self-stretch lg:pt-4">
          <div
            data-why-curtain
            className="relative aspect-square overflow-hidden bg-sand/20 lg:h-[calc(100%-2rem)] lg:min-h-[640px] lg:aspect-auto"
          >
            <picture>
              <source
                media="(max-width: 1023px)"
                srcSet="/images/editorial/why-invest-in-gold/hands-mobile.webp"
              />
              <img
                data-why-photo
                src="/images/editorial/why-invest-in-gold/hands-desktop.webp"
                alt="Ruke pažljivo drže zlatni dukat iznad svetlog kamena i lana — urednička ilustracija"
                width={1024}
                height={1536}
                loading="lazy"
                decoding="async"
                className="absolute -top-[3%] left-0 h-[106%] w-full object-cover object-center"
              />
            </picture>
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-espresso/60">
            AI urednička ilustracija prema kataloškoj referenci dukata Franc
            Jozef; nije fotografija proizvoda za prodaju.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
