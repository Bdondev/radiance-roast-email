# Hero design spec

Status: NEEDS QA

The shared visual rules for this section are documented in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).

## Evidence

- **Provided:** `assets/design-reference/8871_large.jpeg`
- **Provided:** `assets/logo-big-slogan.png`
- **Provided:** `assets/order-shipped.png`
- **Proposed:** 600px maximum email width; 48px desktop side padding; 24px mobile side padding.
- **Missing/Needs confirmation:** Tracking URL, approved preheader, final arrival date, target ESP, and real-client approval.

## Hero section map

1. Blush brand lockup with live image logo.
2. Live uppercase shipping headline.
3. Three-step shipping status indicator.
4. Decorative shipment icon.
5. Live track-order CTA using `{{TRACK_ORDER_URL}}` placeholder.
6. Live supporting headline and arrival copy.

## Compatibility decisions

- Presentation tables are used for the layout.
- Essential copy and CTA remain live HTML.
- The truck icon is decorative and uses empty alt text because the surrounding live content communicates its meaning.
- The provided screenshot is 640px wide and is treated as visual reference, not as production artwork.
