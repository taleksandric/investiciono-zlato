# Cinematic newsletter and global footer

Added after FAQ. Previous sections remain unchanged; Live Gold Market stays disabled.

## Sources and content
Original footer source: https://investiciono-zlato.rs/ and archived `docs/seo/homepage-inventory.json`. Privacy: https://investiciono-zlato.rs/pravila-privatnosti. Original newsletter action `/newsletter/subscriber/new/` was inspected but is deliberately not invoked. Owner supplied replacement newsletter heading and copy. Footer preserves original product, company, legal, telephone, email and social destinations; branch addresses reuse verified `src/data/storeLocations.ts`. No invented Instagram, YouTube, cookie policy or payment badges. The old Google Maps destination remains archived; current locator supplies verified branch directions. This is not a claim of completed production SEO migration.

## Prototype behavior and migration
Email and explicit consent validation are independent of React. No email transmission, persistence, logging, analytics or actual subscription. The brief provided ends at “Inspect the existing”; missing functional requirements were not invented. Local loading indicates validation, followed by a truthful non-subscription confirmation and cleared inputs. Pending timer is cancelled on unmount. Field errors focus the relevant control.

Hyvä: transfer data to CMS/PHTML, validation to Alpine, and connect only an approved Magento newsletter endpoint with server validation, CSRF/form key, rate limits and consent policy. Do not copy the frontend local confirmation as a real registration flow. Footer year is dynamic. GSAP entrance is independent, scoped, cleaned up and disabled for reduced motion.

## Visual verification limitation
Local browser inspection was attempted but blocked by the browser tool's URL security policy. Desktop/mobile rendered checks and interaction checks remain pending; do not represent them as performed. Local preview: http://localhost:4176/#newsletter.
