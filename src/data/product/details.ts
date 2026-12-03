import data from "./details.json";
import type { ProductDetail } from "./types";
export const productDetails = Object.values(data) as ProductDetail[];
export const detailFor = (id: string) =>
  productDetails.find((p) => p.id === id);
