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
      className={`group flex h-full flex-col overflow-hidden border bg-porcelain transition-colors duration-500 ${selected ? "border-gold/50" : "border-espresso/10 hover:border-gold/40"}`}
      onMouseMove={onSelect}
      onFocus={onSelect}
    >
      <button
        type="button"
        aria-label={`Izdvoji: ${m.name}`}
        aria-pressed={selected}
        onClick={onSelect}
        className="flex h-[96px] w-full items-center justify-center bg-porcelain px-3 py-4"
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
        className="block overflow-hidden bg-porcelain"
      >
        <img
          src={m.image}
          alt={m.alt}
          width={768}
          height={512}
          loading="lazy"
          decoding="async"
          data-house-photo
          className="h-[200px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transform-none"
        />
      </a>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <p className="flex min-h-4 items-center gap-2 text-[12px] leading-none uppercase tracking-[.1em] text-espresso/65">
          <img
            src={`/images/flags/${({ Nemačka: "de", Švajcarska: "ch", Austrija: "at", "Velika Britanija": "gb", SAD: "us" } as Record<string, string>)[m.country]}.svg`}
            alt=""
            aria-hidden="true"
            width={22}
            height={16}
            className="block h-4 w-[22px] shrink-0 object-contain"
          />
          <span className="relative top-px">{m.country}</span>
        </p>
        <h3 className="mt-2 font-editorial text-[24px] leading-tight">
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
