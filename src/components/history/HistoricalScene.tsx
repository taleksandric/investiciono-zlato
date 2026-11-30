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
      className="grid scroll-mt-56 items-center gap-7 py-7 lg:grid-cols-[.95fr_1fr] lg:gap-16 lg:py-5 group-data-[mode=mobile]/history:relative group-data-[mode=mobile]/history:block group-data-[mode=mobile]/history:h-[var(--history-scene-height)] group-data-[mode=mobile]/history:py-0"
    >
      <figure className="group-data-[mode=mobile]/history:absolute group-data-[mode=mobile]/history:inset-x-0 group-data-[mode=mobile]/history:top-0">
        <div className="overflow-hidden bg-espresso/30 group-data-[mode=mobile]/history:[mask-image:linear-gradient(black_65%,transparent)]">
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
              className="aspect-[4/3] w-full object-cover md:aspect-[16/9] lg:aspect-[16/8] group-data-[mode=mobile]/history:h-[var(--history-photo-height)] group-data-[mode=mobile]/history:aspect-auto"
              decoding="async"
            />
          </picture>
        </div>
        <figcaption className="mt-2 text-[12px] leading-relaxed text-sand/80 group-data-[mode=mobile]/history:hidden">
          {index === 4
            ? "Urednička ilustracija"
            : "Istorijska urednička ilustracija"}
          {index === 4
            ? " · prema kataloškoj referenci"
            : " · nije fotografija autentičnog eksponata"}
        </figcaption>
      </figure>
      <div
        data-history-copy
        className="max-w-[650px] group-data-[mode=mobile]/history:absolute group-data-[mode=mobile]/history:inset-x-0 group-data-[mode=mobile]/history:bottom-2"
      >
        <p
          data-history-date
          className="mb-3 text-[14px] uppercase tracking-[.13em] text-sand group-data-[mode=mobile]/history:mb-2 group-data-[mode=mobile]/history:text-[12px]"
        >
          {period.date}
        </p>
        <div className="overflow-hidden py-1">
          <h3
            data-history-title
            className="font-editorial text-[36px] leading-[1.08] lg:text-[44px] group-data-[mode=mobile]/history:text-[34px]"
          >
            {period.title}
          </h3>
        </div>
        <p
          data-history-description
          className="mt-4 text-[17px] leading-relaxed text-ivory/80 group-data-[mode=mobile]/history:mt-2 group-data-[mode=mobile]/history:text-[16px] group-data-[mode=mobile]/history:leading-[1.45]"
        >
          {period.description}
        </p>
        <p className="mt-3 hidden text-[11px] text-sand/75 group-data-[mode=mobile]/history:block">
          Urednička ilustracija ·{" "}
          {index === 4 ? "prema katalogu" : "istorijska interpretacija"}
        </p>
        {period.cta && (
          <a
            href={period.cta.href}
            className="group mt-5 group-data-[mode=mobile]/history:mt-2 inline-flex min-h-11 items-center gap-4 text-[16px] text-sand"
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
