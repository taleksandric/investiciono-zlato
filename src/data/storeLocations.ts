import type { WeekHours } from "../utils/openingHours";
export type StoreLocation = {
  id: string;
  city: string;
  name: string;
  address: string;
  postalCode: string;
  coordinates: [number, number];
  coordinateSource: string;
  phones: string[];
  email: string;
  hours: WeekHours;
  hoursText: string[];
  note: string;
  href: string;
};
const weekday = { intervals: [[540, 1020]] } as const;
const regular: WeekHours = [
  "unknown",
  weekday,
  weekday,
  weekday,
  weekday,
  weekday,
  "appointment",
];
export const storeLocations: StoreLocation[] = [
  {
    id: "beograd",
    city: "Beograd",
    name: "Zlatni Standard — Beograd",
    address: "Balkanska 2",
    postalCode: "11000",
    coordinates: [20.4594291, 44.8125103],
    coordinateSource: "https://www.openstreetmap.org/way/392696979",
    phones: ["+381 11 7709 128", "+381 63 7709 128"],
    email: "internet.prodavnica@zlatnistandard.rs",
    hours: regular,
    hoursText: ["Ponedeljak–petak 09:00–17:00", "Subotom po dogovoru"],
    note: "Privatan parking u garaži. Dolazak i registarsku oznaku potrebno je najaviti telefonom ili e-mailom.",
    href: "https://investiciono-zlato.rs/contact",
  },
  {
    id: "novi-sad",
    city: "Novi Sad",
    name: "Zlatni Standard — Novi Sad",
    address: "Radnička 21",
    postalCode: "21101",
    coordinates: [19.84857, 45.24938],
    coordinateSource:
      "https://investiciono-zlato.rs/investiciono-zlato-novi-sad",
    phones: ["+381 64 7709 128"],
    email: "internet.prodavnica@zlatnistandard.rs",
    hours: ["unknown", weekday, weekday, weekday, weekday, weekday, "unknown"],
    hoursText: [
      "Ponedeljak–petak 09:00–17:00",
      "Za subotnji termin pozovite poslovnicu.",
    ],
    note: "Zgrada „Ugao“, ugao Radničke i Stražilovske. Privatno mesto u podzemnoj garaži uz prethodnu najavu.",
    href: "https://investiciono-zlato.rs/investiciono-zlato-novi-sad",
  },
  {
    id: "nis",
    city: "Niš",
    name: "Zlatni Standard — Niš",
    address: "Blagoja Parovića 1L, ulaz B/IX",
    postalCode: "18000",
    coordinates: [21.913178, 43.3249385],
    coordinateSource: "https://www.openstreetmap.org/node/11045510284",
    phones: ["+381 64 18 11 000"],
    email: "internet.prodavnica@zlatnistandard.rs",
    hours: regular,
    hoursText: ["Ponedeljak–petak 09:00–17:00", "Subotom po dogovoru"],
    note: "Za najavu posete i dodatne informacije pozovite naš kontakt telefon.",
    href: "https://investiciono-zlato.rs/contact",
  },
];
export const locationSource = "https://investiciono-zlato.rs/contact";
export const telephoneHref = (phone: string) =>
  `tel:${phone.replace(/\s/g, "")}`;
export const directionsHref = (location: StoreLocation) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${location.address}, ${location.postalCode} ${location.city}, Srbija`)}`;
