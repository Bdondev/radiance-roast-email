# Section build plan

Reference: `assets/source/design-reference/8871_large.jpeg`
Chosen stack: MJML with section includes
Target widths: 320px, 390px, 600px, 1440px browser screenshots

| Order | Section | Source | Implementation | Status |
|---|---|---|---|---|
| 01 | Header + hero | Reference screenshot and supplied logo/truck assets | `src/sections/hero.mjml` | Built — Playwright QA passed |
| 02 | Order summary | Reference screenshot; product/order data is portfolio-observed | `src/sections/order-summary.mjml` | Built — Playwright QA passed |
| 03 | FAQ prompt | Reference screenshot; portfolio links use brandelaleu.com | `src/sections/faq.mjml` | Built — Playwright QA passed |
| 04 | Footer | Reference screenshot and supplied social assets | `src/sections/footer.mjml` | Built — Playwright QA passed |

## Section gate

For every section: update the plan, implement only that section, run `npm run section-qa`, inspect the four screenshots and `docs/QA_REPORT.md`, then continue only after the section has no browser overflow or unloaded images.
