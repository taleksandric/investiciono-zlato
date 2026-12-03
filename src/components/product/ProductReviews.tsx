import { useState } from "react";
import { Star, ArrowUpRight } from "lucide-react";
import { reviewSummary } from "../../utils/productContent.mjs";
export type ProductReview = {
  id: string;
  name: string;
  title?: string;
  date?: string;
  content: string;
  rating?: number;
  verifiedPurchase?: boolean;
};
export function ProductReviews({
  reviews,
  onWrite,
}: {
  reviews: ProductReview[];
  onWrite: () => void;
}) {
  const [shown, setShown] = useState(4),
    summary = reviewSummary(reviews);
  return (
    <section
      id="recenzije"
      className="scroll-mt-[calc(var(--header-height,126px)_+_72px)] bg-porcelain px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1100px]">
        <p
          data-product-reveal
          className="mb-3 text-xs uppercase tracking-[.18em] text-espresso/60"
        >
          Recenzije proizvoda
        </p>
        <h2
          data-product-reveal
          className="font-editorial text-[38px] leading-[1.08] md:text-[52px]"
        >
          Iskustva naših kupaca.
        </h2>
        {summary && (
          <div className="mt-8 flex flex-wrap items-start gap-8">
            <p className="font-editorial text-5xl">
              {summary.average.toLocaleString("sr-Latn-RS", {
                maximumFractionDigits: 1,
              })}
              <span className="ml-3 text-base">
                / 5 · {summary.count} recenzija
              </span>
            </p>
            <div className="min-w-52">
              {summary.distribution.map((r) => (
                <div key={r.stars} className="flex items-center gap-3 text-sm">
                  <span>{r.stars} ★</span>
                  <meter
                    aria-label={`${r.stars} zvezdica`}
                    value={r.count}
                    min={0}
                    max={summary.count}
                    className="accent-gold"
                  />
                  <span>{r.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {!reviews.length ? (
          <div className="mt-8 border-t border-sand/60 pt-7">
            <Star size={40} strokeWidth={1.2} className="mb-4 text-gold" />
            <h3 className="font-editorial text-[28px] md:text-[32px]">
              Budite prvi koji će oceniti ovaj proizvod.
            </h3>
            <p className="mt-3 text-base leading-relaxed text-espresso/70">
              Podelite svoje iskustvo i pomozite drugim kupcima pri izboru.
            </p>
          </div>
        ) : (
          <div className="mt-8">
            {reviews.slice(0, shown).map((r) => (
              <article key={r.id} className="border-t border-sand/50 py-7">
                <div className="flex flex-wrap gap-4">
                  <p>{r.name}</p>
                  {r.date && (
                    <time dateTime={r.date} className="text-espresso/60">
                      {new Date(r.date).toLocaleDateString("sr-Latn-RS")}
                    </time>
                  )}
                  {r.verifiedPurchase === true && (
                    <span>Potvrđena kupovina</span>
                  )}
                </div>
                {r.rating != null && (
                  <p
                    className="mt-2 text-gold"
                    aria-label={`Ocena ${r.rating} od 5`}
                  >
                    {"★".repeat(Math.round(r.rating))}
                  </p>
                )}
                {r.title && (
                  <h3 className="mt-3 font-editorial text-2xl">{r.title}</h3>
                )}
                <p className="mt-3 max-w-[70ch] text-[17px] leading-relaxed">
                  {r.content}
                </p>
              </article>
            ))}
            {shown < reviews.length && (
              <button
                onClick={() => setShown((n) => n + 4)}
                className="min-h-12 underline underline-offset-4"
              >
                Prikaži još recenzija
              </button>
            )}
          </div>
        )}
        <button
          onClick={onWrite}
          className="mt-7 inline-flex min-h-12 items-center gap-6 bg-espresso px-6 text-base text-ivory"
        >
          Napišite recenziju <ArrowUpRight size={22} />
        </button>
      </div>
    </section>
  );
}
