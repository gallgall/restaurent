# Signature Sushi Photo Cards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add four locally hosted sushi photos, visibly labelled “Symbolbild”, to the Home Signature Sushi cards without changing the sushi content, prices, variants or links.

**Architecture:** Download four Unsplash placeholders into `public/images`, keep image paths in a small map inside `SignatureDishes.tsx`, and add localized alt text/badge/note fields to the existing `homeCopy` object. The card gains an image header; all existing text and variant UI stays below it. Tests pin the placeholder labelling, and an E2E check proves the images actually load from the production build.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, `next/image`, Vitest + Testing Library, Playwright + axe.

**Spec:** `docs/superpowers/specs/2026-11-29-signature-sushi-photos-design.md`

## Global Constraints

- Keep the four items and order: `S13` Deluxe Menü 3S, `S8` Philadelphia Menü, `Sp1` 3S Rolls, `U4` Ebi Tempura I-O.
- Keep the section title “Signature Sushi”, eyebrow, intro, prices, variant chips, card links, section link and `priceNote` unchanged.
- Every card image shows the visible badge from `homeCopy.signature.imageBadge` and its alt starts with the localized equivalent of “Symbolbild:”.
- Images are local files under `public/images/`; no remote image URL at runtime.
- Respect `prefers-reduced-motion`: no hover image scale or card lift when reduced motion is requested.
- No new runtime dependency.
- Update `docs/source/image-credits.md` for every downloaded image.
- `pnpm verify` and `pnpm test:e2e` must pass, including existing overflow and axe checks.

## Review Focus

1. A stock sushi photo appears without a visible “Symbolbild” badge or alt prefix → Task 2 unit test asserts four badges and four prefixed alts.
2. A missing/broken image file survives to the production build → Task 2 E2E test asserts four images with `naturalWidth > 0`.
3. The new image header causes horizontal overflow at 390 px or 1440 px → existing E2E overflow tests are run in Task 3.
4. A locale falls back to German alt text or loses the image mapping → Task 2 defines all four IDs for `de`, `en` and `vi`; typecheck catches missing keys only if the record is typed, so use a typed record.

---

### Task 1: Add local signature photo assets and credits

**Files:**
- Create: `public/images/signature-deluxe.jpg`
- Create: `public/images/signature-philadelphia.jpg`
- Create: `public/images/signature-3s-rolls.jpg`
- Create: `public/images/signature-ebi-tempura.jpg`
- Modify: `docs/source/image-credits.md` (append four rows to the Images table)

**Interfaces:**
- Produces: four stable public paths used by Task 2:
  - `/images/signature-deluxe.jpg`
  - `/images/signature-philadelphia.jpg`
  - `/images/signature-3s-rolls.jpg`
  - `/images/signature-ebi-tempura.jpg`

- [ ] **Step 1: Download the four Unsplash placeholders at 1200 px / quality 80**

```bash
curl -L --fail --max-time 60 "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&q=80&fm=jpg" -o public/images/signature-deluxe.jpg
curl -L --fail --max-time 60 "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=1200&q=80&fm=jpg" -o public/images/signature-philadelphia.jpg
curl -L --fail --max-time 60 "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80&fm=jpg" -o public/images/signature-3s-rolls.jpg
curl -L --fail --max-time 60 "https://images.unsplash.com/photo-1563612116625-3012372fccce?w=1200&q=80&fm=jpg" -o public/images/signature-ebi-tempura.jpg
```

- [ ] **Step 2: Normalize dimensions and JPEG quality**

```bash
sips -Z 1200 -s format jpeg -s formatOptions 80 public/images/signature-deluxe.jpg public/images/signature-philadelphia.jpg public/images/signature-3s-rolls.jpg public/images/signature-ebi-tempura.jpg
```

- [ ] **Step 3: Verify all four files exist and are usable**

Run:

```bash
ls -lh public/images/signature-*.jpg
for f in public/images/signature-*.jpg; do sips -g pixelWidth -g pixelHeight -g format "$f"; done
```

Expected: four files, format `jpeg`, width ≤ 1200 px, each file present and non-zero.

- [ ] **Step 4: Add credit rows**

Append to the Images table in `docs/source/image-credits.md`:

```markdown
| `signature-deluxe.jpg` | `photo-1553621042-f6e147245754` | https://images.unsplash.com/photo-1553621042-f6e147245754 |
| `signature-philadelphia.jpg` | `photo-1583623025817-d180a2221d0a` | https://images.unsplash.com/photo-1583623025817-d180a2221d0a |
| `signature-3s-rolls.jpg` | `photo-1579871494447-9811cf80d66c` | https://images.unsplash.com/photo-1579871494447-9811cf80d66c |
| `signature-ebi-tempura.jpg` | `photo-1563612116625-3012372fccce` | https://images.unsplash.com/photo-1563612116625-3012372fccce |
```

- [ ] **Step 5: Commit**

```bash
git add public/images/signature-*.jpg docs/source/image-credits.md
git commit -m "feat: add signature sushi photo placeholders"
```

---

### Task 2: Render photos on Signature Sushi cards and pin the labelling

**Files:**
- Modify: `src/components/home/copy.ts`
- Modify: `src/components/home/SignatureDishes.tsx`
- Modify: `src/components/home/home.test.tsx`
- Modify: `e2e/phase1.spec.ts` (add one dedicated test)

**Interfaces:**
- Consumes: the four public paths from Task 1.
- Produces:
  - `export type SignatureId = "S13" | "S8" | "Sp1" | "U4"` in `copy.ts`
  - `HomeCopy.signature.imageBadge: string`
  - `HomeCopy.signature.imageNote: string`
  - `HomeCopy.signature.imageAlts: Record<SignatureId, string>`
  - `signatureMedia: Record<SignatureId, string>` in `SignatureDishes.tsx`

- [ ] **Step 1: Update the Signature unit test first**

In `src/components/home/home.test.tsx`, replace the final assertion of the “shows the four confirmed sushi signatures…” test with:

```tsx
    // Stock photos are allowed only when visibly labelled as Symbolbild.
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(4);
    for (const image of images) {
      expect(image.getAttribute("alt")).toMatch(/^Symbolbild:/);
    }
    expect(
      screen.getAllByText(homeCopy.de.signature.imageBadge),
    ).toHaveLength(4);
    expect(screen.getByText(homeCopy.de.signature.imageNote)).toBeInTheDocument();
```

Keep the existing assertions for the four headings, prices, 5 links and their `/speisekarte` hrefs.

- [ ] **Step 2: Run the test to confirm it fails**

Run: `pnpm test src/components/home/home.test.tsx -t "shows the four confirmed sushi signatures"`

Expected: FAIL because `getAllByRole("img")` returns 0 and `homeCopy.de.signature.imageBadge` is undefined.

- [ ] **Step 3: Add localized signature image copy**

In `src/components/home/copy.ts`, export the signature ID union and extend the `HomeCopy.signature` interface:

```ts
export type SignatureId = "S13" | "S8" | "Sp1" | "U4";
```

```ts
    imageBadge: string;
    imageNote: string;
    imageAlts: Record<SignatureId, string>;
```

Add these exact values to each locale:

| Locale | `imageBadge` | `imageNote` |
|---|---|---|
| `de` | `Symbolbild` | `Symbolbilder · werden durch eigene Fotos ersetzt.` |
| `en` | `Symbol image` | `Symbol images · will be replaced with our own photos.` |
| `vi` | `Hình minh họa` | `Hình minh họa · sẽ thay bằng ảnh của quán.` |

Add `imageAlts` for all four IDs:

```ts
// de
imageAlts: {
  S13: "Symbolbild: Große Sushi-Platte mit verschiedenen Rollen und Nigiri",
  S8: "Symbolbild: Lachs-Nigiri mit Maki-Rollen auf dunklem Schiefer",
  Sp1: "Symbolbild: Nahaufnahme von Sushi-Rollen mit Lachs und Avocado",
  U4: "Symbolbild: Nigiri-Auswahl mit Garnelen und Lachs",
},
// en
imageAlts: {
  S13: "Symbol image: large sushi platter with assorted rolls and nigiri",
  S8: "Symbol image: salmon nigiri with maki rolls on dark slate",
  Sp1: "Symbol image: close-up of sushi rolls with salmon and avocado",
  U4: "Symbol image: nigiri selection with prawn and salmon",
},
// vi
imageAlts: {
  S13: "Hình minh họa: đĩa sushi lớn với nhiều loại cuộn và nigiri",
  S8: "Hình minh họa: nigiri cá hồi cùng maki trên đá đen",
  Sp1: "Hình minh họa: cận cảnh sushi cuộn cá hồi và bơ",
  U4: "Hình minh họa: các loại nigiri tôm và cá hồi",
},
```

- [ ] **Step 4: Add the image map and card image header**

In `src/components/home/SignatureDishes.tsx`:

1. Import `Image` from `next/image` and `type SignatureId` from `./copy`.
2. Type the existing ID tuple and add the image map:

```ts
const signatureIds = [
  "S13",
  "S8",
  "Sp1",
  "U4",
] as const satisfies readonly SignatureId[];

const signatureMedia: Record<SignatureId, string> = {
  S13: "/images/signature-deluxe.jpg",
  S8: "/images/signature-philadelphia.jpg",
  Sp1: "/images/signature-3s-rolls.jpg",
  U4: "/images/signature-ebi-tempura.jpg",
};
```

3. Inside the map, use the index to resolve the strongly typed ID:

```ts
const id = signatureIds[index];
const imageSrc = signatureMedia[id];
const imageAlt = copy.imageAlts[id];
```

4. Remove the full lime card background and the decorative ring spans. Keep the card `Link`, heading, description, variant chips, footer and reveal/stagger.
5. Add the image header as the first child of the card `Link`:

```tsx
<div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2 sm:aspect-[4/5]">
  <Image
    src={imageSrc}
    alt={imageAlt}
    fill
    sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
  />
  <div
    aria-hidden="true"
    className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent"
  />
  <span className="absolute top-3 left-3 rounded-full bg-pop px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-pop-ink uppercase">
    {categoryNames.get(item.categoryId) ?? "Sushi"}
  </span>
  <span className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/55 px-2 py-1 text-[9px] font-semibold tracking-[0.08em] text-[#f6f2e7] uppercase backdrop-blur">
    {copy.imageBadge}
  </span>
  <span
    aria-hidden="true"
    className="absolute right-3 bottom-3 font-display text-5xl font-semibold tracking-[-0.06em] text-[#f6f2e7]/60"
  >
    0{index + 1}
  </span>
  {featured ? (
    <span
      aria-hidden="true"
      className="absolute bottom-3 left-3 rounded-full bg-pop px-2 py-1 text-[9px] font-bold tracking-[0.1em] text-pop-ink uppercase"
    >
      Signature
    </span>
  ) : null}
</div>
```

6. Keep the category tag out of the text area now (it moved onto the image). Wrap the remaining text/variants/footer in a `div` with `p-5 sm:p-6` and `flex flex-1 flex-col`.
7. Card border: first card `border-pop` plus a soft pop shadow; others `border-line hover:border-accent`. Keep the hover lift and `motion-reduce` overrides.
8. Add `<p className="mt-5 text-xs text-muted">{copy.imageNote}</p>` under the cards, next to the existing `priceNote`. Keep `priceNote` too.

- [ ] **Step 5: Run the Signature unit test**

Run: `pnpm test src/components/home/home.test.tsx -t "shows the four confirmed sushi signatures"`

Expected: PASS — 4 images, 4 badges, 4 `Symbolbild:` alts, 5 links, all prices.

- [ ] **Step 6: Add the production image-loading E2E test**

Add near the other Home tests in `e2e/phase1.spec.ts`:

```ts
test("signature sushi photos load and are labelled Symbolbild", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator('section[aria-labelledby="signature-title"]');
  await section.scrollIntoViewIfNeeded();

  const images = section.locator("img");
  await expect(images).toHaveCount(4);
  const widths = await images.evaluateAll((nodes) =>
    nodes.map((node) => (node as HTMLImageElement).naturalWidth),
  );
  for (const width of widths) {
    expect(width).toBeGreaterThan(0);
  }
  await expect(section.getByText("Symbolbild", { exact: true })).toHaveCount(4);
});
```

- [ ] **Step 7: Run typecheck, lint and unit tests**

Run: `pnpm typecheck && pnpm lint && pnpm test`

Expected: all pass; unit test count stays 129.

- [ ] **Step 8: Commit**

```bash
git add src/components/home/copy.ts src/components/home/SignatureDishes.tsx src/components/home/home.test.tsx e2e/phase1.spec.ts
git commit -m "feat: add photo headers to signature sushi cards"
```

---

### Task 3: Record the decision, update progress and run full verification

**Files:**
- Modify: `docs/decisions.md` (append D-043)
- Modify: `docs/qa/phase-1-report.md` (append signature photo verification)
- Modify: `docs/progress/phase-1.html` (decision range, done bullet, E2E count)
- Modify: `docs/superpowers/specs/2026-11-29-signature-sushi-photos-design.md` (status → Accepted)
- Test: full suite

**Interfaces:**
- Consumes: implementation from Tasks 1–2.
- Produces: documented decision and verified counts.

- [ ] **Step 1: Add decision D-043**

Append this row to `docs/decisions.md`:

```markdown
| D-043 | 2026-11-29 | **Signature Sushi dùng 4 ảnh sushi stock Unsplash làm placeholder**, gắn nhãn “Symbolbild” trên ảnh + alt text + note cuối cụm; thay bằng ảnh thật trước launch. Giữ nguyên 4 món sushi, tiêu đề “Signature Sushi”, giá, variant và thứ tự. | Chủ dự án muốn ảnh món ăn thật cho cụm Signature; chọn B thay vì minh hoạ (A) hoặc đổi sang món Việt (C). Ảnh stock được ghi credit tại `docs/source/image-credits.md`. | A: minh hoạ SVG; C: đổi sang món Việt có ảnh sẵn; chờ ảnh thật | Accepted |
```

- [ ] **Step 2: Update the QA report**

Append a short “Signature Sushi photos” subsection to `docs/qa/phase-1-report.md` under Wave 5, stating:

- Four local Unsplash placeholders were added and credited.
- Every card shows the localized “Symbolbild” badge; alt starts with the localized prefix; section note added.
- `pnpm verify` passes (129/129 unit).
- `pnpm test:e2e` passes (54/54, including the new image-load test, 6 axe runs and overflow checks).
- Real restaurant photos remain a launch blocker.

- [ ] **Step 3: Update the progress artifact**

In `docs/progress/phase-1.html`:

- Change the decision range to `D-001 → D-043`.
- Add a “Đã chốt” bullet for D-043.
- Change the current E2E counts from `53 / 53` to `54 / 54` (summary grid, hero status pill and test grid).
- Keep unit counts at `129 / 129`.

- [ ] **Step 4: Mark the design as accepted**

Change the spec status line to `Accepted`.

- [ ] **Step 5: Run full verification**

Run:

```bash
pnpm verify
pnpm test:e2e
```

Expected: `pnpm verify` passes (typecheck, lint, 129/129 unit, standalone build). `pnpm test:e2e` passes 54/54, including the new signature-image test, six axe runs, and 390/1440 overflow checks.

- [ ] **Step 6: Visually check the production build**

Run:

```bash
pnpm exec playwright screenshot --viewport-size=390,844 --wait-for-timeout=2000 --full-page http://localhost:3000/ /tmp/signature-mobile.png
pnpm exec playwright screenshot --viewport-size=1440,900 --wait-for-timeout=2000 --full-page http://localhost:3000/ /tmp/signature-desktop.png
```

Inspect both screenshots: four photos, visible “Symbolbild” badges, first card's lime border/Signature badge, no clipped images, no horizontal overflow. (The standalone server is started by the Playwright config during `test:e2e`; if it has stopped, run `pnpm test:e2e` again or start the standalone server as documented in `playwright.config.ts`.)

- [ ] **Step 7: Commit docs**

```bash
git add docs/decisions.md docs/qa/phase-1-report.md docs/progress/phase-1.html docs/superpowers/specs/2026-11-29-signature-sushi-photos-design.md docs/superpowers/plans/2026-11-29-signature-sushi-photos.md .gitignore
git commit -m "docs: record signature sushi photo decision and verification"
```

---

## Self-review

- **Spec coverage:** assets, visible badge, localized alt, section note, card layout, featured card, reduced motion, credits, tests, decision, verification are each in Tasks 1–3.
- **Type consistency:** `SignatureId`, `imageAlts` and `signatureMedia` use the same four IDs `S13`, `S8`, `Sp1`, `U4` throughout; the typed record makes a missing locale key a typecheck failure.
- **Review Focus:** the badge/alt rule is pinned by the Task 2 unit test; broken assets by the Task 2 E2E naturalWidth test; overflow by existing E2E checks in Task 3.
