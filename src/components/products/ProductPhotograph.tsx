import type { Product } from "../../data/products";
export type ProductPhotographData = { cutout: string; backdrop: string };

/** Authentic, lossless catalog cutout over a decorative photographic studio. */
export function ProductPhotograph({
  product,
  scene,
}: {
  product: Product;
  scene?: ProductPhotographData;
}) {
  return (
    <>
      {scene && (
        <img
          src={scene.backdrop}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={720}
          height={720}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <a
        href={product.href}
        aria-label={product.name}
        className="relative flex h-[250px] items-end justify-center overflow-hidden px-3 pb-12 pt-12 sm:h-[320px] sm:px-8 sm:pb-12 sm:pt-5"
      >
        {scene && (
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-1/2 h-3 w-[48%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-[5px]"
          />
        )}
        <img
          src={scene?.cutout ?? product.listingImage ?? product.image}
          alt={product.name}
          width={350}
          height={350}
          loading="lazy"
          className="relative h-full max-h-full w-full object-contain drop-shadow-[6px_5px_5px_rgba(0,0,0,0.25)] transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.035] group-focus-within:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </a>
    </>
  );
}
