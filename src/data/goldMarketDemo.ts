import type { GoldPeriod, GoldPoint } from "./goldMarketData";
/** Design-only index values, authored for UI review. NOT gold prices, currency,
 * observations, forecasts, or a feed. Never import into the real data service.
 * Fixed example dates prevent the demonstration from pretending to be live.
 */
export const DEMO_LABEL = "Ilustrativni prikaz — nije stvarna istorija cena";
const end = Date.UTC(2025, 2, 31, 12);
const definitions: Record<GoldPeriod, { days: number; values: number[] }> = {
  "1D": {
    days: 1,
    values: [
      102, 103, 102, 104, 106, 105, 107, 106, 108, 109, 108, 110, 109, 111, 110,
      112, 114, 113, 115, 114, 116, 117, 116, 118, 119,
    ],
  },
  "1N": {
    days: 7,
    values: [
      108, 110, 109, 113, 112, 115, 114, 113, 117, 119, 118, 120, 122, 121, 123,
    ],
  },
  "1M": {
    days: 30,
    values: [
      100, 102, 103, 103, 106, 107, 105, 104, 106, 106, 109, 111, 112, 111, 111,
      114, 114, 113, 114, 118, 119, 121, 119, 119, 118, 120, 122, 123, 123, 125,
      126,
    ],
  },
  "6M": {
    days: 182,
    values: [
      91, 94, 98, 96, 101, 105, 102, 104, 110, 107, 112, 115, 111, 116, 119,
      117, 122, 121, 125, 127, 124, 128, 130, 132, 131, 134,
    ],
  },
  "1G": {
    days: 365,
    values: [
      83, 89, 85, 92, 96, 94, 99, 105, 101, 110, 107, 114, 118, 113, 120, 124,
      121, 128, 133, 129, 135, 138, 136, 141, 144,
    ],
  },
  "5G": {
    days: 1826,
    values: [
      64, 70, 67, 74, 80, 75, 81, 89, 86, 93, 100, 96, 105, 111, 107, 117, 123,
      119, 131, 126, 138, 144, 140, 152, 159, 155, 166, 171, 168, 180, 184,
    ],
  },
};
export const demonstrationHistory = Object.fromEntries(
  Object.entries(definitions).map(([period, { days, values }]) => [
    period,
    values.map((price, i) => ({
      timestamp:
        end - days * 86400000 + (i / (values.length - 1)) * days * 86400000,
      price,
    })),
  ]),
) as Record<GoldPeriod, GoldPoint[]>;
