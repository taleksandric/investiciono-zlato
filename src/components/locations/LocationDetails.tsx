import { useEffect, useState } from "react";
import {
  MapPin,
  Clock3,
  Phone,
  Mail,
  Navigation,
  ArrowRight,
} from "lucide-react";
import {
  directionsHref,
  telephoneHref,
  type StoreLocation,
} from "../../data/storeLocations";
import { openingStatus } from "../../utils/openingHours";
export function LocationDetails({ location }: { location: StoreLocation }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);
  const status = openingStatus(location.hours, now);
  return (
    <div data-location-details className="min-w-0">
      <h3 className="font-editorial text-[30px] leading-tight lg:text-[34px]">
        {location.name}
      </h3>
      <p className="mt-2 text-[13px] text-espresso/65" role="status">
        {status === "open"
          ? "Otvoreno po redovnom rasporedu"
          : status === "closed"
            ? "Zatvoreno po redovnom rasporedu"
            : status === "appointment"
              ? "Poseta uz dogovor"
              : "Termin posete proverite telefonom"}
      </p>
      <dl className="mt-5 space-y-4">
        <div data-location-row className="flex gap-4">
          <MapPin
            aria-hidden="true"
            size={32}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-gold"
          />
          <div>
            <dt className="font-editorial text-[23px] font-medium">
              Adresa poslovnice
            </dt>
            <dd>
              <address className="text-[16px] leading-relaxed not-italic text-espresso/80">
                {location.address}
                <br />
                {location.postalCode} {location.city}
              </address>
            </dd>
          </div>
        </div>
        <div data-location-row className="flex gap-4">
          <Clock3
            aria-hidden="true"
            size={32}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-gold"
          />
          <div>
            <dt className="font-editorial text-[23px] font-medium">
              Radno vreme
            </dt>
            <dd className="text-[16px] leading-relaxed text-espresso/80">
              {location.hoursText.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="mt-1 block text-[12px] text-espresso/60">
                Praznicima radno vreme može biti izmenjeno.
              </span>
            </dd>
          </div>
        </div>
        <div data-location-row className="flex gap-4">
          <Phone
            aria-hidden="true"
            size={32}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-gold"
          />
          <div>
            <dt className="font-editorial text-[23px] font-medium">
              Kontakt telefon
            </dt>
            <dd className="flex flex-wrap gap-x-4 text-[16px] leading-relaxed">
              {location.phones.map((phone) => (
                <a
                  className="inline-flex min-h-8 items-center hover:underline"
                  key={phone}
                  href={telephoneHref(phone)}
                >
                  {phone}
                </a>
              ))}
            </dd>
          </div>
        </div>
        {location.email && (
          <div data-location-row className="flex gap-4">
            <Mail
              aria-hidden="true"
              size={32}
              strokeWidth={1.5}
              className="mt-1 shrink-0 text-gold"
            />
            <div className="min-w-0">
              <dt className="font-editorial text-[23px] font-medium">
                Email adresa
              </dt>
              <dd>
                <a
                  href={`mailto:${location.email}`}
                  className="inline-flex min-h-8 items-center break-all text-[16px] hover:underline"
                >
                  {location.email}
                </a>
              </dd>
            </div>
          </div>
        )}
      </dl>
      <p className="mt-4 max-w-[540px] text-[13px] leading-relaxed text-espresso/65">
        {location.note}
      </p>
      <div
        data-location-row
        className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2"
      >
        <a
          href={directionsHref(location)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[56px] flex-1 items-center justify-center gap-4 bg-espresso px-6 text-[17px] text-ivory hover:bg-vault"
        >
          <Navigation aria-hidden="true" size={22} />
          Kako do nas
          <ArrowRight
            aria-hidden="true"
            size={20}
            className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </a>
        <a
          href={telephoneHref(location.phones[0])}
          className="inline-flex min-h-12 items-center gap-2 text-base"
        >
          <Phone size={20} aria-hidden="true" />
          Pozovite nas
        </a>
      </div>
      <a
        href={location.href}
        className="mt-3 inline-flex min-h-10 items-center text-[14px] underline decoration-gold/60 underline-offset-4"
      >
        Detalji poslovnice{" "}
        <ArrowRight aria-hidden="true" size={16} className="ml-2" />
      </a>
    </div>
  );
}
