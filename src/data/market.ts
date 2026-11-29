// Explicit demonstration snapshot; never represents a live market price feed.
export const demoMarketSnapshot = {
  updatedAt: new Date(Date.now() - 5 * 60_000).toISOString(),
};
