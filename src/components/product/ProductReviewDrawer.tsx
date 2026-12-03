import { useEffect, useRef, useState } from "react";
import { Star, Check } from "lucide-react";
import { validateProductReview } from "../../utils/productContent.mjs";
const empty = { price: 0, quality: 0, nickname: "", email: "", detail: "" };
export function ProductReviewDrawer({ name }: { name: string }) {
  const [values, setValues] = useState(empty),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) confirmation.current?.focus();
  }, [done]);
  if (done)
    return (
      <div
        ref={confirmation}
        tabIndex={-1}
        role="status"
        className="py-8 focus:outline-none"
      >
        <Check size={40} className="mb-5 text-gold" />
        <h3 className="font-editorial text-3xl">
          Probna recenzija je proverena.
        </h3>
        <p className="mt-4 text-base leading-relaxed">
          Ovo je demonstracija obrasca. Recenzija nije poslata, sačuvana niti
          objavljena. Uneti podaci su obrisani.
        </p>
        <button
          className="mt-7 min-h-12 underline"
          onClick={() => setDone(false)}
        >
          Ponovo prikaži obrazac
        </button>
      </div>
    );
  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const next = validateProductReview(values);
        setErrors(next);
        if (Object.keys(next).length) {
          requestAnimationFrame(() =>
            form.current
              ?.querySelector<HTMLElement>('[aria-invalid="true"]')
              ?.focus(),
          );
          return;
        }
        setValues(empty);
        setDone(true);
      }}
      className="pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <p className="mb-4 font-editorial text-[28px] leading-tight">{name}</p>
      <p className="mb-7 text-sm leading-relaxed text-espresso/70">
        Demonstracija obrasca — podaci se ne šalju i recenzija neće biti
        objavljena. Sva polja su obavezna.
      </p>
      {(["price", "quality"] as const).map((key, i) => (
        <fieldset key={key} className="mb-5">
          <legend className="mb-2 text-base">{i ? "Kvalitet" : "Cena"}</legend>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className="relative flex size-11 cursor-pointer items-center justify-center"
              >
                <input
                  className="peer sr-only"
                  required
                  type="radio"
                  name={key}
                  value={n}
                  checked={values[key] === n}
                  onChange={() => setValues({ ...values, [key]: n })}
                  aria-label={`${i ? "Kvalitet" : "Cena"}: ${n} od 5`}
                  aria-invalid={!!errors[key]}
                  aria-describedby={
                    errors[key] ? `review-${key}-error` : undefined
                  }
                />
                <Star
                  size={32}
                  strokeWidth={1.3}
                  className={`rounded-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-gold ${values[key] >= n ? "fill-gold text-gold" : "text-espresso/40"}`}
                />
              </label>
            ))}
          </div>
          {errors[key] && (
            <p id={`review-${key}-error`} className="mt-2 text-sm text-red-800">
              {errors[key]}
            </p>
          )}
        </fieldset>
      ))}
      {(["nickname", "email", "detail"] as const).map((key) => (
        <div key={key} className="mb-5">
          <label htmlFor={`review-${key}`} className="mb-2 block text-base">
            {key === "nickname"
              ? "Vaše ime"
              : key === "email"
                ? "Email"
                : "Komentar za proizvod"}
          </label>
          {key === "detail" ? (
            <textarea
              required
              id={`review-${key}`}
              rows={5}
              value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `review-${key}-error` : undefined}
              className="w-full border border-sand bg-porcelain p-3 text-base"
            />
          ) : (
            <input
              id={`review-${key}`}
              required
              type={key === "email" ? "email" : "text"}
              autoComplete={key === "email" ? "email" : "name"}
              value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `review-${key}-error` : undefined}
              className="min-h-12 w-full border border-sand bg-porcelain px-3 text-base"
            />
          )}
          {errors[key] && (
            <p id={`review-${key}-error`} className="mt-2 text-sm text-red-800">
              {errors[key]}
            </p>
          )}
        </div>
      ))}
      <button
        type="submit"
        className="min-h-14 w-full bg-espresso px-6 text-base text-ivory"
      >
        Proveri probnu recenziju
      </button>
    </form>
  );
}
