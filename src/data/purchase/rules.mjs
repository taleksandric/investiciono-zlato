/** Observed 2026-12-03. Conflicting production rules must not be silently resolved. */
export const purchaseRules = Object.freeze({
  cartPath: "/checkout/cart/",
  checkoutPath: "/checkout/",
  successPath: "/checkout/onepage/success/",
  termsUrl: "https://investiciono-zlato.rs/opsti-uslovi-kupovine",
  privacyUrl: "https://investiciono-zlato.rs/pravila-privatnosti",
  deliveryLimitMinor: 20000000,
  deliveryFeeMinor: null,
  pickupFeeMinor: 0,
  pickupLabel: "Lično preuzimanje · Balkanska 2, Beograd",
  deliveryConflict:
    "Cena dostave zahteva potvrdu: checkout i objavljeni uslovi prikazuju različite troškove. Za završetak demonstracije izaberite lično preuzimanje.",
  advanceConflict:
    "Avansna kupovina čeka potvrdu radnog vremena, kalendara i primene minimuma od 100.000 RSD. Ovu opciju trenutno nije moguće potvrditi.",
  mixedConflict:
    "Kombinovanje lager i avansne kupovine nije potvrđeno. Proverite konfiguracije proizvoda pre nastavka.",
  cashConflict:
    "Gotovina je prikazana u originalnom checkoutu, ali uslovi primene nisu potvrđeni. U demonstraciji koristite uplatu na račun.",
  agreement:
    "Prihvatam opšte uslove kupovine na internet stranici www.investiciono-zlato.rs i dajem saglasnost za zaštitu privatnosti",
});
