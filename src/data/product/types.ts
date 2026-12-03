export type PurchaseMode = "stock" | "advance";
export type PurchaseOption = {
  id: PurchaseMode;
  label: string;
  sku: string;
  price: number;
  available: boolean;
  tiers: { min: number; price: number }[];
  minimumMinor?: number;
  minimumScope?: string;
  blockedReason?: string;
};
export type ProductDetail = {
  id: string;
  path: string;
  name: string;
  source: string;
  snapshotDate: string;
  priceUpdatedAt: string | null;
  defaultMode: PurchaseMode | null;
  modes: PurchaseOption[];
  buybackPrice: number | null;
  conditionsHtml: string;
  descriptionHtml: string;
  sections: { title: string; html: string }[];
  images: {
    src: string;
    full: string;
    source: string;
    alt: string;
    width?: number;
    height?: number;
    cutout?: string;
  }[];
  metadata: { title: string; canonical: string };
  reviewUrl: string;
  packaging: boolean;
  grossPricePerGramSource: string;
};
