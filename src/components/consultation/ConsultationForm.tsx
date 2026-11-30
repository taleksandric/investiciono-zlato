import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Check, ArrowRight } from "lucide-react";
import {
  branches,
  budgetRanges,
  consultationContact,
} from "../../data/consultation";
import { validateConsultation } from "../../utils/consultationValidation.mjs";
const initial = {
  name: "",
  phone: "",
  email: "",
  method: "phone",
  branch: "",
  budget: "",
  message: "",
};
const methods = [
  { id: "phone", label: "Telefonski razgovor", Icon: Phone },
  { id: "email", label: "Email", Icon: Mail },
  { id: "visit", label: "Lični razgovor u poslovnici", Icon: MapPin },
];
const fieldClass =
  "mt-2 min-h-12 w-full rounded-none border border-espresso/25 bg-transparent px-3 py-3 text-base outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold aria-[invalid=true]:border-red-800";
export function ConsultationForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const update = (key: keyof typeof initial, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      const copy = { ...e };
      delete copy[key];
      return copy;
    });
  };
  const error = (key: string) =>
    errors[key] ? (
      <p id={`consult-${key}-error`} className="mt-2 text-sm text-red-800">
        {errors[key]}
      </p>
    ) : null;
  if (done)
    return (
      <div
        ref={confirmation}
        tabIndex={-1}
        role="status"
        className="py-8 outline-none"
      >
        <Check
          size={40}
          strokeWidth={1.3}
          className="mb-5 text-gold"
          aria-hidden="true"
        />
        <h3 className="font-editorial text-3xl">Probni pregled je završen.</h3>
        <p className="mt-4 text-base leading-relaxed">
          Ovo je demonstracija formulara. Zahtev nije poslat i konsultacija nije
          zakazana. Stvarno slanje biće dostupno nakon buduće integracije.
        </p>
        <p className="mt-3 text-base leading-relaxed">
          Za dogovor sa timom koristite zvanični kontakt:
        </p>
        <a
          className="my-4 flex min-h-12 items-center gap-3 underline underline-offset-4"
          href={consultationContact.telephone}
        >
          <Phone size={20} />
          {consultationContact.phone}
        </a>
        <button
          className="min-h-12 border border-gold px-5"
          onClick={() => setDone(false)}
        >
          Novi probni unos
        </button>
      </div>
    );
  return (
    <form
      ref={form}
      noValidate
      autoComplete="off"
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        const next = validateConsultation(
          values,
          branches.map((b) => b.id),
        );
        setErrors(next);
        if (Object.keys(next).length) {
          requestAnimationFrame(() =>
            form.current
              ?.querySelector<HTMLElement>('[aria-invalid="true"]')
              ?.focus(),
          );
          return;
        }
        setValues(initial);
        setDone(true);
        requestAnimationFrame(() => confirmation.current?.focus());
      }}
    >
      <p className="border-l-2 border-gold pl-3 text-sm leading-relaxed text-espresso/75">
        Demonstracioni formular — podaci se ne šalju niti trajno čuvaju.
        Koristite probne podatke.
      </p>
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="text-sm text-red-800">
          Proverite označena polja.
        </p>
      )}
      <div>
        <label htmlFor="consult-name" className="block text-base">
          Ime i prezime <span aria-hidden="true">*</span>
        </label>
        <input
          id="consult-name"
          name="name"
          required
          maxLength={120}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "consult-name-error" : undefined}
          className={fieldClass}
        />
        {error("name")}
      </div>
      <fieldset>
        <legend className="mb-3 text-base">Željeni način komunikacije</legend>
        <div className="grid gap-2">
          {methods.map(({ id, label, Icon }) => (
            <label
              key={id}
              className={`relative flex min-h-12 cursor-pointer items-center gap-3 border px-3 py-3 ${values.method === id ? "border-gold bg-sand/15" : "border-espresso/15"} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold`}
            >
              <input
                className="sr-only"
                type="radio"
                name="method"
                value={id}
                checked={values.method === id}
                onChange={() => {
                  update("method", id);
                  setErrors({});
                }}
              />
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="flex-1 text-base">{label}</span>
              {values.method === id && <Check size={18} aria-hidden="true" />}
            </label>
          ))}
        </div>
      </fieldset>
      {(values.method === "phone" || values.method === "visit") && (
        <div>
          <label htmlFor="consult-phone" className="block text-base">
            Broj telefona{" "}
            {values.method === "phone" ? "*" : "(telefon ili email)"}
          </label>
          <input
            id="consult-phone"
            type="tel"
            name="phone"
            inputMode="tel"
            required={values.method === "phone"}
            maxLength={30}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "consult-phone-error" : undefined}
            className={fieldClass}
          />
          {error("phone")}
        </div>
      )}
      {(values.method === "email" || values.method === "visit") && (
        <div>
          <label htmlFor="consult-email" className="block text-base">
            Email adresa{" "}
            {values.method === "email" ? "*" : "(telefon ili email)"}
          </label>
          <input
            id="consult-email"
            type="email"
            name="email"
            required={values.method === "email"}
            maxLength={180}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "consult-email-error" : undefined}
            className={fieldClass}
          />
          {error("email")}
        </div>
      )}
      {values.method === "visit" && (
        <div>
          <label htmlFor="consult-branch" className="block text-base">
            Izbor poslovnice *
          </label>
          <select
            id="consult-branch"
            required
            value={values.branch}
            onChange={(e) => update("branch", e.target.value)}
            aria-invalid={!!errors.branch}
            aria-describedby={
              errors.branch ? "consult-branch-error" : "consult-visit-help"
            }
            className={fieldClass}
          >
            <option value="">Izaberite poslovnicu</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
          {error("branch")}
          <p
            id="consult-visit-help"
            className="mt-2 text-sm leading-relaxed text-espresso/70"
          >
            Dolazak je potrebno prethodno najaviti. Ovaj formular ne rezerviše
            termin.{" "}
            <a
              className="underline underline-offset-4"
              href={consultationContact.href}
            >
              Detalji poslovnica
            </a>
          </p>
        </div>
      )}
      <div>
        <label htmlFor="consult-budget" className="block text-base">
          Okvirni budžet <span className="text-espresso/60">(opciono)</span>
        </label>
        <select
          id="consult-budget"
          value={values.budget}
          onChange={(e) => update("budget", e.target.value)}
          className={fieldClass}
        >
          <option value="">Bez navođenja budžeta</option>
          {budgetRanges.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="consult-message" className="block text-base">
          Poruka <span className="text-espresso/60">(opciono)</span>
        </label>
        <textarea
          id="consult-message"
          maxLength={2000}
          rows={3}
          placeholder="Kako možemo da vam pomognemo?"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldClass} resize-y`}
        />
      </div>
      <p className="text-sm leading-relaxed text-espresso/75">
        Unos je dostupan samo dok je ovaj panel otvoren. Pročitajte zvanična{" "}
        <a
          href={consultationContact.privacy}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4"
        >
          Pravila privatnosti
        </a>
        .
      </p>
      <button
        type="submit"
        className="group flex min-h-14 w-full items-center justify-between gap-4 bg-espresso px-5 py-4 text-base text-ivory transition-colors hover:bg-vault"
      >
        Isprobajte slanje
        <ArrowRight
          size={20}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
        />
      </button>
    </form>
  );
}
