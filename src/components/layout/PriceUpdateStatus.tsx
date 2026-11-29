import { useGoldMarket } from "../../hooks/useGoldMarket";
export function PriceUpdateStatus() {
  const { quote, error, stale } = useGoldMarket();
  return (
    <p
      title={
        quote
          ? `Podatak izvora: ${new Date(quote.timestamp).toLocaleString("sr-Latn-RS", { timeZone: "Europe/Belgrade" })} (Beograd)`
          : undefined
      }
      className="flex items-center justify-center gap-2 text-[11px] text-ivory/85 lg:justify-end lg:text-xs"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${quote && !stale ? "bg-[#92B981]" : "bg-sand"}`}
      />
      {quote
        ? `Berzanska cena · ${stale ? "poslednji podatak" : "ažurirano"} ${new Date(quote.timestamp).toLocaleTimeString("sr-Latn-RS", { timeZone: "Europe/Belgrade", hour: "2-digit", minute: "2-digit" })} · Gold API`
        : error
          ? "Berzanska cena trenutno nije dostupna"
          : "Učitavanje berzanske cene…"}
    </p>
  );
}
