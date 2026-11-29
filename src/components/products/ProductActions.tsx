import { Heart, ChartNoAxesColumn } from "lucide-react";
import type { Product } from "../../data/products";
export type ProductActionsProps = {
  product: Product;
  saved: boolean;
  compared: boolean;
  onSave: () => void;
  onCompare: () => void;
};
export function ProductActions({
  product,
  saved,
  compared,
  onSave,
  onCompare,
}: ProductActionsProps) {
  return (
    <>
      <button
        className="icon-button text-espresso transition-colors hover:text-gold"
        aria-label={`Lista želja: ${product.name}`}
        title="Lista želja"
        aria-pressed={saved}
        onClick={onSave}
      >
        <Heart
          size={19}
          strokeWidth={1.4}
          className={saved ? "fill-gold text-gold" : ""}
        />
      </button>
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
    </>
  );
}
