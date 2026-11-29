import { url } from "./navigation";
export interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string[];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  desktopImage: string;
  mobileImage: string;
  desktopVideo?: string;
  mobileVideo?: string;
  videoPoster: string;
  mobileVideoPoster?: string;
  navigationLabel: string;
  autoplayDuration: number;
  textPosition: "left" | "center";
  overlay: { desktop: string; mobile: string };
}
const media = (name: string) => ({
  desktopImage: `/images/hero/${name}-desktop-v2.webp`,
  mobileImage: `/images/hero/${name}-mobile-v2.webp`,
  videoPoster: `/images/hero/${name}-desktop-v2.webp`,
  mobileVideoPoster: `/images/hero/${name}-mobile-v2.webp`,
});
const overlay = {
  desktop:
    "linear-gradient(90deg,rgba(25,21,18,.65) 0%,rgba(25,21,18,.25) 38%,rgba(25,21,18,0) 65%),linear-gradient(0deg,rgba(25,21,18,.95),transparent 30%)",
  mobile:
    "linear-gradient(180deg,rgba(25,21,18,.35),rgba(25,21,18,.12) 40%,transparent 65%,rgba(25,21,18,.9) 96%)",
};
export const slides: HeroSlide[] = [
  {
    id: "gold",
    eyebrow: "INVESTICIONO ZLATO I SREBRO",
    heading: ["Vreme prolazi.", "Vrednost ostaje."],
    description:
      "Investiciono zlato i srebro vrhunskog kvaliteta za očuvanje vrednosti danas, sutra i za generacije koje dolaze.",
    primaryCta: { label: "Istražite ponudu", href: url("/zlatne-poluge.html") },
    secondaryCta: { label: "Cena zlata", href: url("/cena-zlata") },
    ...media("gold"),
    navigationLabel: "Investiciono zlato",
    autoplayDuration: 11000,
    textPosition: "left",
    overlay,
  },
  {
    id: "silver",
    eyebrow: "INVESTICIONO SREBRO",
    heading: ["Drugačiji metal.", "Nove mogućnosti."],
    description:
      "Upoznajte investiciono srebro. Autentične poluge, prepoznatljivi proizvođači i drugačiji pogled na plemenite metale.",
    primaryCta: {
      label: "Istražite srebro",
      href: url("/investiciono-srebro.html"),
    },
    ...media("silver"),
    navigationLabel: "Investiciono srebro",
    autoplayDuration: 11000,
    textPosition: "left",
    overlay,
  },
  {
    id: "ducats",
    eyebrow: "ZLATNI DUKATI",
    heading: ["Vrednost koja se prenosi", "generacijama."],
    description:
      "Istorija u svakom detalju. Otkrijte zlatne dukate čija izrada povezuje tradiciju i plemeniti metal.",
    primaryCta: {
      label: "Otkrijte zlatne dukate",
      href: url("/zlatni-dukati.html"),
    },
    ...media("ducats"),
    navigationLabel: "Zlatni dukati",
    autoplayDuration: 12000,
    textPosition: "left",
    overlay,
  },
  {
    id: "first",
    eyebrow: "VAŠA PRVA INVESTICIJA",
    heading: ["Velike odluke počinju", "malim koracima."],
    description:
      "Odaberite svoju prvu zlatnu pločicu. Istražite manje gramaže, uz podršku našeg tima pri izboru.",
    primaryCta: {
      label: "Započnite svoju investiciju",
      href: url("/zlatne-plocice.html"),
    },
    ...media("first"),
    navigationLabel: "Prva investicija",
    autoplayDuration: 12000,
    textPosition: "left",
    overlay,
  },
];
