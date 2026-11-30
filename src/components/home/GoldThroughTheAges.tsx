import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { goldHistory } from "../../data/goldHistory";
import { HistoricalTimeline } from "../history/HistoricalTimeline";
import { HistoricalScene } from "../history/HistoricalScene";
import { HistoricalImageLayers } from "../history/HistoricalImageLayers";
import { goldHistoryScroll } from "../../animations/goldHistoryScroll";
export function GoldThroughTheAges() {
  const root = useRef<HTMLElement>(null);
  useEffect(
    () => (root.current ? goldHistoryScroll(root.current) : undefined),
    [],
  );
  return (
    <section
      ref={root}
      id="gold-history"
      aria-labelledby="gold-history-heading"
      className="relative bg-vault text-ivory"
    >
      <div className="relative">
        <HistoricalImageLayers />
        <div className="relative mx-auto max-w-[1800px] px-6 pt-16 md:px-12 md:pt-20 xl:px-20">
          <div className="relative z-10 max-w-[850px] lg:w-[58%]">
            <p
              data-history-entrance
              className="mb-5 text-[13px] uppercase tracking-[.2em] text-sand"
            >
              Zlato kroz vekove
            </p>
            <div className="overflow-hidden py-1">
              <h2
                id="gold-history-heading"
                data-history-heading
                className="font-editorial text-[43px] leading-[1.06] md:text-[56px] xl:text-[64px]"
              >
                Vekovi prolaze. <em className="text-gold">Zlato ostaje.</em>
              </h2>
            </div>
            <h3
              data-history-entrance
              className="mb-4 mt-7 text-[18px] leading-relaxed text-sand"
            >
              Investiciono zlato cena - zlato kao čuvar vrednosti
            </h3>
            <div
              data-history-entrance
              className="max-w-[730px] space-y-4 text-[17px] leading-relaxed text-ivory/80 lg:text-[18px]"
            >
              <p>
                Zlato ima neprikosnoveni status skladišta i čuvara vrednosti,
                jer je nepromenljivih karakteristika i ne može se štampati.
                Tokom istorije zlato je mnogim civilizacijama pružalo
                finansijsku stabilnost i prosperitet, a i danas je jedan od
                najsigurnijih načina ulaganja.
              </p>
              <p>
                <a
                  href="https://investiciono-zlato.rs/cena-zlata"
                  className="text-sand underline underline-offset-4"
                >
                  Cena zlata{" "}
                </a>{" "}
                zavisi od trenutnog stanja na globalnoj berzi, koja diktira i to
                kako će izgledati{" "}
                <strong>cena investicionog zlata u Srbiji.</strong> Prodaja
                investicionog zlata omogućava investitorima da zaštite svoju
                imovinu, jer je zlato globalno priznat i likvidan oblik imovine.
              </p>
            </div>
            <a
              data-history-entrance
              href="https://investiciono-zlato.rs/cena-zlata"
              className="group mt-5 inline-flex min-h-11 items-center gap-4 text-[16px] text-sand"
            >
              <span className="underline decoration-gold/60 underline-offset-8">
                Saznajte više o ceni zlata
              </span>
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1800px] px-6 pb-12 md:px-12 xl:px-20">
        <div className="flex justify-end py-4">
          <a
            href="#gold-history-end"
            data-history-skip
            className="inline-flex min-h-11 items-center gap-2 text-[14px] text-sand underline underline-offset-4"
          >
            Preskočite istorijski pregled <ArrowDown size={16} />
          </a>
        </div>
        <div data-history-stage className="group/history relative bg-vault">
          <HistoricalTimeline />
          <div data-history-scenes>
            {goldHistory.map((period, index) => (
              <HistoricalScene key={period.id} period={period} index={index} />
            ))}
          </div>
        </div>
        <div
          id="gold-history-end"
          tabIndex={-1}
          className="mx-auto max-w-[780px] scroll-mt-36 space-y-6 pb-6 pt-12 text-center text-[17px] leading-relaxed text-ivory/75 md:pt-14 lg:text-[18px]"
        >
          <p>
            Ukoliko se pitate{" "}
            <strong>gde kupiti investiciono zlato u Srbiji,</strong> na pravom
            ste mestu! Nudimo vam najbolje uslove kupovine, sa cenama koje u
            potpunosti prate globalnu vrednost zlata. Ulaganje u investiciono
            zlato pruža sigurnost i zaštitu kapitala, posebno u vremenima
            ekonomske nestabilnosti.
          </p>
          <p className="font-editorial text-[27px] leading-[1.2] text-ivory md:text-[32px]">
            Pogledajte našu ponudu, kontaktirajte nas za investiciono zlato u
            Beogradu i uverite se u transparentnost našeg poslovanja!
          </p>
          <a
            href="https://investiciono-zlato.rs/investiciono-zlato.html"
            className="group inline-flex min-h-12 items-center justify-center gap-6 bg-sand px-7 py-3 text-[16px] text-vault transition-colors hover:bg-ivory"
          >
            Pogledajte ponudu{" "}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
