# Signature Sushi photo cards — design

- **Date:** 2026-11-29
- **Status:** Accepted
- **Scope:** Small change — Home page, Signature Sushi section
- **Owner decision:** Use stock sushi photos labelled “Symbolbild” now, replace with the restaurant’s own photos before launch.

## Intent

The four Signature Sushi cards are all typographic, so the cluster reads as monotonous, especially in the one-column mobile stack. The owner wants dish photography. The site is sushi-first, so the four sushi items, their names, prices, variants and section title stay unchanged.

## Goals

- Give each of the four cards a sushi photo.
- Keep the content, ordering, prices, variant chips, i18n and menu links unchanged.
- Make the placeholder status explicit: visible “Symbolbild” badge, localized alt text starting with “Symbolbild”, and a section note.
- Keep the build local-only at runtime (downloaded assets, no remote image requests).
- Record the Unsplash sources in `docs/source/image-credits.md`.

## Non-goals

- No real restaurant photos yet (launch blocker remains).
- No substitution of Vietnamese dishes or section rename.
- No change to the sushi menu data or reservation flow.
- No new runtime dependency.

## Approach chosen

**B — keep the four sushi items and use stock sushi photos as Symbolbild placeholders.**

Alternatives considered and rejected by the owner:

- **A — custom sushi line-art illustrations + motion.** Honest and available, but the owner wants photographs of food.
- **C — switch the four cards to Vietnamese dishes with the existing photos.** The photos would match the names, but the Home signature would lose its sushi-first focus.

## Design

### Assets

Download four Unsplash images into `public/images/` (no remote runtime URLs):

| Card | Item ID | File | Unsplash photo ID |
|---|---|---|---|
| Deluxe Menü 3S | S13 | `signature-deluxe.jpg` | `photo-1553621042-f6e147245754` |
| Philadelphia Menü | S8 | `signature-philadelphia.jpg` | `photo-1583623025817-d180a2221d0a` |
| 3S Rolls | Sp1 | `signature-3s-rolls.jpg` | `photo-1579871494447-9811cf80d66c` |
| Ebi Tempura I-O | U4 | `signature-ebi-tempura.jpg` | `photo-1563612116625-3012372fccce` |

Resize to about 1200px wide, JPEG quality ~80. Add the four rows to `docs/source/image-credits.md` using the existing table format.

### Card layout

- Image header on every card: `aspect-[4/3]` on phones, `aspect-[4/5]` from `sm` up.
- Category tag moves onto the image, top-left.
- Small “Symbolbild” pill on the image, top-right.
- Card number becomes a translucent overlay on the image instead of the large text block.
- Content below the image keeps the current name, description, variant price chips and “Zur Karte” footer.
- The first card keeps a lime border and a small lime “Signature” marker; the full lime background is removed so the photo leads.
- Hover: photo scales ~4 %, card lifts ~4 px, border brightens. Motion is disabled under `prefers-reduced-motion`.
- Grid stays 1 column on phones, 2 from `sm`, 4 from `xl`.

### Copy and accessibility

- Add localized `imageAlt` strings for all four items; each begins with “Symbolbild” and describes the photo generically, never claiming it is the exact dish.
- Add a signature section note: “Symbolbilder · werden durch eigene Fotos ersetzt.”
- The visible “Symbolbild” badge and section note make the placeholder status clear without relying on alt text.
- Images use `next/image` with sensible `sizes`, fill within the aspect box, and lazy loading (the section is below the fold).

### Tests and docs

- Update `home.test.tsx`: the Signature cluster now renders four images; assert every alt starts with “Symbolbild” and the five existing links remain.
- Add a decision entry (D-043) and update the QA/progress counts if unit tests are added.
- Run typecheck, lint, unit tests, production E2E/axe and overflow checks.
- Replace the stock images with the restaurant’s photos before public launch; the launch checklist already tracks this.

## Verification

- `pnpm verify` and `pnpm test:e2e` pass.
- No horizontal overflow at 390 / 1440 px.
- Axe finds no new issues on Home.
- Build has no remote image requests at runtime.
