# Radiance Roast Email Design System

Status: Proposed, based on the provided reference screenshot and supplied assets.

This is an email-focused system. It favors dependable table layouts, live HTML copy, and a small set of reusable visual decisions over web-only styling.

## Brand foundation

| Token | Value | Status | Use |
|---|---|---|---|
| `brand-orange` | `#f65b00` | Proposed from supplied logo/CTA artwork | Logo, CTA buttons, accent headings, links |
| `ink` | `#111111` | Proposed from screenshot | Primary headings, active progress states |
| `body-ink` | `#333333` | Proposed | Supporting copy |
| `blush` | `#f8f1f1` | Proposed from screenshot | Logo lockup and order-summary cards |
| `muted` | `#d8d8d8` | Proposed | Inactive progress states, dividers |
| `footer-black` | `#000000` | Observed | Footer surface |
| `icon-brown` | Supplied artwork color | Provided by `order-shipped.png` | Decorative shipment icon |

The exact production color values should be confirmed against the source brand files before additional templates are created.

## Typography

- **Display:** heavy, compact sans-serif; uppercase; tight line-height around `1.05`.
- **Body:** Arial/Helvetica fallback stack; regular weight; `13–14px` with approximately `1.45` line-height.
- **CTA:** uppercase, bold, `13px`, short label.
- **Fallback stack:** `Arial, Helvetica, sans-serif`.
- **Status:** the reference does not identify a production font family, so the system uses a safe fallback stack.

## Layout

- Desktop email width: `600px` maximum.
- Desktop content padding: `48px` where the reference shows generous side margins.
- Mobile content padding: `24px` below `480px`.
- Default section spacing: use a small set of vertical steps—`16px`, `24px`, `28px`, `34px`, `39px`, and `46px`—until a broader campaign is available for calibration.
- Reading order must remain source order on mobile.
- Use presentation tables and explicit widths; do not depend on flexbox, grid, or absolute positioning.

## Components

### Logo lockup

- Blush background panel.
- Bottom corners rounded to approximately `14px`.
- Supplied logo displayed at approximately `230px` wide in the 600px layout.
- Logo remains an image asset; surrounding copy must not be baked into it.

### Primary button

- Orange fill: `brand-orange`.
- White uppercase text.
- Pill shape with approximately `24px` radius.
- Live link with a verified ESP destination.
- Use `mj-button` in source; validate the compiled output for the target Outlook versions.

### Progress indicator

- Three live labels: completed, current, upcoming.
- Active state uses `ink`; upcoming state uses `muted`.
- Thin horizontal rules separate the states.
- Keep labels live HTML so the status remains available when images are disabled.

### Content card

- Blush surface with generous internal padding.
- Rounded corners around `14px`.
- Black section heading and orange metadata/accent labels.
- Use live HTML for product, price, order, shipping, and CTA information.

### Footer

- Black surface with white copy.
- Supplied social icons remain individually linked images.
- Legal, preference, and unsubscribe content stays live HTML.

## Asset rules

- Use supplied logo, product, icon, and social assets without overwriting originals.
- Keep production derivatives in `assets/optimized/` when created.
- Use transparent PNGs for supplied artwork and JPEGs for photography.
- Decorative artwork gets `alt=""`; meaningful linked images need descriptive alt text.
- All final `src` values must resolve through `{{ASSET_BASE_URL}}` or the target ESP’s verified asset syntax.

## Accessibility and QA baseline

- Use `lang="en"`, semantic headings, live CTA links, and readable images-off content.
- Check contrast for orange text on blush/white backgrounds.
- Test at 320px, 390px, and 600px widths.
- Validate compiled HTML and then test Gmail, Apple Mail, and the relevant Outlook clients.
- Treat the system as `NEEDS QA` until real-client rendering and final ESP substitution are verified.
