import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import * as maplibregl from "maplibre-gl";
import type { StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import style from "../styles/maps/private-vault-map.json";
import { mapProvider } from "../data/mapProvider";
import { storeLocations, type StoreLocation } from "../data/storeLocations";
import { travelToLocation } from "./mapCamera";
export type MapState = "loading" | "ready" | "error";
export type LocationMapController = {
  select: (location: StoreLocation) => void;
  zoom: (amount: number) => void;
  recenter: () => void;
  destroy: () => void;
};
/** Standalone DOM adapter. No React state, visitor geolocation, or private credentials. */
export function createLocationMap(
  container: HTMLElement,
  initial: StoreLocation,
  onSelect: (id: string) => void,
  onState: (state: MapState) => void,
): LocationMapController {
  maplibregl.setWorkerUrl(workerUrl);
  maplibregl.setWorkerCount(2);
  let active = initial;
  let disposed = false;
  let loaded = false;
  let arriving = false;
  let suppressArrival = false;
  let failed = false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const map = new maplibregl.Map({
    container,
    style: {
      ...style,
      glyphs: mapProvider.glyphs,
      sources: {
        openmaptiles: {
          type: "vector",
          url: mapProvider.sourceUrl,
          attribution: mapProvider.attribution,
        },
      },
    } as StyleSpecification,
    center: initial.coordinates,
    zoom: 14.5,
    minZoom: 3,
    maxZoom: 18,
    bearing: 0,
    pitch: 0,
    attributionControl: { compact: false },
    cooperativeGestures: true,
    dragRotate: false,
    touchPitch: false,
    pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    maxTileCacheSize: 80,
    locale: {
      "CooperativeGesturesHandler.WindowsHelpText": "Za zumiranje držite Ctrl",
      "CooperativeGesturesHandler.MacHelpText": "Za zumiranje držite ⌘",
      "CooperativeGesturesHandler.MobileHelpText":
        "Koristite dva prsta za pomeranje mape",
    },
  });
  map.scrollZoom.disable();
  map.touchZoomRotate.disableRotation();
  map
    .getCanvas()
    .setAttribute(
      "aria-label",
      "Interaktivna mapa poslovnica Zlatni Standard. Koristite kontrole za zumiranje.",
    );
  const markers = storeLocations.map((location) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "location-map-marker";
    button.setAttribute(
      "aria-label",
      `Izaberite poslovnicu: ${location.city}, ${location.address}`,
    );
    const pin = document.createElement("span");
    pin.className = "location-map-pin";
    // Neutral locator symbol. Authentic logo remains unchanged in the map's separate nameplate.
    pin.innerHTML =
      '<svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    const label = document.createElement("span");
    label.className = "location-map-label";
    label.textContent = `Zlatni Standard · ${location.city}`;
    button.append(pin, label);
    button.addEventListener("click", () => onSelect(location.id));
    const marker = new maplibregl.Marker({ element: button, anchor: "bottom" })
      .setLngLat(location.coordinates)
      .addTo(map);
    return { location, button, pin, marker };
  });
  const updateMarkers = () =>
    markers.forEach(({ location, button }) => {
      const selected = location.id === active.id;
      button.hidden = location.city !== active.city;
      button.dataset.active = String(selected);
      button.dataset.arriving = String(arriving && selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  const arrived = () => {
    if (suppressArrival || disposed) return;
    arriving = false;
    updateMarkers();
    const selected = markers.find((m) => m.location.id === active.id);
    if (selected && !reduced.matches)
      selected.pin.animate(
        [
          { opacity: 0.4, transform: "rotate(-45deg) scale(.88)" },
          { opacity: 1, transform: "rotate(-45deg) scale(1)" },
        ],
        { duration: 450, easing: "ease-out" },
      );
  };
  map.on("moveend", () => {
    if (arriving) arrived();
  });
  const choose = (location: StoreLocation) => {
    const nearby = location.city === active.city;
    suppressArrival = true;
    map.stop();
    suppressArrival = false;
    active = location;
    arriving = !reduced.matches;
    updateMarkers();
    travelToLocation(map, active, reduced.matches, nearby);
    if (reduced.matches || !map.isMoving()) arrived();
  };
  updateMarkers();
  const watchdog = window.setTimeout(() => {
    if (!loaded && !disposed) {
      failed = true;
      onState("error");
    }
  }, 15000);
  map.on("load", () => {
    loaded = true;
    failed = false;
    clearTimeout(watchdog);
    onState("ready");
    arrived();
  });
  map.on("error", () => {
    if (!disposed) {
      failed = true;
      onState("error");
    }
  });
  map.on("idle", () => {
    if (!disposed && loaded && failed && map.areTilesLoaded()) {
      failed = false;
      onState("ready");
    }
  });
  const resize = new ResizeObserver(() => map.resize());
  resize.observe(container);
  const motionChange = () => {
    if (reduced.matches) choose(active);
  };
  reduced.addEventListener("change", motionChange);
  const visibility = () => {
    if (document.hidden) {
      suppressArrival = true;
      map.stop();
      suppressArrival = false;
      map.jumpTo({ center: active.coordinates, zoom: 14.5 });
      arrived();
    }
  };
  document.addEventListener("visibilitychange", visibility);
  return {
    select: choose,
    recenter: () => choose(active),
    zoom: (amount) => {
      suppressArrival = true;
      map.stop();
      suppressArrival = false;
      arriving = false;
      updateMarkers();
      map.easeTo({
        zoom: Math.max(3, Math.min(18, map.getZoom() + amount)),
        duration: reduced.matches ? 0 : 350,
      });
    },
    destroy: () => {
      disposed = true;
      clearTimeout(watchdog);
      resize.disconnect();
      reduced.removeEventListener("change", motionChange);
      document.removeEventListener("visibilitychange", visibility);
      markers.forEach((m) => m.marker.remove());
      map.remove();
    },
  };
}
