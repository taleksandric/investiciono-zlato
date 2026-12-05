import { ArrowLeft, ArrowRight, Phone, ShoppingBag, Check } from "lucide-react";
import { purchaseRules as rules } from "../../data/purchase/rules.mjs";
import { legalLinks } from "../../data/footer";
export const primaryAction =
  "inline-flex min-h-14 items-center justify-center gap-3 bg-sand px-6 py-3 text-base font-medium text-vault transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70";
export function CheckoutHeader() {
  return (
    <header className="bg-espresso text-ivory">
      <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-5 py-5 md:px-10 xl:px-12">
        <a
          href={rules.cartPath}
          className="flex min-h-11 items-center gap-2 text-sm"
        >
          <ArrowLeft size={19} />
          <span className="hidden sm:inline">Nazad na korpu</span>
          <span className="sm:hidden">Korpa</span>
        </a>
        <a href="/" aria-label="Zlatni Standard — početna">
          <img
            src="/images/logo-original.png"
            alt="Zlatni Standard"
            className="h-14 w-36 object-contain"
          />
        </a>
        <a
          href="tel:+381637709128"
          className="flex min-h-11 items-center gap-2 text-sm"
          aria-label="Podrška pri kupovini: +381 63 7709 128"
        >
          <Phone size={19} />
          <span className="hidden md:inline">+381 63 7709 128</span>
        </a>
      </div>
    </header>
  );
}
export function PurchaseFooter() {
  return (
    <footer className="border-t border-sand/50 bg-porcelain px-5 py-8 text-sm text-espresso md:px-10">
      <div className="mx-auto flex max-w-[1704px] flex-wrap justify-between gap-6">
        <p>Zlatni Standard d.o.o. · © {new Date().getFullYear()}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-4">
          {legalLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="tel:+381637709128">Podrška · +381 63 7709 128</a>
      </div>
    </footer>
  );
}
export function PurchaseProgress({ step }: { step: number }) {
  return (
    <nav
      aria-label="Koraci kupovine"
      className="mx-auto max-w-[1800px] px-5 py-6 md:px-10 xl:px-12"
    >
      <ol className="grid grid-cols-3 gap-2 text-sm sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-3 md:gap-12">
        {(
          [
            ["Korpa", "Korpa"],
            ["Podaci i plaćanje", "Podaci"],
            ["Potvrda porudžbine", "Potvrda"],
          ] as const
        ).map(([name, short], i) => {
          const label = (
            <>
              <span aria-hidden="true" className="sm:hidden">
                {short}
              </span>
              <span className="max-sm:sr-only">{name}</span>
            </>
          );
          return (
            <li
              key={name}
              aria-current={step === i ? "step" : undefined}
              className={`flex min-w-0 items-center gap-2 whitespace-nowrap max-sm:border-b-2 max-sm:pb-2 ${step === i ? "font-medium text-espresso max-sm:border-gold" : step > i ? "text-espresso/80 max-sm:border-gold/40" : "text-espresso/60 max-sm:border-espresso/15"}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center border ${step === i ? "border-gold bg-gold text-porcelain" : step > i ? "border-gold/60 text-gold" : "border-sand"}`}
              >
                {step > i ? <Check size={14} /> : i + 1}
              </span>
              {i === 0 && step === 1 ? (
                <a href={rules.cartPath}>{label}</a>
              ) : (
                label
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
export function EmptyPurchase({
  confirmation = false,
}: {
  confirmation?: boolean;
}) {
  return (
    <div className="mx-auto max-w-[900px] px-5 py-16 text-center md:py-24">
      <ShoppingBag
        size={52}
        strokeWidth={1}
        className="mx-auto mb-6 text-gold"
      />
      <h1 className="font-editorial text-4xl md:text-6xl">
        {confirmation
          ? "Nema sačuvane potvrde."
          : "Vaša korpa je trenutno prazna."}
      </h1>
      <p className="mx-auto mt-5 max-w-[55ch] text-lg leading-relaxed">
        {confirmation
          ? "Potvrda postoji samo tokom aktivne demonstracije. Osvežavanje stranice briše podatke o potvrdi; nova porudžbina nije kreirana."
          : "Istražite našu ponudu investicionog zlata i srebra i odaberite proizvode koji odgovaraju vašim potrebama."}
      </p>
      <a
        href="/zlatne-plocice.html"
        className="mt-8 inline-flex min-h-14 items-center gap-4 bg-espresso px-7 text-ivory"
      >
        Istražite ponudu <ArrowRight size={20} />
      </a>
    </div>
  );
}
