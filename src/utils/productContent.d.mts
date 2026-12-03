import type { Product } from "../data/products";
export function productRecommendations(
  product: Product,
  catalog: Product[],
): { id: string; label: string; products: Product[] }[];
export function reviewSummary(
  reviews: { rating?: number }[],
): {
  count: number;
  average: number;
  distribution: { stars: number; count: number }[];
} | null;
export function validateProductReview(
  values: Record<string, string | number>,
): Record<string, string>;
