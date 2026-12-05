import type { Product } from "../../data/products";
export type ProductPhotographData = { cutout: string; backdrop: string };

/** Full original photograph: no alpha extraction, cropped packaging or hover zoom. */
export function ProductPhotograph({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
  scene?: ProductPhotographData;
}) {
  return (
    <a
      href={product.href}
      aria-label={product.name}
      className={`group/photo relative block bg-[#F8F3ED] ${compact ? "h-[170px] px-2 py-4 sm:h-[210px] sm:px-3 sm:py-5" : "h-[168px] px-2 py-3 sm:h-[306px] sm:px-4 sm:py-8"}`}
    >
      <img
        src={product.listingImage ?? product.image}
        alt={product.name}
        width={350}
        height={350}
        loading="lazy"
        className={`h-full w-full object-contain mix-blend-multiply transition-opacity duration-500 motion-reduce:transition-none ${product.images?.[1] ? "[@media(hover:hover)]:group-hover/photo:opacity-0 group-focus-visible/photo:opacity-0" : ""}`}
      />
      {product.images?.[1] && (
        <img
          src={product.images[1]}
          alt=""
          aria-hidden="true"
          width={350}
          height={350}
          loading="lazy"
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0 mix-blend-multiply transition-opacity duration-500 [@media(hover:hover)]:group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100 motion-reduce:transition-none ${compact ? "px-2 py-4 sm:px-3 sm:py-5" : "px-2 py-3 sm:px-4 sm:py-8"}`}
        />
      )}
    </a>
  );
}
