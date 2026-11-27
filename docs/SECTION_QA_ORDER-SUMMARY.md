# Order summary section QA

Source: `src/sections/order-summary.mjml`
Reference: `assets/source/design-reference/8871_large.jpeg`

## Automated evidence

- [x] MJML validation passed.
- [x] Playwright screenshots captured at 320px, 390px, 600px, and 1440px.
- [x] No browser overflow detected.
- [x] No unloaded images detected.
- [x] Product artwork has meaningful alt text.

## Manual review

- [x] 390px screenshot inspected.
- [ ] Images-off behavior reviewed.
- [ ] Real email-client rendering reviewed (optional for this portfolio project).

## Notes

- Product, order, address, and tracking values are portfolio-observed from the supplied reference.
- The product row stacks on narrow screens to preserve readable live text and avoid fragile overlap.
