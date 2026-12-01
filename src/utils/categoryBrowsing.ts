import type { Product } from "../data/products";
import { pricePerPureGram } from "./productPricing.mjs";
export const sorts = [
  ["recommended", "Redosled iz kataloga"],
  ["price", "Cena rastuće"],
  ["price-desc", "Cena opadajuće"],
  ["weight", "Gramaža rastuće"],
  ["weight-desc", "Gramaža opadajuće"],
  ["fine", "Cena po gramu čistog metala"],
  ["name", "Naziv proizvoda"],
] as const;
export type BrowseState = {
  brand: string[];
  weight: string[];
  availability: string[];
  min: string;
  max: string;
  sort: string;
  view: string;
  page: number;
  loaded: number;
};
export const emptyBrowse: BrowseState = {
  brand: [],
  weight: [],
  availability: [],
  min: "",
  max: "",
  sort: "recommended",
  view: "gallery",
  page: 1,
  loaded: 0,
};
export function parseBrowse(search: string): BrowseState {
  const q = new URLSearchParams(search);
  const price = (k: string) =>
    q.has(k) && Number.isFinite(Number(q.get(k))) && Number(q.get(k)) >= 0
      ? q.get(k)!
      : "";
  return {
    ...emptyBrowse,
    brand: q.getAll("brand"),
    weight: q.getAll("weight"),
    availability: q
      .getAll("availability")
      .filter((x) => ["available", "inquiry"].includes(x)),
    min: price("min"),
    max: price("max"),
    sort: sorts.some((s) => s[0] === q.get("sort"))
      ? q.get("sort")!
      : "recommended",
    view: q.get("view") === "investment" ? "investment" : "gallery",
    page: Math.max(1, Math.min(10000, Math.floor(Number(q.get("p"))) || 1)),
    loaded: Math.max(
      0,
      Math.min(10000, Math.floor(Number(q.get("loaded"))) || 0),
    ),
  };
}
export function serializeBrowse(s: BrowseState) {
  const q = new URLSearchParams();
  for (const k of ["brand", "weight", "availability"] as const)
    s[k].forEach((v) => q.append(k, v));
  for (const k of ["min", "max"] as const) if (s[k] !== "") q.set(k, s[k]);
  if (s.sort !== "recommended") q.set("sort", s.sort);
  if (s.view !== "gallery") q.set("view", s.view);
  if (s.page > 1) q.set("p", String(s.page));
  if (s.loaded) q.set("loaded", String(s.loaded));
  return q.toString();
}
export function browseProducts(products: Product[], s: BrowseState) {
  const list = products.filter(
    (p) =>
      (!s.brand.length || s.brand.includes(p.manufacturer ?? "")) &&
      (!s.weight.length || s.weight.includes(String(p.grams))) &&
      (!s.availability.length ||
        s.availability.includes(
          p.available === true ? "available" : "inquiry",
        )) &&
      (s.min === "" || p.price >= Number(s.min)) &&
      (s.max === "" || p.price <= Number(s.max)),
  );
  const value = (p: Product) =>
    s.sort.startsWith("weight")
      ? (p.grams ?? Infinity)
      : s.sort === "fine"
        ? (pricePerPureGram(p) ?? Infinity)
        : p.price;
  if (s.sort === "name")
    list.sort((a, b) => a.name.localeCompare(b.name, "sr-Latn"));
  else if (s.sort !== "recommended")
    list.sort(
      (a, b) => (value(a) - value(b)) * (s.sort.endsWith("desc") ? -1 : 1),
    );
  return list;
}
export const activeCount = (s: BrowseState) =>
  s.brand.length +
  s.weight.length +
  s.availability.length +
  Number(s.min !== "") +
  Number(s.max !== "");
