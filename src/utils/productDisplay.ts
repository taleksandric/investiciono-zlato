import type { Product } from "../data/products";

/** Presentation only: canonical names, IDs and source URLs remain untouched. */
export function galleryTitle(product: Product) {
  let title = product.name;
  if (
    product.manufacturer &&
    title
      .toLocaleLowerCase()
      .startsWith(product.manufacturer.toLocaleLowerCase())
  ) {
    title = title.slice(product.manufacturer.length).trim();
  }
  title = title.replace(
    /(\d+(?:[.,]\d+)?)\s*(?:grama|gram|g)\b/gi,
    (_, weight: string) => `${weight.replace(".", ",")} g`,
  );
  return title.charAt(0).toLocaleUpperCase() + title.slice(1);
}
export function galleryAvailability(product: Product) {
  if (product.available === true) return "Dostupno";
  if (product.availability?.includes("upit")) return "Na upit";
  if (product.availability?.toLocaleLowerCase().includes("avans"))
    return "Avansna kupovina";
  return "Trenutno nedostupno";
}
