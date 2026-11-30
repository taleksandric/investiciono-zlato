import { useGoldMarket } from "../../hooks/useGoldMarket";
export function PriceUpdateStatus() {
  const { quote, error, stale } = useGoldMarket();
  const minutes = quote
    ? Math.max(
        0,
        Math.floor((Date.now() - new Date(quote.timestamp).getTime()) / 60_000),
      )
    : 0;
  const relative =
    minutes === 0
      ? "upravo sada"
      : minutes === 1
        ? "pre 1 minut"
        : `pre ${minutes} minuta`;
  return (
    <p
      title={
        quote
          ? `Berzanska cena zlata · Gold API · podatak izvora: ${new Date(quote.timestamp).toLocaleString("sr-Latn-RS", { timeZone: "Europe/Belgrade" })} (Beograd)`
          : undefined
      }
      className="flex items-center justify-center gap-2 text-[11px] text-ivory/85 lg:justify-end lg:text-xs"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${quote && !stale ? "bg-[#92B981]" : "bg-sand"}`}
      />
      {quote
        ? `Ažurirane cene ${relative}${stale ? " · poslednji dostupan podatak" : ""}`
        : error
          ? "Berzanska cena trenutno nije dostupna"
          : "Učitavanje berzanske cene…"}
    </p>
  );
}
