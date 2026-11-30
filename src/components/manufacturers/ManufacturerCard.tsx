import { ArrowRight } from "lucide-react";
import type { Manufacturer } from "../../data/manufacturers";
export function ManufacturerCard({
  manufacturer: m,
  selected,
  onSelect,
}: {
  manufacturer: Manufacturer;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={`group flex h-full flex-col rounded-[3px] overflow-hidden border bg-ivory/95 transition-colors duration-500 ${selected ? "border-gold" : "border-sand/35 hover:border-gold/70"}`}
      onMouseMove={onSelect}
      onFocus={onSelect}
    >
      <button
        type="button"
        aria-label={`Izdvoji: ${m.name}`}
        aria-pressed={selected}
        onClick={onSelect}
        className="flex h-[100px] w-full items-center justify-center bg-ivory px-3 py-4"
      >
        <span
          className="relative block max-w-full overflow-hidden"
          style={{ width: m.logoFrame.width, height: m.logoFrame.height }}
        >
          <img
            src={m.logo}
            alt={m.name}
            loading="lazy"
            className="absolute max-w-none"
            style={{
              width: m.logoFrame.imageWidth,
              left: m.logoFrame.left,
              top: m.logoFrame.top,
            }}
          />
        </span>
      </button>
      <a
        href={m.href}
        aria-label={`Pogledajte ponudu: ${m.name}`}
        className="block overflow-hidden bg-ivory"
      >
        <img
          src={m.image}
          alt={m.alt}
          width={768}
          height={512}
          loading="lazy"
          decoding="async"
          data-house-photo
          className="h-[160px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transform-none"
        />
      </a>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <p className="text-[13px] uppercase tracking-[.13em] text-espresso/65">
          <span aria-hidden="true" className="mr-2 text-base">
            {
              (
                {
                  Nemačka: "🇩🇪",
                  Švajcarska: "🇨🇭",
                  Austrija: "🇦🇹",
                  "Velika Britanija": "🇬🇧",
                  SAD: "🇺🇸",
                } as Record<string, string>
              )[m.country]
            }
          </span>
          {m.country}
        </p>
        <h3 className="mt-2 font-editorial text-[26px] leading-tight">
          {m.name}
        </h3>
        <p className="mb-4 mt-2 text-[15px] leading-relaxed text-espresso/80">
          {m.description}
        </p>
        <a
          href={m.href}
          className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 border-t border-gold/20 pt-3 text-[15px]"
        >
          Pogledajte ponudu{" "}
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </a>
      </div>
    </article>
  );
}
