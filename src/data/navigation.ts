export const SITE = "https://investiciono-zlato.rs";
export const url = (path: string) => SITE + path;
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
export const goldCategories: NavItem[] = [
  {
    label: "Zlatni dukati",
    href: "/zlatni-dukati.html",
    children: [
      {
        label: "Dukat Franc Jozef",
        href: "/zlatni-dukati/dukat-franc-jozef.html",
      },
      {
        label: "Bečka filharmonija",
        href: "/zlatni-dukati/becka-filharmonija-dukat.html",
      },
    ],
  },
  {
    label: "Zlatne poluge",
    href: "/zlatne-poluge.html",
    children: [
      ...["50", "100", "250", "500", "1k"].map((w) => ({
        label: `Zlatna poluga ${w === "1k" ? "1 kg" : w + " g"}`,
        href: `/zlatne-poluge/zlatna-poluga-${w}g.html`,
      })),
      { label: "Zlatna poluga 1 unca", href: "/zlatne-poluge/unca-zlata.html" },
    ],
  },
  {
    label: "Zlatne pločice",
    href: "/zlatne-plocice.html",
    children: ["0-5", "1", "2", "5", "10", "20"].map((w) => ({
      label: `Zlatna pločica ${w.replace("-", ",")} g`,
      href: `/zlatne-plocice/zlatna-plocica-${w}g.html`,
    })),
  },
  { label: "The Royal Mint", href: "/the-royal-mint-partner" },
  { label: "Poklon proizvodi", href: "/poklon-proizvodi.html" },
];
export const infoLinks: NavItem[] = [
  { label: "O nama", href: "/o-nama" },
  { label: "Veleprodaja", href: "/veleprodaja" },
  {
    label: "Press",
    href: "/blog/category/press.html",
    children: [{ label: "Događaji", href: "/dogadjaji" }],
  },
  {
    label: "Blog",
    href: "/blog.html",
    children: [
      {
        label: "Korisno da znate",
        href: "/blog/category/korisno-da-znate.html",
      },
    ],
  },
  { label: "Česta pitanja", href: "/najcesce-postavljana-pitanja-faq" },
  { label: "Kontakt", href: "/contact" },
];
export const navigation: NavItem[] = [
  {
    label: "Investiciono zlato",
    href: "/zlatne-poluge.html",
    children: goldCategories,
  },
  { label: "Investiciono srebro", href: "/investiciono-srebro.html" },
  { label: "Cena zlata", href: "/cena-zlata" },
  ...infoLinks,
];
