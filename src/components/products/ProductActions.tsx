import { ChartNoAxesColumn } from "lucide-react";
import type { Product } from "../../data/products";
export type ProductActionsProps = {
  product: Product;
  compared: boolean;
  onCompare: () => void;
};
export function ProductActions({
  product,
  compared,
  onCompare,
}: ProductActionsProps) {
  return (
    <button
      className="icon-button text-espresso transition-colors hover:text-gold"
      aria-label={`Uporedi: ${product.name}`}
      title="Uporedi"
      aria-pressed={compared}
      onClick={onCompare}
    >
      <ChartNoAxesColumn
        size={19}
        strokeWidth={1.4}
        className={compared ? "text-gold" : ""}
      />
    </button>
  );
}
