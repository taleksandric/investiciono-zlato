import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LoaderCircle, Mail } from "lucide-react";
import { privacyUrl } from "../../data/footer";
import { validateNewsletter } from "../../utils/newsletter";
export function NewsletterForm() {
  const [email, setEmail] = useState(""),
    [consent, setConsent] = useState(false),
    [error, setError] = useState<string | null>(null),
    [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null),
    input = useRef<HTMLInputElement>(null),
    checkbox = useRef<HTMLInputElement>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (status === "loading") return;
        const message = validateNewsletter(email, consent);
        setError(message);
        if (message) {
          if (validateNewsletter(email, true)) input.current?.focus();
          else checkbox.current?.focus();
          return;
        }
        setStatus("loading");
        timer.current = setTimeout(() => {
          setEmail("");
          setConsent(false);
          setStatus("success");
        }, 450);
      }}
      className="mt-6"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email adresa za periodični bilten
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Mail
            size={23}
            strokeWidth={1.5}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-[18px] text-sand"
          />
          <input
            ref={input}
            id="newsletter-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError(null);
              setStatus("idle");
            }}
            disabled={status === "loading"}
            aria-invalid={!!error && !!validateNewsletter(email, true)}
            aria-describedby="newsletter-privacy newsletter-status"
            placeholder="Unesite svoju email adresu"
            className="h-[60px] w-full border border-sand/70 bg-vault/40 pl-12 pr-4 text-base text-ivory placeholder:text-ivory/65 focus:border-sand focus:outline-2 focus:outline-offset-2 focus:outline-sand disabled:opacity-60"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex h-[60px] shrink-0 items-center justify-center gap-5 bg-sand px-7 text-base font-medium text-espresso transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              Provera unosa{" "}
              <LoaderCircle
                size={21}
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            </>
          ) : (
            <>
              Prijavite se <ArrowRight size={21} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <label
        id="newsletter-privacy"
        className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-ivory/80"
      >
        <input
          ref={checkbox}
          aria-describedby="newsletter-status"
          aria-invalid={!!error && !validateNewsletter(email, true)}
          type="checkbox"
          checked={consent}
          disabled={status === "loading"}
          onChange={(e) => {
            setConsent(e.target.checked);
            setError(null);
          }}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#C9B69A]"
        />
        <span>
          Saglasan/na sam sa prijemom periodičnog biltena i{" "}
          <a href={privacyUrl} className="underline underline-offset-4">
            Pravilima privatnosti
          </a>
          .
        </span>
      </label>
      <div
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className="mt-3 min-h-6 text-sm leading-relaxed"
      >
        {error ? (
          <span className="text-[#F3C6AC]">{error}</span>
        ) : status === "success" ? (
          <span className="flex items-start gap-2 text-sand">
            <Check size={19} className="shrink-0" aria-hidden="true" />
            Unos je proveren. Prijava nije poslata — obrazac još nije povezan sa
            servisom za bilten.
          </span>
        ) : null}
      </div>
    </form>
  );
}
