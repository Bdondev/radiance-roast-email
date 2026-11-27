# Radiance Roast Email — Codex Instructions

## Project

- Purpose: a portfolio-quality Radiance Roast email recreation for brandelaleu.com.
- Stack: MJML compiled to HTML with Node.js/npm.
- Current scope: responsive visual sections, assets, and compiled showcase output; this is not intended for production sending.

## Source and output

- Edit the shell in `src/email.mjml`, reusable sections in `src/sections/`, and shared MJML tokens in `src/styles/design-system.mjml`.
- Build output is `dist/email.html`; keep it synchronized with the source.
- Supplied source assets live in `assets/source/`; preserve originals. Processed preview assets are copied to `dist/assets/` by the build.
- Project documentation and design decisions live in `docs/`.
- Use the existing package scripts and conventions before adding tooling.

## Email requirements

- Work asset-first and section-by-section. Before coding, inspect the supplied reference, approved copy/links, assets, and relevant campaign docs; label facts as provided, observed, proposed, or missing.
- Use table-based, inbox-compatible MJML patterns; avoid grid, flexbox, absolute positioning, and web-only layout dependencies.
- Keep headings, body copy, prices, offers, and CTA labels as live HTML whenever practical; never flatten the email into one image.
- Do not invent copy, claims, dates, URLs, ESP merge tags, legal text, colors, or fonts. Mark uncertain values as proposed or missing.
- Keep originals unchanged. Choose deliberately between live HTML, separate images, and decorative composites; never bake essential copy or a required CTA into artwork.
- Preserve responsive reading order and test at 320px, 390px, and 600px widths.
- Use explicit image dimensions, meaningful alt text, and decorative empty alt text. Portfolio placeholders such as `{{ASSET_BASE_URL}}` and `{{TRACK_ORDER_URL}}` are acceptable.
- Keep the compiled email under the project’s documented byte-budget guidance and document client-specific limitations.

## Verification

Run after email changes:

```bash
npm run build
npm run validate
npm run visual-qa
```

Compilation and Playwright visual QA are required before moving from one section to the next. Visual QA covers 320px, 390px, 600px, and 1440px browser screenshots; Gmail, Apple Mail, Outlook, dark-mode, images-off, and ESP-transformed HTML checks are optional unless the project later becomes a production email.

## Guidance

- Follow `docs/DESIGN_SYSTEM.md`, `docs/DESIGN_SPEC.md`, and `docs/ASSET_MANIFEST.csv` for this campaign.
- For new sections, also consult the relevant section plan and record changed files, checks, deviations, remaining risks, and the next gate.
- Use `npm run section-qa` after each named section. Do not call a section complete until its Playwright screenshots and `docs/QA_REPORT.md` have been reviewed.
- Use the `design-to-responsive-email` skill for asset decisions, section implementation, accessibility, and email-client QA.
- Use the `project-kickstart` skill only for project setup or instruction-file changes.
- Do not send or configure an ESP; this project is a portfolio showcase unless the user explicitly expands its scope.
- Preserve unrelated user changes; do not overwrite originals or commit changes unless requested.
