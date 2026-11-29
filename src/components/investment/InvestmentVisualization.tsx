import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
export function InvestmentVisualization({ plan }: { plan: InvestmentPlan }) {
  return (
    <figure
      className="relative aspect-[3/2] overflow-hidden sm:aspect-[2/1]"
      aria-label="Izabrani proizvodi na ilustrativnom arhitektonskom postolju"
    >
      <img
        src="/images/investment/showroom.webp"
        alt=""
        width="1536"
        height="1024"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {plan.eligible.slice(0, 3).map((p, i) => (
        <div
          key={p.id}
          aria-hidden={!plan.selection[p.id]}
          className="absolute bottom-[34%] flex w-[28%] flex-col items-center transition-all duration-500 ease-out sm:bottom-[30%]"
          style={{
            left: `${5 + i * 31}%`,
            opacity: plan.selection[p.id] ? 1 : 0,
            transform: `translateY(${plan.selection[p.id] ? 0 : 8}px)`,
          }}
        >
          <div className="relative h-28 w-[72px] rounded-sm shadow-[0_12px_12px_-10px_#000] sm:h-40 sm:w-[102px]">
            <div className="relative h-full w-full overflow-hidden rounded-sm">
              <img
                src={p.image}
                alt={p.name}
                className={
                  p.id === "gold-10g"
                    ? "absolute -left-[100%] -top-[20%] h-[139%] w-[302%] max-w-none"
                    : "absolute -left-[43%] -top-[10%] h-[119%] w-[188%] max-w-none"
                }
              />
            </div>
          </div>
          <span className="absolute top-full mt-3 text-xs text-ivory">
            {p.grams} g · × {plan.selection[p.id] ?? 0}
          </span>
        </div>
      ))}
      <figcaption className="absolute bottom-3 left-4 right-4 text-[10px] text-sand">
        Originalne fotografije proizvoda · ilustrativno okruženje
      </figcaption>
    </figure>
  );
}
