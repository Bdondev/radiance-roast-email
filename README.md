# Radiance Roast Email

Portfolio-quality responsive email recreation built from a supplied Radiance Roast reference design. This project demonstrates maintainable MJML structure, email-safe layout decisions, responsive visual QA, and asset handling.

## Live preview

https://radiance-roast.netlify.app/

The preview is deployed from the `main` branch through Netlify. Email links intentionally use `#` placeholders because this is a visual portfolio project, not a production campaign.

## What’s included

- Responsive shipping-status hero
- Order summary card with product, pricing, shipping, billing, and tracking details
- FAQ/contact prompt
- Dark footer with social icons and preference links
- Shared brand tokens and MJML styles
- Playwright screenshots at 320px, 390px, 600px, and 1440px

## Tech stack

- MJML
- Node.js and npm
- Playwright with Chromium for browser visual QA
- Netlify for the live static preview

## Project structure

```text
src/email.mjml                 # MJML document shell
src/sections/                  # Individual email sections
src/styles/design-system.mjml # Shared MJML styles and responsive rules
assets/source/                 # Supplied source artwork and references
tests/visual-qa.mjs            # Playwright visual QA runner
tests/screenshots/             # Generated QA screenshots
docs/                          # Design system, plans, and QA evidence
dist/                          # Ignored generated Netlify/build output
```

## Local development

Install dependencies:

```bash
npm install
npx playwright install chromium
```

Build the compiled email and local preview assets:

```bash
npm run build
```

Open the generated preview at `dist/index.html`.

Run MJML validation and the full section gate:

```bash
npm run validate
npm run section-qa
```

The section gate builds the email, captures Playwright screenshots at all target widths, checks for horizontal overflow and unloaded images, and writes `docs/QA_REPORT.md`.

## Design and implementation notes

- Important copy remains live HTML rather than being flattened into artwork.
- Supplied source assets are preserved under `assets/source/`.
- Layout uses MJML and presentation-table output rather than CSS Grid or Flexbox.
- The project follows a section-by-section workflow; review the relevant section QA document before continuing.
- Browser screenshots do not represent Gmail, Apple Mail, Outlook, dark-mode, or ESP-transformed rendering.

## Documentation

- [`AGENTS.md`](AGENTS.md) — project instructions and workflow rules
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — visual tokens and component guidance
- [`docs/SECTION_BUILD_PLAN.md`](docs/SECTION_BUILD_PLAN.md) — implementation order and status
- [`docs/QA_REPORT.md`](docs/QA_REPORT.md) — latest Playwright evidence
