import auditedProducts from "./product/details.json";
export type Product = {
  id: string;
  name: string;
  weight: string;
  price: number;
  href: string;
  image: string;
  images?: string[];
  category?: "Poluge" | "Pločice" | "Dukati";
  manufacturer?: string;
  grams?: number;
  purity?: number;
  country?: string;
  sku?: string;
  description?: string;
  availability?: string;
  stock?: number;
  metal?: "gold" | "silver";
  available?: boolean;
  fineGoldGrams?: number;
  listingImage?: string;
  purchaseMode?: "stock" | "advance";
  parentId?: string;
  snapshotDate?: string;
  buybackPrice?: number;
  tiers?: { min: number; price: number }[];
};
export const products: Product[] = [
  {
    id: "gold-1g",
    metal: "gold",
    available: true,
    category: "Pločice",
    manufacturer: "C. Hafner",
    grams: 1,
    purity: 0.9999,
    country: "Nemačka",
    sku: "zlatna_poluga_1g",
    availability: "Lager opcija dostupna u snimku",
    description:
      "C. Hafner zlatna pločica od 1 grama u originalnom zaštitnom pakovanju.",
    weight: "1 gram",
    price: 15479,
    name: "C. Hafner Zlatna pločica 1 gram",
    href: "https://investiciono-zlato.rs/zlatna-poluga-1g.html",
    image: "/images/products/gold-1g.png",
  },
  {
    id: "silver",
    metal: "silver",
    manufacturer: "Engelhard",
    // Audited catalog weight: 10 troy ounces; no purity deduction (source purity conflict remains).
    grams: 10 * 31.1034768,
    weight: "10 trojskih unci",
    price: 192289,
    name: "Srebrna poluga 10 oz",
    href: "https://investiciono-zlato.rs/srebrna-poluga-10-oz.html",
    image: "/images/products/silver-10oz.png",
  },
  {
    id: "ducat",
    metal: "gold",
    available: false,
    category: "Dukati",
    manufacturer: "Münze Österreich",
    grams: 3.49,
    purity: 0.986,
    country: "Austrija",
    sku: "Jednostruki_dukat_3_49_g",
    availability: "Poručivanje trenutno nedostupno",
    description:
      "Zlatni dukat sa likom Franca Jozefa, iz austrijske kovnice Münze Österreich.",
    weight: "3,49 grama",
    price: 48972,
    name: "Mali Dukat Franc Jozef 3,49 Grama",
    href: "https://investiciono-zlato.rs/mali-dukat-franc-jozef-3-49-g.html",
    image: "/images/products/ducat.png",
  },
];

products.push(
  {
    id: "gold-100g",
    metal: "gold",
    available: true,
    name: "C. Hafner Zlatna poluga 100 grama",
    weight: "100 g",
    grams: 100,
    purity: 0.9999,
    manufacturer: "C. Hafner",
    country: "Nemačka",
    category: "Poluge",
    sku: "zlatna_poluga_100g",
    price: 1304448,
    image: "/images/products/gold-100g.png",
    href: "https://investiciono-zlato.rs/c-hafner-zlatna-poluga-100g.html",
    availability: "Lager opcija dostupna u snimku",
    description:
      "Poluga od 100 grama u originalnom zaštitnom pakovanju C. Hafner.",
  },
  {
    id: "gold-10g",
    metal: "gold",
    available: true,
    name: "C. Hafner Zlatna pločica 10 grama",
    weight: "10 g",
    grams: 10,
    purity: 0.9999,
    manufacturer: "C. Hafner",
    country: "Nemačka",
    category: "Pločice",
    sku: "zlatna_poluga_10g",
    price: 134848,
    image: "/images/products/gold-10g.webp",
    href: "https://investiciono-zlato.rs/zlatna-poluga-10g.html",
    availability: "Lager opcija dostupna u snimku",
    description:
      "Zlatna pločica od 10 grama u originalnom zaštitnom pakovanju sa potvrdom autentičnosti.",
  },
  {
    id: "ducat-large",
    metal: "gold",
    available: false,
    name: "Veliki dukat Franc Jozef 13,96 grama",
    weight: "13,96 g",
    grams: 13.96,
    purity: 0.986,
    manufacturer: "Münze Österreich",
    country: "Austrija",
    category: "Dukati",
    sku: "veliki_dukat_franc_jozef_13_76_g",
    price: 191453,
    image: "/images/products/ducat-large.webp",
    images: [
      "/images/products/ducat-large.webp",
      "/images/products/ducat-large-reverse.webp",
    ],
    href: "https://investiciono-zlato.rs/veliki-dukat-franc-jozef-13-96-g.html",
    availability: "Poručivanje trenutno nedostupno",
    description:
      "Dukat Franc Jozef iz austrijske kovnice. Finoća 986/1000, bruto masa 13,96 grama.",
  },
);
export const bestsellerProducts = [
  "gold-100g",
  "gold-10g",
  "ducat-large",
  "ducat",
].map((id) => products.find((p) => p.id === id)!);
// Snapshot of visible catalog prices, verified 2026-11-29. Demo only, not a live quote.
export const priceSnapshotDate = "29.11.2026.";
export const formatPrice = (value: number) =>
  new Intl.NumberFormat("sr-Latn-RS", { maximumFractionDigits: 0 }).format(
    value,
  ) + " RSD";

// One verified snapshot for audited identities across homepage, builder and category.
for (const p of products) {
  const audited = (
    auditedProducts as Record<
      string,
      {
        snapshotDate: string;
        buybackPrice: number | null;
        modes: {
          id: string;
          price: number;
          available: boolean;
          tiers: { min: number; price: number }[];
        }[];
      }
    >
  )[p.id];
  if (!audited) continue;
  const stock = audited.modes.find((m) => m.id === "stock");
  if (stock)
    Object.assign(p, {
      price: stock.price,
      available: stock.available,
      tiers: stock.tiers,
      snapshotDate: audited.snapshotDate,
      buybackPrice: audited.buybackPrice ?? undefined,
    });
}
