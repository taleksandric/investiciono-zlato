import { useEffect, useRef, useState } from "react";
import { storeLocations } from "../../data/storeLocations";
import { CitySelector } from "../locations/CitySelector";
import { LocationDetails } from "../locations/LocationDetails";
import { LocationMap } from "../locations/LocationMap";
import {
  revealStoreLocator,
  revealLocationDetails,
} from "../../animations/storeLocator";
export function StoreLocator() {
  const [selectedId, setSelectedId] = useState(storeLocations[0].id);
  const selected =
    storeLocations.find((l) => l.id === selectedId) ?? storeLocations[0];
  const root = useRef<HTMLElement>(null),
    details = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return revealStoreLocator(root.current);
  }, []);
  useEffect(() => {
    if (details.current) return revealLocationDetails(details.current);
  }, [selectedId]);
  return (
    <section
      id="store-locator"
      ref={root}
      aria-labelledby="store-locator-title"
      className="bg-ivory px-6 py-14 text-espresso md:px-12 lg:py-16 xl:px-20"
    >
      <div className="mx-auto grid max-w-[1800px] gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:grid-rows-[auto_1fr] xl:gap-x-14">
        <div className="min-w-0">
          <p
            data-locator-intro
            className="text-[13px] uppercase tracking-[.22em]"
          >
            NAŠE POSLOVNICE
          </p>
          <div className="mt-4 overflow-hidden pb-2">
            <h2
              data-locator-heading
              id="store-locator-title"
              className="font-editorial text-[44px] leading-[1.04] sm:text-[54px] xl:text-[60px]"
            >
              Vrednost koja vam je{" "}
              <em className="font-normal text-gold">uvek blizu.</em>
            </h2>
          </div>
          <p
            data-locator-intro
            className="mt-3 max-w-[560px] text-[17px] leading-relaxed"
          >
            Posetite nas u našim poslovnicama i upoznajte ponudu investicionog
            zlata uz podršku našeg tima.
          </p>
          <div data-locator-intro>
            <CitySelector
              locations={storeLocations}
              selected={selected}
              onSelect={setSelectedId}
            />
          </div>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start lg:mt-12">
          <LocationMap selected={selected} onSelect={setSelectedId} />
          <p className="mt-2 text-right text-xs text-espresso/55 lg:hidden">
            Na telefonu pomerite mapu sa dva prsta.
          </p>
        </div>
        <div ref={details} className="min-w-0 lg:col-start-1 lg:row-start-2">
          {storeLocations.map((location) => (
            <div
              key={location.id}
              id={`location-${location.id}`}
              hidden={location.id !== selected.id}
            >
              <LocationDetails location={location} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
