# Purchase flow audit — 3 December 2026

Scope: read production pages and exercise one temporary anonymous cart item; no checkout form values, customer identity, credentials, agreements, order or payment submitted. Removed the temporary C. Hafner 10g item afterward and verified the original cart empty. Existing local dated catalog prices were deliberately retained; the live site showed a newer retail price and is not a quote service for this prototype.

## Sources and observations

- https://investiciono-zlato.rs/checkout/cart/ — empty and populated cart, quantity/update, configure-product link, removal, promo-code panel, proceed-to-payment.
- https://investiciono-zlato.rs/checkout/ — empty cart redirects to cart. With one lager product it loads a guest one-step checkout. Sanitized visible DOM archive: `purchase/production-checkout.txt` (no entered personal data, cookies or keys).
- https://investiciono-zlato.rs/zlatna-poluga-10g.html — lager/advance selector, quantity, add and Buy Now. During this audit live JS selected lager; earlier product capture had no initial selection. Preserve the approved explicit-choice prototype until client reconciles this difference. No invented quantity tiers. Current retail quote differs from the dated local snapshot.
- https://investiciono-zlato.rs/opsti-uslovi-kupovine — published legal terms, dated 12 May 2023, still served at audit. See unresolved contradictions below.
- https://investiciono-zlato.rs/pravila-privatnosti and https://investiciono-zlato.rs/obavestenje-o-obradi-podataka-o-licnosti — linked policies retain original destinations; no policy text rewritten.
- `product-detail-audit.md`, `product-content-mapping.md`, `bestsellers.md`, `investment-builder.md`, `store-locator.md`, footer source data — existing prototype constraints remain authoritative except explicitly superseded route behavior.

## Verified fields and agreements

Guest and registered entry are present. Guest form visibly requires email, first name, surname, JMBG, street, city, postcode and phone. Company name and PIB are optional fields. Terms also mention passport number for foreign individuals, legal entities and billing/delivery addresses. Prototype offers individual/business presentation; company name is required when business is intentionally selected, PIB remains optional as observed. No invented company registration number or identity upload. Identity is in-memory only, with explicit instruction to use fictitious values. No passwords are collected; existing original login remains linked rather than simulated authentication.

The unchecked agreement preserves the original wording: “Prihvatam opšte uslove kupovine na internet stranici www.investiciono-zlato.rs i dajem saglasnost za zaštitu privatnosti”. No marketing opt-in is merged into it. Original final button: POTVRDI KUPOVINU. Local button appends “demonstracija” and cannot create a contract/order. Cancellation/withdrawal restrictions remain linked to the complete original terms, never replaced with a fictional cooling-off promise.

## Commercial rules and conflicts

| Topic | Observed / published | Prototype treatment |
|---|---|---|
| Lager | Published 24/7; fulfillment after recorded transfer; stock snapshot per option | Available audited option and valid quantity required |
| Advance | Product 08–17; terms 08–16 working days; minimum purchase 100,000 RSD; approximately 2–4 weeks after payment | Existing block retained everywhere; holiday calendar, mixed-order minimum scope and hours need owner decision |
| Mixed modes | No authoritative support/rejection established without placing orders | Mode IDs stay separate; checkout blocked rather than inventing split shipments |
| Quantity tiers | None in four audited configurations | Shared actual tiers supported; synthetic tiers used only in tests |
| Quantity cap | Existing local 99 cap, not observed production inventory | Retained local guard, never advertised as real stock |
| Delivery threshold | Terms explicitly allow value up to 200,000 RSD inclusive, above requires pickup | Centralized minor-unit goods-value guard; exact boundary tested; tax/discount extensions must use Magento quote basis |
| Delivery geographic scope | Terms Serbia only | No international delivery option |
| Delivery price | Live checkout for ~139,430 RSD showed Post Express 360 RSD; terms say merchant pays freight, customer pays insurance 1% through 100,000 / 1.2% through 200,000 and assign D Express to upper band | Conflict unresolved. Delivery may be explored below threshold but fee stays unknown and final demo submission is blocked. No fake free shipping or guessed insurance charge |
| Pickup | Live option zero; terms registered headquarters | One pickup method, Balkanska 2 Beograd, 0 fee; no unverified Novi Sad/Niš selector or time slots |
| Payment | Live bank transfer and cash radios; terms describe bank instructions by email | Bank selected explicitly; cash shown as observed but unavailable pending scope confirmation; no card fields, wallets or fake account number |
| Taxes | Terms prices include VAT when applicable; live gold caption refers to VAT treatment | Retain existing selling price, no new tax calculation or silver exemption |
| Discounts | Real promo panel exists; no valid code/eligibility established | Expandable input honestly reports verification unavailable, never applies invented discounts |
| Price validity | Terms price at issued payment instructions, paid in stated period; cart does not reserve product | Dated local prices, no live reprice/countdown/reservation; Magento must revalidate quote and notify changes |
| Confirmation | Terms promise email instructions and recorded-payment followup; actual success not visited | Local immutable DEMO reference only; never claim email, invoice, reservation, paid status or real order |

Published assertions and legal text are source claims, not new guarantees. Retail terms are not independently interpreted as legal advice. Production client must reconcile contradictions before integration.

## Route and behavior mapping

`/checkout/cart/` and `/checkout/` were observed. `/checkout/onepage/success/` follows Magento's conventional route and is a **local prototype mapping**, not a verified production confirmation endpoint. Direct success without active in-memory snapshot shows a truthful empty confirmation. Refresh discards customer and order state; cart remains session-local IDs/quantities. Back/forward uses existing App navigation. No production mutation apart from the reversible audit cart item occurred.

Data completeness correction: the existing silver record had a verified “10 trojskih unci” label but no machine-readable metal/grams. Added silver and the audited Engelhard manufacturer, and converted the stated weight using exactly 31.1034768 g/troy ounce (311.034768 g). Purity remains unset because the earlier audited 999/999.9 contradiction is unresolved; no fine-silver claim or purity deduction is introduced.
