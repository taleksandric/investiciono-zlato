import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Store,
  Truck,
  Landmark,
  Info,
  Banknote,
} from "lucide-react";
import { cartProducts } from "../data/categories";
import { productDetails } from "../data/product/details";
import {
  summarizePurchase,
  validateCheckout,
} from "../utils/purchaseJourney.mjs";
import type { CheckoutForm } from "../data/purchase/types";
import { purchaseRules as rules } from "../data/purchase/rules.mjs";
import { OrderSummary } from "../components/checkout/OrderSummary";
import {
  EmptyPurchase,
  PurchaseProgress,
  primaryAction,
} from "../components/checkout/PurchaseChrome";
import { revealPurchase } from "../animations/purchase";
const customerKeys = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "identity",
  "company",
  "pib",
  "street",
  "city",
  "postcode",
];
export default function CheckoutPage({
  cart,
  form,
  setForm,
  onConfirm,
}: {
  cart: Record<string, number>;
  form: CheckoutForm;
  setForm: Dispatch<SetStateAction<CheckoutForm>>;
  onConfirm: () => Promise<void>;
}) {
  const root = useRef<HTMLDivElement>(null),
    lock = useRef(false);
  const [active, setActive] = useState(0),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [busy, setBusy] = useState(false),
    [failure, setFailure] = useState("");
  const [login, setLogin] = useState(false);
  const [desktop, setDesktop] = useState(
    () => window.matchMedia("(min-width:1024px)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(min-width:1024px)");
    const update = () => setDesktop(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const summary = summarizePurchase(
    cartProducts,
    productDetails,
    cart,
    form.fulfillment,
  );
  const validation = validateCheckout(form, summary);
  const complete = [
    !customerKeys.some((k) => validation[k]),
    !["fulfillment", "shippingStreet", "shippingCity", "shippingPostcode"].some(
      (k) => validation[k],
    ),
    !validation.payment,
  ];
  useEffect(() => {
    document.title = "Završetak kupovine | Zlatni Standard";
    return root.current ? revealPurchase(root.current) : undefined;
  }, []);
  useEffect(() => {
    if (form.fulfillment === "delivery" && !summary.deliveryEligible) {
      setForm((f) => ({ ...f, fulfillment: "" }));
      setFailure(
        "Vrednost korpe je promenjena. Dostava više nije dostupna; izaberite lično preuzimanje.",
      );
    }
  }, [form.fulfillment, summary.deliveryEligible, setForm]);
  const change = (key: keyof CheckoutForm, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));
  const focusError = (next: Record<string, string>) => {
    const key = Object.keys(next)[0];
    setActive(
      customerKeys.includes(key)
        ? 0
        : key === "payment" || key === "accepted"
          ? 2
          : 1,
    );
    requestAnimationFrame(() => {
      document.getElementById("checkout-" + key)?.focus();
    });
  };
  const next = (step: number) => {
    const keys =
      step === 0
        ? customerKeys
        : ["fulfillment", "shippingStreet", "shippingCity", "shippingPostcode"];
    const scoped = Object.fromEntries(
      Object.entries(validation).filter(([k]) => keys.includes(k)),
    );
    setErrors(scoped);
    if (Object.keys(scoped).length) focusError(scoped);
    else setActive(step + 1);
  };
  const submit = async () => {
    if (lock.current) return;
    setFailure("");
    const nextErrors = validateCheckout(form, summary);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      focusError(nextErrors);
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      await onConfirm();
    } catch (e) {
      setFailure(
        e instanceof Error
          ? e.message
          : "Potvrda nije uspela. Pokušajte ponovo.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };
  const field = (
    key: keyof CheckoutForm,
    label: string,
    autocomplete?: string,
    type = "text",
    required = true,
  ) => (
    <div key={key}>
      <label htmlFor={"checkout-" + key} className="mb-2 block text-[15px]">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={"checkout-" + key}
        name={key}
        type={type}
        autoComplete={autocomplete}
        required={required}
        value={String(form[key])}
        onChange={(e) => change(key, e.target.value)}
        onBlur={() => {
          if (errors[key])
            setErrors((e) => ({
              ...e,
              [key]: validateCheckout(form, summary)[key] ?? "",
            }));
        }}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? key + "-error" : undefined}
        className={`h-[52px] w-full min-w-0 border bg-porcelain px-4 text-base outline-offset-2 focus:outline-espresso ${errors[key] ? "border-[#9C392C]" : "border-sand"}`}
      />
      {errors[key] && (
        <p id={key + "-error"} className="mt-2 text-sm text-[#8C3027]">
          {errors[key]}
        </p>
      )}
    </div>
  );
  const section = (index: number, title: string, children: ReactNode) => (
    <section className="border-b border-sand/60 py-7">
      <button
        type="button"
        className="flex w-full items-center gap-3 text-left lg:pointer-events-none"
        onClick={() => setActive(index)}
        aria-expanded={desktop || active === index}
        aria-controls={"checkout-section-" + index}
      >
        <span className="text-sm text-gold">0{index + 1}</span>
        <h2 className="flex-1 font-editorial text-[28px] sm:text-[32px]">
          {title}
        </h2>
        {complete[index] && (
          <Check size={19} aria-label="Podaci su popunjeni" />
        )}
        <ChevronDown
          size={19}
          className={`lg:hidden ${active === index ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={"checkout-section-" + index}
        className={`${active === index ? "block" : "hidden"} mt-6 lg:block`}
      >
        {children}
      </div>
    </section>
  );
  if (!summary.lines.length) return <EmptyPurchase />;
  return (
    <div ref={root} className="bg-ivory text-espresso">
      <PurchaseProgress step={1} />
      <div className="mx-auto max-w-[1800px] px-5 pb-12 md:px-10 xl:px-12">
        <div className="mb-7">
          <p className="text-xs tracking-[.18em]">ZAVRŠETAK KUPOVINE</p>
          <h1
            data-purchase-enter
            className="mt-3 font-editorial text-[40px] leading-tight md:text-[48px]"
          >
            Podaci i potvrda kupovine.
          </h1>
          <p className="mt-3 text-base">
            Proverite podatke i izaberite način preuzimanja.
          </p>
        </div>
        <p className="mb-6 flex items-start gap-3 border-l-2 border-gold bg-porcelain p-4 text-sm leading-relaxed">
          <Info size={21} className="shrink-0" />
          Lokalna demonstracija — koristite izmišljene podatke. Nema slanja
          porudžbine, emaila niti naplate. Podaci ostaju samo u memoriji ovog
          prikaza.
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(340px,1fr)] xl:gap-16">
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void submit();
            }}
            className="order-2 min-w-0 lg:order-1"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm">
              Već imate nalog?
              <button
                type="button"
                className="min-h-11 underline underline-offset-4"
                onClick={() => setLogin(!login)}
              >
                Prijavite se
              </button>
            </div>
            {login && (
              <p
                role="status"
                className="border border-sand bg-porcelain p-4 text-sm leading-relaxed"
              >
                Prijava koristi postojeći korisnički nalog u prodavnici. U
                lokalnoj demonstraciji nastavite kao gost — lozinka se ne traži.{" "}
                <a
                  href="https://investiciono-zlato.rs/customer/account/login/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Otvorite originalnu prijavu
                </a>
              </p>
            )}
            {section(
              0,
              "Podaci o kupcu",
              <>
                <fieldset className="mb-6">
                  <legend className="sr-only">Tip kupca</legend>
                  <div className="flex gap-3">
                    {[
                      ["individual", "Fizičko lice"],
                      ["business", "Pravno lice"],
                    ].map(([value, label]) => (
                      <label
                        key={value}
                        className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 border px-3 text-base ${form.type === value ? "border-espresso bg-espresso text-ivory" : "border-sand bg-porcelain"}`}
                      >
                        <input
                          type="radio"
                          name="customerType"
                          value={value}
                          checked={form.type === value}
                          onChange={() => change("type", value)}
                          className="accent-gold"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("firstName", "Ime", "given-name")}
                  {field("lastName", "Prezime", "family-name")}
                  {field("email", "Email adresa", "email", "email")}
                  {field("phone", "Broj telefona", "tel", "tel")}
                  {field(
                    "identity",
                    "JMBG / broj pasoša (izmišljeni podatak)",
                    "off",
                  )}
                  {form.type === "business" && (
                    <>
                      {field("company", "Naziv pravnog lica", "organization")}
                      {field("pib", "PIB", "off", "text", false)}
                    </>
                  )}
                </div>
                <p className="mt-3 text-sm text-espresso/70">
                  Originalna prodavnica traži identifikacioni podatak. Ovde
                  nemojte unositi stvarni JMBG ili broj pasoša.
                </p>
                <h3 className="mb-4 mt-7 text-lg font-medium">
                  Adresa za račun
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    {field("street", "Ulica i broj", "billing street-address")}
                  </div>
                  {field("city", "Grad", "billing address-level2")}
                  {field("postcode", "Poštanski broj", "billing postal-code")}
                </div>
                <button
                  type="button"
                  className="mt-5 flex min-h-12 w-full items-center justify-between border border-espresso px-4 lg:hidden"
                  onClick={() => next(0)}
                >
                  Nastavi na preuzimanje <ArrowRight size={18} />
                </button>
              </>,
            )}
            {section(
              1,
              "Način preuzimanja",
              <>
                <fieldset id="checkout-fulfillment" tabIndex={-1}>
                  <legend className="sr-only">Način preuzimanja</legend>
                  <div className="space-y-3">
                    {[
                      [
                        "pickup",
                        "Lično preuzimanje",
                        "Balkanska 2, Beograd · bez naknade",
                        Store,
                      ],
                      [
                        "delivery",
                        "Dostava na adresu",
                        summary.deliveryEligible
                          ? "Na teritoriji Srbije · trošak zahteva potvrdu"
                          : "Nije dostupna za kupovinu preko 200.000 RSD",
                        Truck,
                      ],
                    ].map(([value, title, description, Icon]) => {
                      const Symbol = Icon as typeof Store;
                      const disabled =
                        value === "delivery" && !summary.deliveryEligible;
                      return (
                        <label
                          key={String(value)}
                          className={`flex min-h-24 items-start gap-4 border p-4 transition-colors sm:p-5 ${disabled ? "cursor-not-allowed border-sand/50 text-espresso/65" : form.fulfillment === value ? "border-espresso bg-porcelain" : "cursor-pointer border-sand"}`}
                        >
                          <input
                            className="mt-2 h-4 w-4 shrink-0 accent-espresso"
                            type="radio"
                            name="fulfillment"
                            checked={form.fulfillment === value}
                            disabled={disabled}
                            onChange={() =>
                              change("fulfillment", String(value))
                            }
                          />
                          <Symbol
                            size={30}
                            strokeWidth={1.3}
                            className="shrink-0 text-gold"
                          />
                          <span>
                            <strong className="block text-lg font-medium">
                              {String(title)}
                            </strong>
                            <span className="mt-2 block text-sm leading-relaxed">
                              {String(description)}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {errors.fulfillment && (
                  <p
                    role="alert"
                    className="mt-3 text-sm leading-relaxed text-[#8C3027]"
                  >
                    {errors.fulfillment}
                  </p>
                )}
                {form.fulfillment === "pickup" && (
                  <p className="mt-4 text-sm leading-relaxed">
                    Preuzimanje se dogovara nakon evidentirane uplate. Termin se
                    ne rezerviše u ovom prikazu.
                  </p>
                )}
                {form.fulfillment === "delivery" && (
                  <div className="mt-5">
                    <p className="mb-4 border-l-2 border-gold pl-4 text-sm leading-relaxed">
                      {rules.deliveryConflict}
                    </p>
                    <label className="flex min-h-11 items-center gap-3">
                      <input
                        type="checkbox"
                        checked={form.differentShipping}
                        onChange={(e) =>
                          change("differentShipping", e.target.checked)
                        }
                        className="h-5 w-5 accent-espresso"
                      />
                      Adresa za dostavu razlikuje se od adrese za račun
                    </label>
                    {form.differentShipping && (
                      <div className="mt-4 grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          {field(
                            "shippingStreet",
                            "Ulica i broj za dostavu",
                            "shipping street-address",
                          )}
                        </div>
                        {field(
                          "shippingCity",
                          "Grad za dostavu",
                          "shipping address-level2",
                        )}
                        {field(
                          "shippingPostcode",
                          "Poštanski broj za dostavu",
                          "shipping postal-code",
                        )}
                      </div>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  className="mt-5 flex min-h-12 w-full items-center justify-between border border-espresso px-4 lg:hidden"
                  onClick={() => next(1)}
                >
                  Nastavi na plaćanje <ArrowRight size={18} />
                </button>
              </>,
            )}
            {section(
              2,
              "Način plaćanja",
              <>
                <fieldset id="checkout-payment" tabIndex={-1}>
                  <legend className="sr-only">Način plaćanja</legend>
                  <label
                    className={`flex cursor-pointer items-start gap-4 border p-5 ${form.payment === "bank" ? "border-espresso bg-porcelain" : "border-sand"}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={form.payment === "bank"}
                      onChange={() => change("payment", "bank")}
                      className="mt-2 h-4 w-4 accent-espresso"
                    />
                    <Landmark
                      size={30}
                      strokeWidth={1.3}
                      className="shrink-0 text-gold"
                    />
                    <span>
                      <strong className="text-lg font-medium">
                        Uplata na račun
                      </strong>
                      <span className="mt-2 block text-sm leading-relaxed">
                        U prodavnici instrukcije za uplatu stižu emailom nakon
                        potvrde kupovine. Ova demonstracija ne šalje instrukcije
                        niti vrši naplatu.
                      </span>
                    </span>
                  </label>
                  <div className="mt-3 flex gap-3 border border-sand/60 p-4 text-sm leading-relaxed">
                    <Banknote size={24} className="shrink-0" />
                    <p>{rules.cashConflict}</p>
                  </div>
                </fieldset>
                {errors.payment && (
                  <p className="mt-3 text-sm text-[#8C3027]">
                    {errors.payment}
                  </p>
                )}
                <div className="mt-6 text-sm leading-relaxed">
                  <p>
                    Cene u prodavnici važe u trenutku izdavanja instrukcija za
                    uplatu, pod uslovima navedenim u tim instrukcijama.
                    Stavljanje u korpu ne rezerviše cenu.
                  </p>
                  <a
                    href={rules.termsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    Uslovi plaćanja, isporuke i odustanka
                  </a>
                </div>
              </>,
            )}
            <div className="py-7">
              <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
                <input
                  id="checkout-accepted"
                  type="checkbox"
                  checked={form.accepted}
                  onChange={(e) => change("accepted", e.target.checked)}
                  aria-invalid={!!errors.accepted}
                  className="mt-1 h-5 w-5 shrink-0 accent-espresso"
                />
                <span>{rules.agreement}.</span>
              </label>
              <div className="ml-8 mt-3 flex flex-wrap gap-4 text-sm">
                <a
                  href={rules.termsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Opšti uslovi
                </a>
                <a
                  href={rules.privacyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Privatnost
                </a>
              </div>
              {errors.accepted && (
                <p role="alert" className="mt-3 text-sm text-[#8C3027]">
                  {errors.accepted}
                </p>
              )}
              <p
                id="checkout-cart"
                tabIndex={-1}
                role="alert"
                className="mt-4 text-sm leading-relaxed"
              >
                {errors.cart || failure}
              </p>
              <button
                type="submit"
                disabled={busy}
                className={`${primaryAction} mt-5 w-full bg-espresso text-ivory hover:bg-vault`}
                aria-busy={busy}
              >
                {busy
                  ? "Kreiranje lokalne potvrde…"
                  : "Potvrdi kupovinu — demonstracija"}
                <ArrowRight size={20} />
              </button>
              <p className="mt-3 text-center text-sm text-espresso/75">
                Porudžbina neće biti poslata Zlatnom Standardu.
              </p>
            </div>
          </form>
          <div className="order-1 min-w-0 lg:order-2 lg:sticky lg:top-6 [@media(max-height:850px)]:static">
            <OrderSummary
              summary={summary}
              products
              fulfillment={form.fulfillment}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
