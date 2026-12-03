import type { ProductDetail, PurchaseMode } from "../../data/product/types";
import { formatPrice } from "../../data/products";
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
        className={`grid gap-3 ${detail.modes.length > 1 ? "grid-cols-2" : ""}`}
      >
        {detail.modes.map((option) => (
          <label
            key={option.id}
            className={`relative flex cursor-pointer items-center gap-3 border px-4 py-3 transition-colors motion-reduce:transition-none ${compact ? "min-h-14" : "min-h-[76px]"} ${mode === option.id ? "border-espresso bg-espresso text-ivory" : "border-espresso/40 bg-porcelain hover:border-espresso"}`}
          >
            <input
              type="radio"
              name="purchase-mode"
              value={option.id}
              checked={mode === option.id}
              onChange={() => onChange(option.id)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#352A23]"
            />
            <span>
              <span className="block text-base font-medium">
                {option.label}
              </span>
              {!compact && (
                <span className="mt-1 block whitespace-nowrap text-[18px] font-medium leading-tight">
                  {formatPrice(option.price)}
                </span>
              )}
              {!option.available && (
                <span className="mt-1 block text-xs">
                  Nije dostupno u snimku
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
