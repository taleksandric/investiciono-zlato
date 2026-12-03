import type { ProductDetail, PurchaseMode } from "../../data/product/types";
import { formatPrice } from "../../data/products";
export function PurchaseOptionSelector({
  detail,
  mode,
  onChange,
}: {
  detail: ProductDetail;
  mode: PurchaseMode | null;
  onChange: (mode: PurchaseMode) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm text-espresso/70">
        Izaberite način kupovine
      </legend>
      <div
        className={`grid gap-3 ${detail.modes.length > 1 ? "sm:grid-cols-2" : ""}`}
      >
        {detail.modes.map((option) => (
          <label
            key={option.id}
            className={`relative flex min-h-[96px] cursor-pointer items-start gap-3 border px-4 py-3 transition-colors motion-reduce:transition-none ${mode === option.id ? "border-espresso bg-sand/15" : "border-sand/70 bg-porcelain"}`}
          >
            <input
              type="radio"
              name="purchase-mode"
              value={option.id}
              checked={mode === option.id}
              onChange={() => onChange(option.id)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#352A23]"
            />
            <span>
              <span className="block text-base font-medium">
                {option.label}
              </span>
              <span className="mt-1 block whitespace-nowrap font-editorial text-[30px] font-semibold leading-tight">
                {formatPrice(option.price)}
              </span>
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
