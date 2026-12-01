import type { Map } from "maplibre-gl";
import type { StoreLocation } from "../data/storeLocations";
/** Native MapLibre van Wijk flight: zoom out, travel, zoom back in. Latest selection wins. */
export function travelToLocation(
  map: Map,
  location: StoreLocation,
  reduced: boolean,
  nearby = false,
) {
  map.stop();
  const camera = {
    center: location.coordinates,
    zoom: 14.5,
    bearing: 0,
    pitch: 0,
  };
  if (reduced) map.jumpTo(camera);
  else
    map.flyTo({
      ...camera,
      duration: nearby
        ? 800
        : map.getContainer().clientWidth < 600
          ? 1900
          : 2300,
      curve: 1.45,
      essential: false,
    });
}
