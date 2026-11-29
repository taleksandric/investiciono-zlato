export const preferences = [
  {
    id: "maximum",
    title: "Maksimalna količina zlata",
    description:
      "Fokus na najvećoj količini čistog zlata unutar vašeg budžeta.",
  },
  {
    id: "balanced",
    title: "Balansirana kupovina",
    description: "Kombinacija proizvoda različitih gramaža.",
  },
  {
    id: "flexible",
    title: "Fleksibilnost",
    description: "Manje gramaže za pojedinačno raspolaganje zlatom.",
  },
];
// No authorized live NBS adapter is configured. Never substitute an invented FX rate.
export const investmentRates: {
  source: string;
  validFrom: number;
  validUntil: number;
  rsdPerEur: number;
}[] = [];
export const money = (minor: number) =>
  new Intl.NumberFormat("sr-Latn-RS", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(minor / 100) + " RSD";
export const number = (n: number, maximumFractionDigits = 2) =>
  new Intl.NumberFormat("sr-Latn-RS", { maximumFractionDigits }).format(n);
