# Hero section QA

Source: `src/sections/hero.mjml`
Reference: `assets/source/design-reference/8871_large.jpeg`

## Automated evidence

- [x] MJML validation passed.
- [x] Playwright screenshots captured at 320px, 390px, 600px, and 1440px.
- [x] No browser overflow detected.
- [x] No unloaded images detected.
- [x] All rendered images have an `alt` attribute.

## Manual review

- [x] 320px screenshot inspected after the responsive progress-row adjustment.
- [ ] Images-off behavior reviewed.
- [ ] Real email-client rendering reviewed (optional for this portfolio project).

## Notes

- The shipping indicator uses a compact live-text row on mobile-safe widths rather than fragile table overlap.
- The CTA points to `https://brandelaleu.com/` for the portfolio showcase.
