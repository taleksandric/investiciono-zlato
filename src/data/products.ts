export const products = [
  {
    id: "gold-1g",
    weight: "1 gram",
    price: 15479,
    name: "C. Hafner Zlatna pločica 1 gram",
    href: "https://investiciono-zlato.rs/zlatna-poluga-1g.html",
    image: "/images/products/gold-1g.png",
  },
  {
    id: "silver",
    weight: "10 trojskih unci",
    price: 192289,
    name: "Srebrna poluga 10 oz",
    href: "https://investiciono-zlato.rs/srebrna-poluga-10-oz.html",
    image: "/images/products/silver-10oz.png",
  },
  {
    id: "ducat",
    weight: "3,49 grama",
    price: 48972,
    name: "Mali Dukat Franc Jozef 3,49 Grama",
    href: "https://investiciono-zlato.rs/mali-dukat-franc-jozef-3-49-g.html",
    image: "/images/products/ducat.png",
  },
];

// Snapshot of visible catalog prices, verified 2026-11-29. Demo only, not a live quote.
export const priceSnapshotDate = "29.11.2026.";
export const formatPrice = (value: number) =>
  new Intl.NumberFormat("sr-Latn-RS", { maximumFractionDigits: 0 }).format(
    value,
  ) + " RSD";
