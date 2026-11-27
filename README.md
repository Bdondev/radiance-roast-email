# Radiance Roast Email

MJML source for Radiance Roast transactional emails.

## Build

```bash
npm install
npm run build
npm run validate
```

The editable source is `src/email.mjml`; compiled output is written to `dist/email.html`.

Visual tokens and reusable email component guidance are documented in `docs/DESIGN_SYSTEM.md`.

Before sending, replace `{{ASSET_BASE_URL}}` and `{{TRACK_ORDER_URL}}` with verified ESP values.
