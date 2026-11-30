import { useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  Phone,
  MessagesSquare,
  ShieldCheck,
  Handshake,
} from "lucide-react";
import { serviceBenefits, consultationContact } from "../../data/consultation";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { revealPrivateService } from "../../animations/privateClientService";
const icons = { MessagesSquare, ShieldCheck, Handshake };
export function PrivateClientService({
  onConsultation,
}: {
  onConsultation: () => void;
}) {
  const root = useRef<HTMLElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  useLayoutEffect(() => {
    if (root.current) return revealPrivateService(root.current, reduced);
  }, [reduced]);
  return (
    <section
      ref={root}
      id="private-client-service"
      aria-labelledby="private-service-title"
      className="relative isolate overflow-hidden bg-ivory text-espresso"
    >
      <div className="mx-auto grid max-w-[1800px] px-6 py-12 md:px-12 xl:grid-cols-[45%_55%] xl:py-14 xl:px-20">
        <div className="relative z-10 xl:col-start-1 xl:row-start-1 xl:pr-6">
          <p
            data-service-copy
            className="text-[13px] uppercase tracking-[.23em]"
          >
            INDIVIDUALNI PRISTUP
          </p>
          <div className="mt-5 overflow-hidden pb-2">
            <h2
              id="private-service-title"
              data-service-heading
              className="font-editorial text-[44px] leading-[1.02] sm:text-[54px] lg:text-[56px] xl:text-[64px]"
            >
              Svaka investicija{" "}
              <em className="font-normal text-gold">počinje razgovorom.</em>
            </h2>
          </div>
          <p
            data-service-copy
            className="mt-4 max-w-[590px] text-base leading-relaxed xl:text-[17px] xl:text-lg"
          >
            Bilo da prvi put kupujete investiciono zlato ili želite da proširite
            postojeću kolekciju, naš tim je tu da vam pomogne pri izboru.
          </p>
        </div>
        <figure className="relative my-7 -mx-6 md:-mx-12 xl:absolute xl:inset-y-0 xl:left-[45%] xl:right-0 xl:m-0">
          <div
            data-service-curtain
            className="relative aspect-[3/2] overflow-hidden xl:h-full xl:aspect-auto xl:[mask-image:linear-gradient(to_right,transparent,black_16%)]"
          >
            <picture>
              <source
                media="(max-width: 1279px)"
                srcSet="/images/editorial/private-client-service/conversation-mobile.webp"
              />
              <img
                data-service-photo
                src="/images/editorial/private-client-service/conversation-desktop.webp"
                alt="Urednička ilustracija privatnog razgovora sa klijentom; prikazani ljudi i prostor nisu zaposleni niti poslovnica Zlatnog Standarda."
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
                className="absolute -top-[2%] h-[104%] w-full object-cover object-center xl:object-[70%_center]"
              />
            </picture>
          </div>
        </figure>
        <div className="relative z-10 xl:col-start-1 xl:row-start-2 xl:mt-6 xl:pr-6">
          <ul data-service-benefits className="divide-y divide-gold/20">
            {serviceBenefits.map((benefit) => {
              const Icon = icons[benefit.icon];
              return (
                <li
                  key={benefit.title}
                  className="flex items-center gap-5 py-4 first:pt-0"
                >
                  <Icon
                    aria-hidden="true"
                    size={40}
                    strokeWidth={1.35}
                    className="shrink-0 text-gold"
                  />
                  <div>
                    <h3 className="font-editorial text-[22px] font-semibold leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-espresso/80">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div data-service-copy className="mt-5">
            <button
              onClick={onConsultation}
              className="group inline-flex min-h-14 w-full items-center justify-between gap-6 bg-espresso px-6 py-4 text-[17px] text-ivory transition-colors hover:bg-vault sm:w-auto sm:min-w-[320px]"
            >
              Zakažite konsultaciju
              <ArrowRight
                aria-hidden="true"
                size={21}
                className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transform-none"
              />
            </button>
            <a
              href={consultationContact.href}
              className="mt-3 flex min-h-11 w-fit items-center gap-3 text-base hover:text-gold"
            >
              <Phone size={22} strokeWidth={1.5} aria-hidden="true" />
              Kontaktirajte nas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
