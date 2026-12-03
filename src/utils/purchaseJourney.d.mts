import type { Product } from "../data/products";
import type { ProductDetail } from "../data/product/types";
import type {
  CheckoutForm,
  PurchaseSummary,
  DemoOrder,
} from "../data/purchase/types";
export function summarizePurchase(
  products: Product[],
  details: ProductDetail[],
  cart: Record<string, number>,
  fulfillment?: string,
): PurchaseSummary;
export function emptyCheckout(): CheckoutForm;
export function validateCheckout(
  form: CheckoutForm,
  summary: PurchaseSummary,
): Record<string, string>;
export function createDemoOrder(
  products: Product[],
  details: ProductDetail[],
  cart: Record<string, number>,
  form: CheckoutForm,
  options?: { fail?: boolean },
): Promise<DemoOrder>;
