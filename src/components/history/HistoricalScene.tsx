import { ArrowRight } from "lucide-react";
import type { GoldHistoryPeriod } from "../../data/goldHistory";
export function HistoricalScene({
  period,
  index,
}: {
  period: GoldHistoryPeriod;
  index: number;
}) {
  return (
    <article
      id={`history-${period.id}`}
      data-history-scene={index}
      className="grid scroll-mt-56 items-center gap-7 py-7 lg:grid-cols-[.95fr_1fr] lg:gap-16 lg:py-5"
    >
      <figure>
        <div className="overflow-hidden bg-espresso/30">
          <picture>
            <source
              media="(max-width: 767px)"
              data-srcset={period.mobileImage}
            />
            <img
              data-history-image
              data-src={period.supportingImage}
              alt={period.alt}
              width={1200}
              height={700}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/9] lg:aspect-[16/8]"
              decoding="async"
            />
          </picture>
        </div>
        <figcaption className="mt-2 text-[12px] leading-relaxed text-sand/80">
          {index === 4
            ? "Urednička ilustracija"
            : "Istorijska urednička ilustracija"}
          {index === 4
            ? " · prema kataloškoj referenci"
            : " · nije fotografija autentičnog eksponata"}
        </figcaption>
      </figure>
      <div className="max-w-[650px]">
        <p
          data-history-date
          className="mb-3 text-[14px] uppercase tracking-[.13em] text-sand"
        >
          {period.date}
        </p>
        <div className="overflow-hidden py-1">
          <h3
            data-history-title
            className="font-editorial text-[36px] leading-[1.08] lg:text-[44px]"
          >
            {period.title}
          </h3>
        </div>
        <p
          data-history-description
          className="mt-4 text-[17px] leading-relaxed text-ivory/80"
        >
          {period.description}
        </p>
        {period.cta && (
          <a
            href={period.cta.href}
            className="group mt-5 inline-flex min-h-11 items-center gap-4 text-[16px] text-sand"
          >
            <span className="underline decoration-gold/60 underline-offset-8">
              {period.cta.label}
            </span>
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
            />
          </a>
        )}
      </div>
    </article>
  );
}
