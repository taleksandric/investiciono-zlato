// Portable read-only market service. No credentials, invented history, or UI dependencies.
export const TROY_OUNCE_GRAMS = 31.1034768;
export const SPOT_URL = "https://api.gold-api.com/price/XAU/EUR";
export const STALE_AFTER = 5 * 60_000;
export function parseSpot(raw, now = Date.now()) {
  const timestamp = Date.parse(raw.updatedAt);
  if (
    raw.symbol !== "XAU" ||
    raw.currency !== "EUR" ||
    typeof raw.price !== "number" ||
    !Number.isFinite(raw.price) ||
    raw.price <= 0 ||
    !Number.isFinite(timestamp) ||
    timestamp > now + 60_000
  )
    throw new Error("Neispravan odgovor izvora.");
  return {
    price: raw.price / TROY_OUNCE_GRAMS,
    timestamp,
    fetchedAt: now,
    source: "Gold API",
    currency: "EUR",
    marketStatus: "unknown",
  };
}
// Rates must be official NBS middle RSD per EUR with explicit effective intervals.
// Missing historical FX fails closed; today's rate must never fill historical gaps.
export function convertToRsd(points, rates) {
  return points.map((point) => {
    const rate = rates.find(
      (r) =>
        r.source === "NBS" &&
        r.validFrom <= point.timestamp &&
        point.timestamp < r.validUntil &&
        Number.isFinite(r.rsdPerEur) &&
        r.rsdPerEur > 0,
    );
    if (!rate)
      throw new Error("Zvanični NBS srednji kurs nije dostupan za ovaj datum.");
    return { ...point, price: point.price * rate.rsdPerEur };
  });
}
export function createSpotService(fetcher = fetch, clock = Date.now) {
  let quote = null,
    error = null,
    pending = null,
    nextRequest = 0,
    failures = 0;
  async function refresh() {
    if (pending) return pending;
    if (clock() < nextRequest) return snapshot();
    nextRequest = clock() + 60_000;
    pending = (async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10_000);
      try {
        const response = await fetcher(SPOT_URL, {
          signal: controller.signal,
          credentials: "omit",
        });
        if (!response.ok) {
          const retry = response.headers.get("Retry-After");
          const retryMs = retry
            ? Number.isFinite(Number(retry))
              ? Number(retry) * 1000
              : Date.parse(retry) - clock()
            : 0;
          nextRequest = Math.max(
            nextRequest,
            clock() + (Number.isFinite(retryMs) ? retryMs : 0),
          );
          throw new Error(`Izvor trenutno nije dostupan (${response.status}).`);
        }
        quote = parseSpot(await response.json(), clock());
        const maxAge = Number(
          response.headers.get("Cache-Control")?.match(/max-age=(\d+)/)?.[1] ??
            30,
        );
        nextRequest = clock() + Math.max(60, maxAge) * 1000;
        error = null;
        failures = 0;
      } catch (e) {
        error = e instanceof Error ? e.message : "Podaci nisu dostupni.";
        nextRequest = Math.max(
          nextRequest,
          clock() + Math.min(900_000, 60_000 * 2 ** failures++),
        );
      } finally {
        clearTimeout(timer);
        pending = null;
      }
      return snapshot();
    })();
    return pending;
  }
  function snapshot() {
    return {
      quote,
      error,
      stale: !!quote && (clock() - quote.timestamp > STALE_AFTER || !!error),
    };
  }
  return { refresh, snapshot };
}
export const spotService = createSpotService();
