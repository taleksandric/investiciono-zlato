export interface Manufacturer {
  id: string;
  name: string;
  href: string;
  logo: string;
  image: string;
  alt: string;
  country: string;
  description: string;
  photographic: boolean;
  logoFrame: {
    width: number;
    height: number;
    imageWidth: number;
    left: number;
    top: number;
  };
  imageLabel: string;
}
export const manufacturers: Manufacturer[] = [
  {
    id: "c_hafner",
    logoFrame: {
      width: 180.0,
      height: 46.29,
      imageWidth: 180.74,
      left: 0.0,
      top: 0.0,
    },
    name: "C. Hafner",
    href: "https://investiciono-zlato.rs/brend/c_hafner",
    logo: "/images/manufacturers/c_hafner-logo.webp",
    image: "/images/products/gold-100g.png",
    alt: "C. Hafner zlatna poluga 100 grama — originalna kataloška fotografija",
    country: "Nemačka",
    description:
      "Zlatne poluge i pločice u različitim gramažama, u originalnom zaštitnom pakovanju.",
    photographic: false,
    imageLabel: "Zlato iz kataloga",
  },
  {
    id: "argor_heraeus",
    logoFrame: {
      width: 56.28,
      height: 56.0,
      imageWidth: 116.76,
      left: -30.24,
      top: 0.0,
    },
    name: "Argor-Heraeus",
    href: "https://investiciono-zlato.rs/brend/argor_heraeus",
    logo: "/images/manufacturers/argor_heraeus-logo.webp",
    image: "/images/manufacturers/argor_heraeus-product.webp",
    alt: "Argor-Heraeus zlatna poluga 100 grama",
    country: "Švajcarska",
    description:
      "Od pločica od jednog grama do većih poluga — švajcarska izrada plemenitog metala.",
    photographic: false,
    imageLabel: "Zlato iz kataloga",
  },
  {
    id: "munze_osterreich",
    logoFrame: {
      width: 157.04,
      height: 56.0,
      imageWidth: 162.32,
      left: -2.43,
      top: -26.38,
    },
    name: "Münze Österreich",
    href: "https://investiciono-zlato.rs/brend/munze_osterreich",
    logo: "/images/manufacturers/munze_osterreich-logo.webp",
    image: "/images/manufacturers/munze_osterreich-product.webp",
    alt: "Bečka Filharmonija 1 OZ",
    country: "Austrija",
    description:
      "Dukati Franc Jozef i Bečka filharmonija: prepoznatljivi motivi austrijske kovnice.",
    photographic: false,
    imageLabel: "Zlato iz kataloga",
  },
  {
    id: "valcambi",
    logoFrame: {
      width: 70.21,
      height: 56.0,
      imageWidth: 99.65,
      left: -14.62,
      top: 0.0,
    },
    name: "Valcambi",
    href: "https://investiciono-zlato.rs/brend/valcambi",
    logo: "/images/manufacturers/valcambi-logo.webp",
    image: "/images/manufacturers/valcambi-product.webp",
    alt: "Srebrne poluge 100 grama (10x10g)",
    country: "Švajcarska",
    description:
      "Rafinerija iz Balerne koja izrađuje livene i kovane poluge plemenitih metala.",
    photographic: false,
    imageLabel: "Srebro iz kataloga",
  },
  {
    id: "the_royal_mint",
    logoFrame: {
      width: 129.53,
      height: 56.0,
      imageWidth: 141.11,
      left: -5.79,
      top: -16.34,
    },
    name: "The Royal Mint",
    href: "https://investiciono-zlato.rs/brend/the_royal_mint",
    logo: "/images/manufacturers/the_royal_mint-logo.webp",
    image: "/images/manufacturers/the_royal_mint-product.webp",
    alt: "The Royal Mint Britannia paket 25x100g zlatna poluga",
    country: "Velika Britanija",
    description:
      "Britannia kolekcija zlatnih poluga i pločica sa prepoznatljivim reljefnim motivom.",
    photographic: false,
    imageLabel: "Zlato iz kataloga",
  },
  {
    id: "heraeus",
    logoFrame: {
      width: 180.0,
      height: 30.34,
      imageWidth: 233.36,
      left: -26.68,
      top: -62.62,
    },
    name: "Heraeus",
    href: "https://investiciono-zlato.rs/brend/heraeus",
    logo: "/images/manufacturers/heraeus-logo.webp",
    image: "/images/manufacturers/heraeus-product.webp",
    alt: "Srebrna poluga 5 kilograma",
    country: "Nemačka",
    description:
      "Prerada plemenitih metala i izrada investicionih poluga od zlata i srebra.",
    photographic: false,
    imageLabel: "Srebro iz kataloga",
  },
  {
    id: "heimerle_meule",
    logoFrame: {
      width: 180.0,
      height: 39.5,
      imageWidth: 180.0,
      left: 0.0,
      top: 0.0,
    },
    name: "Heimerle + Meule",
    href: "https://investiciono-zlato.rs/brend/heimerle_meule",
    logo: "/images/manufacturers/heimerle_meule-logo.webp",
    image: "/images/manufacturers/heimerle_meule-product.webp",
    alt: "Poluge i investicioni proizvodi Heimerle + Meule — fotografija proizvođača",
    country: "Nemačka",
    description:
      "Rafinerija iz Pforchajma. Investicioni program obuhvata poluge i modularne UnityBar setove.",
    photographic: true,
    imageLabel: "Proizvodi proizvođača",
  },
  {
    id: "engelhard",
    logoFrame: {
      width: 180.0,
      height: 37.0,
      imageWidth: 200.0,
      left: -9.5,
      top: -46.0,
    },
    name: "Engelhard",
    href: "https://investiciono-zlato.rs/brend/engelhard",
    logo: "/images/manufacturers/engelhard-logo.webp",
    image: "/images/manufacturers/engelhard-product.webp",
    alt: "Srebrna poluga 10 oz",
    country: "SAD",
    description:
      "Brend plemenitih metala čiju ponudu na našem sajtu predstavlja srebrna poluga od 10 unci.",
    photographic: false,
    imageLabel: "Srebro iz kataloga",
  },
];
