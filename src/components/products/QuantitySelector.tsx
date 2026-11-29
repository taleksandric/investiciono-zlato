import { Minus, Plus } from "lucide-react";
import { validQuantity } from "../../utils/productPricing.mjs";
export function QuantitySelector({
  value,
  onChange,
  max = 99,
}: {
  value: number;
  onChange: (n: number) => void;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center border border-gold/30">
      <button
        className="icon-button"
        disabled={value <= 1}
        aria-label="Smanji količinu"
        onClick={() => onChange(value - 1)}
      >
        <Minus size={16} />
      </button>
      <input
        aria-label="Količina"
        type="number"
        min={1}
        max={max}
        value={value}
        onChange={(e) => onChange(validQuantity(e.target.value, max))}
        className="w-12 bg-transparent py-3 text-center tabular-nums"
      />
      <button
        className="icon-button"
        disabled={value >= max}
        aria-label="Povećaj količinu"
        onClick={() => onChange(value + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
