import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { GoldPriceChart } from "../ui/GoldPriceChart";
import { formatGoldPrice } from "../../data/goldMarketData";
import { useGoldMarket } from "../../hooks/useGoldMarket";
import { url } from "../../data/navigation";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { animateGoldMarket } from "../../animations/goldMarket";
export function LiveGoldMarket() {
  const root = useRef<HTMLElement>(null),
    reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useLayoutEffect(() => {
    if (root.current) return animateGoldMarket(root.current, reduced);
  }, [reduced]);
  const { quote, error, stale } = useGoldMarket();
  const [currency, setCurrency] = useState<"EUR" | "RSD">("EUR");
  return (
    <section
      ref={root}
      aria-labelledby="gold-market-title"
      className="relative isolate overflow-hidden bg-ivory px-6 pb-8 pt-14 text-espresso md:px-12 md:pb-12 md:pt-20 xl:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b from-espresso/10 to-transparent"
      />
      <div className="relative mx-auto grid max-w-[1800px] gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] xl:gap-x-20">
        <div className="lg:col-start-1 lg:row-start-1">
          <p
            data-market-eyebrow
            className="mb-6 flex items-center gap-5 text-[11px] font-medium tracking-[.24em]"
          >
            TRŽIŠTE ZLATA
            <span className="h-px w-14 bg-gold" />
          </p>
          <h2
            id="gold-market-title"
            className="flex flex-col font-editorial text-[46px] leading-[1.02] tracking-[-.025em] sm:text-[58px] lg:text-[clamp(44px,4.1vw,74px)]"
          >
            <span className="-my-[.2em] overflow-hidden py-[.2em]">
              <span data-market-heading className="block">
                Vrednost u
              </span>
            </span>
            <span className="-my-[.2em] overflow-hidden py-[.2em]">
              <em data-market-heading className="block font-normal text-gold">
                realnom vremenu.
              </em>
            </span>
          </h2>
          <div data-market-quote className="mt-8 md:mt-10">
            <p className="text-sm sm:text-base">
              Trenutna berzanska cena zlata
            </p>
            <div
              role="group"
              aria-label="Valuta cene"
              className="mt-3 flex gap-2"
            >
              {(["EUR", "RSD"] as const).map((c) => (
                <button
                  key={c}
                  aria-pressed={currency === c}
                  onClick={() => setCurrency(c)}
                  className={`min-h-11 px-4 text-xs ${currency === c ? "bg-espresso text-ivory" : "border border-espresso/20"}`}
                >
                  {c}/g
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-4 min-h-24">
              {currency === "RSD" ? (
                <p className="max-w-sm text-sm leading-relaxed">
                  RSD cena nije dostupna: zvanični srednji kurs NBS još nije
                  povezan.
                </p>
              ) : quote ? (
                <p>
                  <span className="font-editorial text-[64px] leading-none tabular-nums">
                    {formatGoldPrice(quote.price)}
                  </span>{" "}
                  <span>EUR/g</span>
                </p>
              ) : (
                <p>
                  {error
                    ? "Cena trenutno nije dostupna."
                    : "Učitavanje berzanske cene…"}
                </p>
              )}
              {stale && (
                <p className="mt-3 text-xs text-espresso/65">
                  Poslednji poznati podatak — osvežavanje kasni.
                </p>
              )}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-espresso/60">
              Izvor:{" "}
              <a href="https://gold-api.com/" className="underline">
                Gold API
              </a>
              {quote && (
                <>
                  {" "}
                  · Podatak izvora:{" "}
                  {new Date(quote.timestamp).toLocaleString("sr-Latn-RS", {
                    timeZone: "Europe/Belgrade",
                  })}{" "}
                  (Beograd)
                  <br />
                  Poslednje uspešno preuzimanje:{" "}
                  {new Date(quote.fetchedAt).toLocaleString("sr-Latn-RS", {
                    timeZone: "Europe/Belgrade",
                  })}{" "}
                  (Beograd)
                </>
              )}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-espresso/60">
              Izvor ne dostavlja status otvorenog ili zatvorenog tržišta. Tokom
              zatvaranja prikazuje se poslednji dostupan podatak.
            </p>
          </div>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:pt-1">
          <GoldPriceChart currency={currency} />
        </div>
        <div data-market-support className="lg:col-start-1 lg:row-start-2">
          <a
            href={url("/cena-zlata")}
            className="editorial-link group inline-flex min-h-11 items-center gap-3 text-sm font-medium underline decoration-gold underline-offset-8"
          >
            Detaljna analiza cene zlata
            <ArrowRight
              size={17}
              strokeWidth={1.4}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-espresso/60">
            Berzanska cena je informativna i razlikuje se od maloprodajne cene
            poluga i dukata.
          </p>
        </div>
        <div className="relative -mx-6 -mb-8 h-[220px] overflow-hidden md:-mx-12 md:-mb-12 md:h-[260px] lg:col-start-1 lg:row-start-3 lg:-mr-12 xl:-ml-20">
          <img
            data-market-photo
            src="/images/market/gold-market-editorial.webp"
            alt="Zlatna poluga na travertinu u toplom dnevnom svetlu — urednička interpretacija"
            width="1536"
            height="1024"
            loading="lazy"
            className="market-editorial-photo h-full w-full object-cover object-[center_65%]"
          />
        </div>
      </div>
    </section>
  );
}
