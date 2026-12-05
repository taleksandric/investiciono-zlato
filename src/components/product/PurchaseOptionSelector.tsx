import type { ProductDetail, PurchaseMode } from "../../data/product/types";
import { formatPrice } from "../../data/products";

/** Segmented purchase-mode choice (lager / advance). Native radios stay for semantics and keyboard. */
export function PurchaseOptionSelector({
  detail,
  mode,
  onChange,
  compact = false,
}: {
  compact?: boolean;
  detail: ProductDetail;
  mode: PurchaseMode | null;
  onChange: (mode: PurchaseMode) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-base text-espresso">
        Izaberite način kupovine
      </legend>
      <div
        className={`grid gap-1 border border-espresso/25 p-1 ${detail.modes.length > 1 ? "grid-cols-2" : ""}`}
      >
        {detail.modes.map((option) => {
          const selected = mode === option.id;
          return (
            <label
              key={option.id}
              className={`relative flex min-w-0 cursor-pointer flex-col items-center justify-center px-2 py-2 text-center transition-colors motion-reduce:transition-none ${compact ? "min-h-12" : "min-h-[68px]"} ${selected ? "bg-espresso text-ivory" : "text-espresso hover:bg-sand/25"}`}
            >
              <input
                type="radio"
                name="purchase-mode"
                value={option.id}
                checked={selected}
                onChange={() => onChange(option.id)}
                className="peer sr-only"
              />
              <span className="pointer-events-none absolute inset-0 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold" />
              <span className="flex items-center gap-2 whitespace-nowrap text-[15px] font-medium">
                <span
                  aria-hidden="true"
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-gold" : "border-espresso/45"}`}
                >
                  {selected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  )}
                </span>
                {/* Josefin Sans sits high in its line box; nudge the label to the optical centre. */}
                <span className="translate-y-[0.12em] leading-none">
                  {option.label}
                </span>
              </span>
              {!compact && (
                <span className="mt-1 block whitespace-nowrap text-[17px] font-medium leading-tight">
                  {formatPrice(option.price)}
                </span>
              )}
              {!option.available && (
                <span
                  className={`mt-0.5 block text-[11px] ${selected ? "text-ivory/75" : "text-espresso/65"}`}
                >
                  Nije dostupno u snimku
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
