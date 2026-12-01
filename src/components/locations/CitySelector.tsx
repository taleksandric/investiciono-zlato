import type { StoreLocation } from "../../data/storeLocations";
export function CitySelector({
  locations,
  selected,
  onSelect,
}: {
  locations: StoreLocation[];
  selected: StoreLocation;
  onSelect: (id: string) => void;
}) {
  const cities = [...new Set(locations.map((l) => l.city))];
  return (
    <>
      <div
        role="group"
        aria-label="Izaberite grad"
        className="mt-6 grid grid-cols-3 gap-2"
      >
        {cities.map((city) => (
          <button
            key={city}
            type="button"
            aria-pressed={selected.city === city}
            aria-controls={`location-${locations.find((l) => l.city === city)!.id}`}
            onClick={() => onSelect(locations.find((l) => l.city === city)!.id)}
            className={`min-h-[50px] border px-2 text-[17px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${selected.city === city ? "border-espresso bg-espresso text-ivory" : "border-sand bg-transparent text-espresso hover:bg-sand/25"}`}
          >
            {city}
          </button>
        ))}
      </div>
      {locations.filter((l) => l.city === selected.city).length > 1 && (
        <label className="mt-4 block text-base">
          Poslovnica
          <select
            value={selected.id}
            onChange={(e) => onSelect(e.target.value)}
            className="mt-2 min-h-12 w-full border border-sand bg-porcelain px-3"
          >
            {locations
              .filter((l) => l.city === selected.city)
              .map((l) => (
                <option value={l.id} key={l.id}>
                  {l.address}
                </option>
              ))}
          </select>
        </label>
      )}
    </>
  );
}
