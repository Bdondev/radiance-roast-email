# Radiance Roast Email

MJML source for a portfolio-quality Radiance Roast email recreation for brandelaleu.com.

## Build

```bash
npm install
npm run build
npm run validate
npm run visual-qa
```

The editable source is `src/email.mjml`; reusable sections live in `src/sections/`, shared MJML tokens live in `src/styles/design-system.mjml`, and compiled output is written to `dist/email.html`.

`npm run section-qa` builds the email and runs Playwright screenshots at 320px, 390px, 600px, and 1440px. Review `docs/QA_REPORT.md` before moving to the next section.

Visual tokens and reusable email component guidance are documented in `docs/DESIGN_SYSTEM.md`.

The `{{ASSET_BASE_URL}}` and `{{TRACK_ORDER_URL}}` values are showcase placeholders, not configured sending infrastructure.
