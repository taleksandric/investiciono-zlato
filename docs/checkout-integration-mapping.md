# Purchase journey → Magento 2 Hyvä

## Shared state and boundaries

App remains the only commerce owner. Session storage contains only cart IDs/quantities, wishlist IDs and comparison IDs. Audited stock uses canonical ID and option SKU; advance uses `parent::advance`, never merged with stock. No new provider/overlay manager. Buy Now adds once and navigates directly to checkout. Mini Cart links to full cart/checkout; existing native modal closes through the existing route listener.

`purchaseJourney.mjs` evaluates all lines against shared product/mode/tier data. Unit prices become integer minor RSD before multiplication. Gold and silver gross mass are calculated separately. Missing weights are omitted. No guessed fine content, taxes, promotions or FX. Mini Cart and full journey share summary evaluation; other legacy cart totals use equivalent integer-minor pricing utility.

Checkout inputs live in App memory across route changes, not local/session storage. Switching customer/fulfillment sections preserves values; invalidated delivery clears selection and explains why. Required/format errors focus and reopen the appropriate mobile section. Phone accepts international formatting; no unverifiable identity-number algorithm is imposed. Native radios and checkboxes, associated input labels/errors and keyboard controls are preserved.

Local adapter revalidates current cart, options, fulfillment, fees, payment and agreements; duplicate locks exist in both form and App. Success clones/freezes a commerce-only snapshot, then clears cart and sensitive form state. Failure leaves both intact. Order snapshot never contains name, email, phone, address, identity or PIB. UUID is prefixed DEMO; no bank call, email, invoice or fetch. Refresh deliberately loses confirmation; direct URL shows no-order state, never recreates it.

## Components

| Prototype | Intended Hyvä integration |
|---|---|
| CartPage, existing QuantitySelector | `checkout/cart`, quote items, configured child SKUs, server stock validation, totals update and undo |
| OrderSummary / purchaseJourney | Magento quote totals, tax, shipping and insurance collectors, discounts, mode rules; precise currency amounts |
| PurchaseChrome / PurchaseProgress | Minimal checkout layout and shared progress; authentic theme logo, verified support/legal blocks |
| CheckoutPage | Hyvä Checkout guest/customer data, billing/shipping components, native validation and customer session |
| rules.mjs | Server-approved configuration, working calendar/time zone and order scope; never frontend-only enforcement |
| fulfillment selector | Verified shipping carriers/rates and pickup methods, quote recalculation; reconcile 360 RSD vs published insurance rules |
| bank payment selector | Magento bank transfer method/instructions; confirm scope of observed cash method before enabling |
| promo disclosure | Existing coupon validation endpoint and quote discount collector; no local valid codes |
| createDemoOrder | Replace with authenticated/guest Magento checkout service, CSRF/form key, idempotency, inventory/price checks and transaction handling |
| CheckoutSuccessPage | Real order read model/customer authorization; proper increment ID, verified payment status, transactional email/invoice ownership |
| revealPurchase | Portable GSAP/CSS, scoped lifecycle and reduced motion; no history/map/3D dependencies |

Production must supply final fee/tax completeness, price validity, stock, mixed-mode rules and legal approval. No local validation is a substitute for server authorization. Keep existing SEO metadata/canonical/schema owners; checkout routes are noindex prototype screens and do not alter production robots behavior. Existing product/category content is untouched by this journey except prior owner-approved visual edits already in the working tree.

## Delivery scope

Working demonstration: available lager → cart → guest individual or business presentation → headquarters pickup → bank transfer selection → mandatory acknowledgment → immutable local confirmation. Advance cannot be completed until the existing source conflict is resolved. Mixed configurations cannot be confirmed. Delivery cannot be confirmed while the shipping cost contradicts public terms. Cash cannot be confirmed while eligibility is unknown. These are explicit audited restrictions, not unfinished fake integrations.

## QA

Behavioral coverage: integer precision at quantities 1–99, exact 200,000 RSD boundary, tiers, separated metals and modes, invalid/unavailable/missing prices, customer/contact/address validation, unknown shipping, cash/advance blocks, immutable PII-free snapshots, failure retaining inputs, unique demo references. See `purchase/screenshots` and final QA additions for actual browser checks. Real mobile keyboard, OS reduced motion and production payment/order submission are not simulated.

### Executed browser verification

Local browser journey: existing C. Hafner 10g PDP, explicit lager, Mini Cart → Cart, quantity 2 (27860732 minor RSD), checkout, missing-field validation/focus, fictional guest details, pickup, bank method, agreement, local success. Repeated business-customer flow and Category → Quick Buy → Mini Cart → Checkout → success. Buy Now direct checkout was exercised. Success retains original items/amount after cart clear. Wishlist and comparison remain pressed after success and subsequent product navigation. Refresh success shows no saved confirmation, never a recreated order.

Further checks: silver and gold rows together, separate mass summaries, immediate totals, manual quantity entry, remove/undo restoring the same item, delivery eligible below threshold but final cost unverified, disabled delivery after 2×10g, separate shipping fields, name retained on checkout→cart→checkout, explicit clearing and explanation of incompatible delivery after quantity change, mobile next-section buttons and reopen/edit behavior. Category weight filter, Gallery/Investment View, shared Quick Buy and comparison selection remain functional. Unit suites cover Builder/pricing/navigation/previous components; a fresh complete physical-device Builder/header/footer interaction audit was not performed.

Actual screenshots and DOM measurements for Cart/Checkout/Success at 1920,1440,1280,1024,768,430,390,375 are in `purchase/screenshots/` and `purchase/responsive.json`: one H1 and no document horizontal overflow. Separate viewport captures include checkout errors, desktop cart/checkout/success, mobile confirmation, empty cart, delivery conflict, shipping fields, business form and blocked advance PDP. All QA values are fictional. Full-page captures may show dormant scroll-reveal footer content until scrolled; dedicated page viewport captures are the visual evidence for the new screens.

Advance/mixed successful-order screenshots intentionally do not exist: the approved eligibility block is preserved. Failure is tested at the pure adapter boundary with an injected local failure; there is no customer-facing fake-failure toggle. Duplicate guards are implemented at form and App boundaries. Real mobile keyboard and OS motion emulation were unavailable; native input types/autocomplete and reduced-motion cleanup were source-reviewed. Existing global NewsletterFooter is unchanged. Browser QA recovered from an unresponsive pre-existing local tab by using a fresh in-app tab.
