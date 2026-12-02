import education from "./category/plates-education.json";
import content from "./category/plates-content.json";
import additions from "./category/plate-products.json";
import { products, type Product } from "./products";
import { goldCategories } from "./navigation";
import { manufacturers } from "./manufacturers";
export interface Category {
  id: string;
  path: string;
  originalUrl: string;
  h1: string;
  intro: string;
  parent: { label: string; href: string };
  seoHtml: string;
  hero: { desktop: string; mobile: string; alt: string; theme?: "vault" };
  subcategories: { label: string; href: string; image?: string }[];
  manufacturers: typeof manufacturers;
  gallery?: Record<string, { cutout: string; backdrop: string }>;
  products: Product[];
  faqIds?: string[];
  education?: { title: string; href: string; description: string }[];
  metadata: { title: string; description?: string; canonical?: string };
}
export const categoryProducts: Product[] = additions as Product[];
export const commerceProducts = [
  ...products.map((p) => ({
    ...p,
    listingImage:
      p.id === "gold-1g"
        ? "/images/category/catalog-2.webp"
        : p.id === "gold-10g"
          ? "/images/category/catalog-11.webp"
          : p.image,
  })),
  ...categoryProducts,
];
export const platesCategory: Category = {
  id: "gold-plates",
  path: "/zlatne-plocice.html",
  originalUrl: "https://investiciono-zlato.rs/zlatne-plocice.html",
  h1: content.h1,
  intro: content.intro,
  seoHtml: content.seoHtml,
  parent: {
    label: "Investiciono zlato",
    href: "https://investiciono-zlato.rs/investiciono-zlato.html",
  },
  hero: {
    theme: "vault",
    desktop: "/images/category/commerce/hero-desktop.webp",
    mobile: "/images/category/commerce/hero-mobile.webp",
    alt: "Urednička kompozicija zlatne pločice u zaštitnom pakovanju na tamnom kamenu i bronzanoj podlozi",
  },
  subcategories: goldCategories
    .find((c) => c.href === "/zlatne-plocice.html")!
    .children!.map((c) => ({
      ...c,
      href: "https://investiciono-zlato.rs" + c.href,
    })),
  gallery: Object.fromEntries(
    [
      "plate-0",
      "plate-1",
      "gold-1g",
      "plate-3",
      "plate-4",
      "plate-5",
      "plate-6",
      "plate-7",
      "plate-8",
      "plate-9",
      "plate-10",
      "gold-10g",
      "plate-12",
    ].map((id, index) => [
      id,
      {
        cutout: `/images/category/commerce/product-${index}.webp`,
        backdrop: `/images/category/commerce/stone-${index % 2 ? "champagne" : "espresso"}.webp`,
      },
    ]),
  ),
  manufacturers: manufacturers.filter((m) =>
    ["c_hafner", "argor_heraeus"].includes(m.id),
  ),
  products: [
    "plate-0",
    "plate-1",
    "gold-1g",
    "plate-3",
    "plate-4",
    "plate-5",
    "plate-6",
    "plate-7",
    "plate-8",
    "plate-9",
    "plate-10",
    "gold-10g",
    "plate-12",
  ].map((id) => commerceProducts.find((p) => p.id === id)!),
  education,
  faqIds: ["faq-15", "faq-16"],
  metadata: {
    title: content.title,
    description: content.metadata.description,
    canonical: content.canonical[0],
  },
};
export const categories = [platesCategory];
