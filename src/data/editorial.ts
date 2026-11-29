import { url } from "./navigation";
export const editorial = {
  gold: {
    title: "Zlatne poluge",
    caption: "Plemeniti metal. Čista forma.",
    image: "/images/hero/gold-desktop-v2.webp",
    href: url("/zlatne-poluge.html"),
  },
  coins: {
    title: "Zlatni dukati",
    caption: "Detalji koji nose istoriju.",
    image: "/images/hero/ducats-desktop-v2.webp",
    href: url("/zlatni-dukati.html"),
  },
  first: {
    title: "Zlatne pločice",
    caption: "Vrednost u svakom gramu.",
    image: "/images/hero/first-desktop-v2.webp",
    href: url("/zlatne-plocice.html"),
  },
  silver: {
    title: "Investiciono srebro",
    caption: "Drugačiji metal. Novi pogled.",
    image: "/images/hero/silver-desktop-v2.webp",
    href: url("/investiciono-srebro.html"),
  },
  royal: {
    title: "The Royal Mint",
    caption: "Britannia kolekcija",
    image: "/images/hero/royal-editorial.webp",
    href: url("/the-royal-mint-partner"),
  },
  gift: {
    title: "Poklon proizvodi",
    caption: "Za trenutke koji ostaju.",
    image: "/images/hero/gift-editorial.webp",
    href: url("/poklon-proizvodi.html"),
  },
};
export type EditorialKey = keyof typeof editorial;
