# Radiance Roast Email — Codex Instructions

## Project

- Purpose: maintainable Radiance Roast transactional email templates.
- Stack: MJML compiled to HTML with Node.js/npm.
- Current scope: responsive email sections, assets, and compiled send output.

## Source and output

- Edit MJML in `src/`.
- Build output is `dist/email.html`; keep it synchronized with the source.
- Brand and reference assets live in `assets/`; preserve originals.
- Project documentation and design decisions live in `docs/`.
- Use the existing package scripts and conventions before adding tooling.

## Email requirements

- Work asset-first and section-by-section. Before coding, inspect the supplied reference, approved copy/links, assets, and relevant campaign docs; label facts as provided, observed, proposed, or missing.
- Use table-based, inbox-compatible MJML patterns; avoid grid, flexbox, absolute positioning, and web-only layout dependencies.
- Keep headings, body copy, prices, offers, legal text, and CTA links as live HTML whenever practical; never flatten the email into one image.
- Do not invent copy, claims, dates, URLs, ESP merge tags, legal text, colors, or fonts. Mark uncertain values as proposed or missing.
- Keep originals unchanged. Choose deliberately between live HTML, separate images, and decorative composites; never bake essential copy or a required CTA into artwork.
- Preserve responsive reading order and test at 320px, 390px, and 600px widths.
- Use explicit image dimensions, meaningful alt text, decorative empty alt text, and verified `{{ASSET_BASE_URL}}`/ESP URLs.
- Keep the compiled email under the project’s documented byte-budget guidance and document client-specific limitations.

## Verification

Run after email changes:

```bash
npm run build
npm run validate
```

Compilation and heuristic validation do not replace Gmail, Apple Mail, Outlook, dark-mode, images-off, and ESP-transformed HTML checks. Report what was actually tested and what remains unverified.

Missing asset URLs, tracking URLs, personalization values, legal content, and ESP syntax are release blockers until verified. Validate the compiled output separately from any ESP-processed HTML when available.

## Guidance

- Follow `docs/DESIGN_SYSTEM.md`, `docs/DESIGN_SPEC.md`, and `docs/ASSET_MANIFEST.csv` for this campaign.
- For new sections, also consult the relevant section plan and record changed files, checks, deviations, remaining risks, and the next gate.
- Use the `design-to-responsive-email` skill for asset decisions, section implementation, accessibility, and email-client QA.
- Use the `project-kickstart` skill only for project setup or instruction-file changes.
- Do not send, deploy, upload assets, or change ESP configuration unless explicitly requested.
- Preserve unrelated user changes; do not overwrite originals or commit changes unless requested.
