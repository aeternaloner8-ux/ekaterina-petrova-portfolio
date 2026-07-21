# Home page overrides

These rules override `../MASTER.md` for the portfolio home page.

## Brand direction

- Keep the original handmade editorial collage language from the supplied mockup.
- Preserve the existing coral, blue and warm-paper palette.
- Use the supplied PNG scribbles, stars, cut-out portraits and project images as the main visual language.
- Avoid replacing the page with a generic monochrome portfolio grid.

## Typography

- Display and expressive headings: `Arsenica Trial`, italic where used in the mockup.
- Navigation, body copy, labels and controls: `Raleway`.
- Desktop section heading size: `86px`.
- Desktop second-block copy size: `42px`.
- Desktop process-card copy size: `20px`.
- Desktop service description size: `42px`.
- Reduce sizes at tablet/mobile breakpoints without truncating copy.

## Layout

- Use a fluid editorial grid with a maximum content width of `1320px`.
- Allow collage assets to intentionally cross card and section boundaries.
- Keep decorative overlap separate from document flow so text remains readable.
- Alternate service text and imagery; project visuals remain the main focus.
- Maintain a single-column mobile flow with no horizontal scrolling.

## Motion and interaction

- Use a subtle 12px scroll reveal lasting about 350ms.
- On initial load, show one short falling-star animation paired with a handmade cloud loading label.
- The loader must disappear automatically after assets are ready and must respect `prefers-reduced-motion`.
- Portfolio accordion items start closed and expand only after click/tap; keep `aria-expanded`, `aria-controls` and `aria-hidden` synchronized.
- Respect `prefers-reduced-motion`.
- All links, buttons and accordion triggers require visible focus and hover states.

## Current page-specific refinements

- Use the original coral `#ff6259` consistently; do not introduce darker coral variants.
- All four process cards have equal height and share one baseline.
- About-section scribble underlines match the exact width of their text.
- Keep “Рекламный креатив и инфографика” at one display size.
- The portrait remains centered vertically in the blue block while deliberately crossing its lower boundary.
