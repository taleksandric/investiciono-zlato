import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ShoppingBag } from "lucide-react";
import type { Product } from "../../data/products";
import { preferences } from "../../data/investment";
import type { InvestmentPlan } from "../../hooks/useInvestmentPlan";
import { InvestmentSummary } from "./InvestmentSummary";
import { InvestmentProductCard } from "./InvestmentProductCard";
import { useMediaQuery } from "../../hooks/useMediaQuery";
export function InvestmentResults({
  plan: p,
  onQuick,
  onCustomize,
  onAdd,
}: {
  plan: InvestmentPlan;
  onQuick: (p: Product) => void;
  onCustomize: () => void;
  onAdd: () => void;
}) {
  const root = useRef<HTMLDivElement>(null),
    previous = useRef<Map<string, DOMRect>>(new Map()),
    images = useRef<Map<string, HTMLElement>>(new Map()),
    reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const signature = p.summary.rows.map((r) => r.product.id).join("|");
  useLayoutEffect(() => {
    const nodes = root.current?.querySelectorAll<HTMLElement>(
      "[data-investment-product]",
    );
    const next = new Map<string, DOMRect>();
    const tweens: gsap.core.Tween[] = [];
    const nextImages = new Map<string, HTMLElement>();
    const exits: HTMLElement[] = [];
    const liveIds = new Set(
      Array.from(nodes ?? []).map((el) => el.dataset.investmentProduct),
    );
    if (!reduced && root.current) {
      images.current.forEach((clone, id) => {
        const rect = previous.current.get(id);
        if (liveIds.has(id) || !rect) return;
        clone.removeAttribute("data-investment-product");
        clone.setAttribute("aria-hidden", "true");
        clone.inert = true;
        Object.assign(clone.style, {
          position: "absolute",
          left: `${rect.left}px`,
          top: `${rect.top}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
          pointerEvents: "none",
          zIndex: "2",
          background: "#FCFAF7",
        });
        root.current!.appendChild(clone);
        exits.push(clone);
        tweens.push(
          gsap.to(clone, {
            opacity: 0,
            y: -5,
            duration: 0.18,
            onComplete: () => clone.remove(),
          }),
        );
      });
    }
    nodes?.forEach((el) => {
      const id = el.dataset.investmentProduct!,
        bounds = el.getBoundingClientRect(),
        base = root.current!.getBoundingClientRect(),
        rect = new DOMRect(
          bounds.left - base.left,
          bounds.top - base.top,
          bounds.width,
          bounds.height,
        ),
        old = previous.current.get(id);
      next.set(id, rect);
      nextImages.set(id, el.cloneNode(true) as HTMLElement);
      if (!reduced)
        tweens.push(
          gsap.fromTo(
            el,
            {
              x: old ? old.left - rect.left : 0,
              y: old ? old.top - rect.top : 8,
              opacity: old ? 1 : 0,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
          ),
        );
    });
    previous.current = next;
    images.current = nextImages;
    return () => {
      tweens.forEach((t) => t.kill());
      exits.forEach((el) => el.remove());
    };
  }, [signature, reduced]);
  return (
    <div ref={root} className="relative bg-porcelain text-espresso">
      <div className="p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-editorial text-[32px] leading-tight xl:text-4xl">
            Predlog vaše investicije
          </h3>
          <span className="text-sm text-espresso/65">
            {p.manual
              ? "Ručni izbor"
              : preferences.find((o) => o.id === p.preference)?.title}
          </span>
        </div>
        <div
          className={`grid gap-5 ${p.summary.rows.length === 1 ? "grid-cols-1" : p.summary.rows.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          {p.summary.rows.map((r) => (
            <InvestmentProductCard
              key={r.product.id}
              {...r}
              single={p.summary.rows.length === 1}
              onQuick={onQuick}
            />
          ))}
        </div>
        {p.summary.rows.length === 0 && (
          <p className="py-6 text-base leading-relaxed">
            {p.budget === null
              ? "Unesite ispravan budžet."
              : "Za ovaj budžet nema dostupne kombinacije."}{" "}
            <a
              href="https://investiciono-zlato.rs/zlatne-plocice.html"
              className="underline decoration-gold underline-offset-4"
            >
              Pogledajte pločice
            </a>
          </p>
        )}
      </div>
      <div className="bg-espresso p-5 text-ivory sm:p-6">
        <InvestmentSummary plan={p} />
        {(p.error || p.summary.errors[0]) && (
          <p role="alert" className="mt-4 text-sm">
            {p.error || p.summary.errors[0]}
          </p>
        )}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
          <button
            disabled={!p.summary.valid}
            onClick={onAdd}
            className="flex min-h-14 flex-1 items-center justify-center gap-3 bg-sand px-5 text-base text-vault transition-colors hover:bg-ivory disabled:opacity-40"
          >
            <ShoppingBag size={23} />
            Dodaj sve u korpu
          </button>
          <button
            onClick={onCustomize}
            disabled={p.budget === null}
            className="min-h-12 text-base underline decoration-sand/60 underline-offset-4 disabled:opacity-40"
          >
            Prilagodite kombinaciju
          </button>
        </div>
        {p.manual && (
          <button
            onClick={p.restore}
            className="mt-2 min-h-11 text-sm underline underline-offset-4"
          >
            Vrati automatski predlog
          </button>
        )}
        <p className="mt-3 text-xs leading-relaxed text-sand">
          Snimak kataloga 29.11.2026. · lokalna demo korpa. Dostava i dodatni
          troškovi nisu uključeni. Predlog nije finansijski savet niti garancija
          prinosa.
        </p>
      </div>
    </div>
  );
}
