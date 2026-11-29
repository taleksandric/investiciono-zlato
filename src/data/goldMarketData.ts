export interface GoldPoint {
  timestamp: number;
  price: number;
}
export type GoldPeriod = "1D" | "1N" | "1M" | "6M" | "1G" | "5G";
export const goldPeriods: GoldPeriod[] = ["1D", "1N", "1M", "6M", "1G", "5G"];
// No authorized historical dataset is configured. Never substitute generated prices.
export const goldMarketData: Partial<Record<GoldPeriod, GoldPoint[]>> = {};
export const formatGoldPrice = (value: number) =>
  new Intl.NumberFormat("sr-Latn-RS", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
export const formatMarketDate = (timestamp: number, period: GoldPeriod) =>
  new Intl.DateTimeFormat("sr-Latn-RS", {
    timeZone: "UTC",
    ...(period === "1D"
      ? { hour: "2-digit", minute: "2-digit" }
      : period === "5G"
        ? { month: "short", year: "2-digit" }
        : { day: "numeric", month: "short" }),
  }).format(timestamp);
