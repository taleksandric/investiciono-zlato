const site = "https://investiciono-zlato.rs";
export const privacyUrl = `${site}/pravila-privatnosti`;
export const footerGroups = [
  {
    title: "Proizvodi",
    links: [
      ["Investiciono zlato", "/investiciono-zlato.html"],
      ["Zlatne poluge", "/zlatne-poluge.html"],
      ["Zlatne pločice", "/zlatne-plocice.html"],
      ["Zlatni dukati", "/zlatni-dukati.html"],
      ["Investiciono srebro", "/investiciono-srebro.html"],
      ["Veleprodaja", "/veleprodaja"],
    ],
  },
  {
    title: "Upoznajte nas",
    links: [
      ["O nama", "/o-nama"],
      ["Blog", "/blog.html"],
      ["Cena zlata", "/cena-zlata"],
      ["Česta pitanja", "/najcesce-postavljana-pitanja-faq"],
      ["Kontakt", "/contact"],
    ],
  },
].map((group) => ({
  ...group,
  links: group.links.map(([label, path]) => ({ label, href: site + path })),
}));
export const legalLinks = [
  ["Opšti uslovi kupovine", "/opsti-uslovi-kupovine"],
  ["Pravila privatnosti", "/pravila-privatnosti"],
  ["Zakon o zaštiti potrošača", "/zakon-o-zastiti-potrosaca"],
].map(([label, path]) => ({ label, href: site + path }));
export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/zlatnistandard",
  },
  { label: "X / Twitter", href: "https://twitter.com/ZlatniStandard" },
  { label: "Facebook", href: "https://www.facebook.com/ZlatniStandarddoo" },
];
