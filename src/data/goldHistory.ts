export interface GoldHistoryPeriod {
  id: string;
  label: string;
  title: string;
  date: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  supportingImage: string;
  alt: string;
  sources: string[];
  cta?: { label: string; href: string };
}
const image = (id: string) => ({
  desktopImage: `/images/history/${id}/desktop.webp`,
  mobileImage: `/images/history/${id}/mobile.webp`,
  supportingImage: `/images/history/${id}/support.webp`,
});
export const goldHistory: GoldHistoryPeriod[] = [
  {
    id: "ancient",
    label: "Drevne civilizacije",
    title: "Zlato pre novca",
    date: "Stari Egipat",
    description:
      "U starom Egiptu zlato je oblikovano u nakit i obredne predmete. Veština obrade tankog zlatnog lima svedoči o zanatstvu u kojem su se susretali ukras, status i religijska simbolika.",
    ...image("ancient"),
    alt: "Urednička ilustracija ručno obrađenog zlatnog nakita na tamnom platnu.",
    sources: ["https://art.thewalters.org/object/57.540/"],
  },
  {
    id: "roman",
    label: "Rimsko carstvo",
    title: "Portret jedne epohe",
    date: "Augustov aureus · 19. godina p. n. e.",
    description:
      "Zlatni aureus nosio je lik vladara i poruke carske vlasti. Primer iz Pergama prikazuje Avgusta; zlatnici su bili deo raznovrsnog rimskog novčanog sistema, uz srebrni i bronzani novac.",
    ...image("roman"),
    alt: "Istorijska ilustracija zlatnih aureusa prema numizmatičkoj referenci iz Avgustovog doba.",
    sources: [
      "https://isaw.nyu.edu/exhibitions/berthouville/objects/coin-bnc-i-977",
      "https://www.britishmuseum.org/sites/default/files/2021-05/Money_Gallery_LPG_2020_Room_68.pdf",
    ],
  },
  {
    id: "medieval",
    label: "Srednji vek",
    title: "Zlatnik koji putuje",
    date: "Firenca · od 1252. godine",
    description:
      "Firentinski florin postao je važan zlatni novac evropske trgovine. Ljiljan na njegovoj prednjoj strani predstavljao je Firencu, dok se na drugoj strani nalazio Sveti Jovan Krstitelj. Koristio se za plaćanja većih iznosa.",
    ...image("medieval"),
    alt: "Istorijska ilustracija firentinskih florina sa motivom ljiljana na tamnom platnu.",
    sources: [
      "https://www.bundesbank.de/en/bundesbank/numismatics/selected-objects/sign-of-the-lily-616530",
    ],
  },
  {
    id: "modern-era",
    label: "Novi vek",
    title: "Zlato i moderni novac",
    date: "Britanski sovereign · 1817. godina",
    description:
      "Moderni britanski sovereign uveden je 1817. godine. Tokom razvoja zlatnog standarda zlato je imalo važnu ulogu u monetarnim sistemima. Britanija je napustila zlatni standard 1931. godine.",
    ...image("modern-era"),
    alt: "Istorijska ilustracija sovereign zlatnika iz 1817. uz zatvorenu arhivsku knjigu.",
    sources: [
      "https://www.royalmintmuseum.org.uk/journal/denominations/modern-sovereign/",
      "https://www.bankofengland.co.uk/about/history",
    ],
  },
  {
    id: "contemporary",
    label: "Savremeno investiciono zlato",
    title: "Istorija dobija lični oblik",
    date: "Danas · fizičko investiciono zlato",
    description:
      "Danas se fizičko investiciono zlato kupuje u obliku poluga, pločica i zlatnika različitih gramaža. Upoznajte proizvode iz ponude Zlatnog Standarda i odaberite oblik koji odgovara vašim potrebama.",
    ...image("contemporary"),
    alt: "Urednička ilustracija C. Hafner zlatne pločice od 100 g prema originalnoj kataloškoj fotografiji.",
    sources: ["https://investiciono-zlato.rs/investiciono-zlato.html"],
    cta: {
      label: "Istražite investiciono zlato",
      href: "https://investiciono-zlato.rs/investiciono-zlato.html",
    },
  },
];
