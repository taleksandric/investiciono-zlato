import { useEffect, useRef } from "react";
import { Facebook, Linkedin, MapPin, Twitter } from "lucide-react";
import { footerGroups, legalLinks, socialLinks } from "../../data/footer";
import { storeLocations, telephoneHref } from "../../data/storeLocations";
import { NewsletterForm } from "./NewsletterForm";
import { revealNewsletterFooter } from "../../animations/newsletterFooter";
export function NewsletterFooter() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return revealNewsletterFooter(root.current);
  }, []);
  const icons = [Linkedin, Twitter, Facebook];
  return (
    <div ref={root} className="overflow-hidden bg-vault text-ivory">
      <section
        id="newsletter"
        aria-labelledby="newsletter-title"
        className="relative isolate px-6 pb-12 pt-[220px] md:px-12 lg:min-h-[500px] lg:pb-16 lg:pt-12 xl:px-20"
      >
        <img
          data-newsletter-image
          src="/images/newsletter/gold-relief.png"
          alt=""
          width="2172"
          height="724"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[300px] w-full object-cover object-left max-lg:[mask-image:linear-gradient(to_bottom,#000_45%,transparent_92%)] lg:h-full lg:object-cover"
        />
        <div className="mx-auto max-w-[1800px]">
          <div className="relative lg:ml-[38%] lg:max-w-[920px]">
            <p
              data-newsletter-copy
              className="text-[13px] tracking-[.23em] text-sand"
            >
              OSTANITE U TOKU
            </p>
            <div className="mt-3 overflow-hidden pb-2">
              <h2
                data-newsletter-heading
                id="newsletter-title"
                className="font-editorial text-[40px] leading-[1.06] sm:text-[48px] xl:text-[54px]"
              >
                Najvažnije vesti iz sveta zlata{" "}
                <em className="font-normal text-gold">direktno u vaš inbox.</em>
              </h2>
            </div>
            <p
              data-newsletter-copy
              className="mt-3 max-w-[720px] text-base leading-relaxed text-ivory/85 sm:text-lg"
            >
              Aktuelne informacije o tržištu, novi proizvodi, analize i korisni
              tekstovi iz sveta investicionog zlata.
            </p>
            <div data-newsletter-copy>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
      <footer className="px-6 pb-7 pt-7 md:px-12 lg:pt-10 xl:px-20">
        <div
          data-footer-nav
          className="mx-auto grid max-w-[1800px] gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1.4fr]"
        >
          <div data-footer-column>
            <a
              href="/"
              aria-label="Zlatni Standard — početna"
              className="inline-block"
            >
              <img
                src="/images/logo-original.png"
                alt="Zlatni Standard"
                width="220"
                height="92"
                loading="lazy"
                className="h-auto w-[190px]"
              />
            </a>
            <a
              href="tel:+381637709128"
              className="mt-5 block text-sm uppercase tracking-[.08em]"
            >
              Pozovite nas za najbolju cenu
            </a>
            <a href="tel:+381637709128" className="mt-2 block text-lg">
              +381 63 7709 128
            </a>
            <div className="mt-4 flex gap-2">
              {socialLinks.map((social, i) => {
                const Icon = icons[i];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center text-sand transition-colors hover:text-ivory"
                  >
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
          {footerGroups.map((group) => (
            <nav
              data-footer-column
              key={group.title}
              aria-label={`Podnožje — ${group.title}`}
            >
              <h2 className="font-editorial text-2xl font-semibold">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-base text-ivory/75 transition-colors hover:text-sand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div data-footer-column>
            <h2 className="font-editorial text-2xl font-semibold">
              Poslovnice
            </h2>
            <div className="mt-4 space-y-4">
              {storeLocations.map((location) => (
                <address key={location.id} className="not-italic">
                  <a
                    href={location.href}
                    className="flex items-center gap-2 text-base"
                  >
                    <MapPin
                      size={19}
                      className="text-gold"
                      aria-hidden="true"
                    />
                    {location.city}
                  </a>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/65">
                    {location.address}
                  </p>
                  <a
                    href={telephoneHref(
                      location.phones[location.phones.length - 1],
                    )}
                    className="inline-flex min-h-8 items-center text-sm text-ivory/80"
                  >
                    {location.phones[location.phones.length - 1]}
                  </a>
                </address>
              ))}
            </div>
            <a
              href="mailto:internet.prodavnica@zlatnistandard.rs"
              className="mt-3 block break-words text-sm text-sand"
            >
              internet.prodavnica@zlatnistandard.rs
            </a>
          </div>
        </div>
        <div className="mx-auto mt-9 flex max-w-[1800px] flex-col gap-4 border-t border-gold/25 pt-5 text-sm text-ivory/60 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} Zlatni Standard</p>
          <nav
            aria-label="Pravne informacije"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-8 items-center hover:text-ivory"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
