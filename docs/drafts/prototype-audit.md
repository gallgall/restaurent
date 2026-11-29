# Prototype audit — Night Market → Next.js

**Scope.** `prototype/` is a static, German-only preview with no build step or backend. Read its README, `night.css`, `styles.css`, `main.js`, `menu-data.js`, the 2026-11-29 handoff and spec §18–19. Reference only; nothing was changed.

## 1. Tokens and components

**Port from `night.css`.** Dark `:root` (lines 7–41) plus `html[data-mode="light"]` (43–73): paper `#0A0F0C`, surface `#111813`, surface-2 `#182219`, ink `#F2F6EE`, muted `#A4B2A7`, line `#26332A`, lime `#D9FF6B`, coral `#FF7A59`; light paper `#F1EDE1`, surface `#FFFDF6`, ink `#0B120E`, line `#D5CEC0`, accent `#3F6200`; radius 14px. Hero tokens stay scoped to `.hero` so it remains dark in both modes. Collapse aliases: `--turmeric` and `--jade` are both lime in dark but diverge in light, so use one `--accent`/`--accent-ink` and one `--coral`. Production `globals.css` has this semantic set; compare values, don't import the alias layer.

**Port components:** sticky blurred header (leaf wordmark, four links, phone, reserve, theme toggle); circular theme toggle; full-screen mobile nav + fixed call/reserve bar; hero (82svh, layered gradients, clamp headline, lime accent span, status pill, meta row, sticker, scroll hint, pointer glow); rotated lime ticker; eyebrow/section-head/section-link; 4:5 dish cards with hover lift and arrow chip; story split + sticker; scroll-snap gallery rail; hours + patterned map card; lime reserve band; footer; page-head; button variants; menu toolbar/search/category pills/rows/variant select/empty state; form card and states; legal/notice/allergen grid.

**Salvage from `styles.css` only:** reset, `:focus-visible`, `.sr-only`, `.skip-link`, `.container` (`--max:1200px`, gutter), `.section`, reveal mechanics. **Do not port:** its old token layer (Lora, `#E0B04A`/`#24594C`, 3px radius, grid gallery); `typo.html`, `typo.css`, `design-lab.*`; Lora/Fraunces/Playfair/Newsreader; `.usp-strip`; `.proto-bar`; duplicated per-page head/header/footer; `noindex`; prototype notices; string-built DOM. Skip the `.gallery-item:nth-child(n)` legacy reset.

## 2. Assets and fonts

**Fonts.** Reuse `typo-bricolage-grotesque-{latin,latin-ext,vietnamese}.woff2` (display) and `be-vietnam-pro-{400,500,600,700}-{latin,latin-ext,vietnamese}.woff2` (body), both SIL OFL 1.1. Drop 800/900; use 700. Preload Latin display + body 400; `font-display: swap`. Copy to `public/fonts/` via `next/font/local` (plan Task 2). Current `src/lib/fonts.ts` uses `next/font/google` (build-time fetch, ignores these files); prefer local. Verify Bricolage is variable before relying on 600/700.

**Images.** 13 JPGs in `prototype/assets/img/` (already in `public/images/`): hero 1920×1080, story 1100×825, interior 1400×933, dishes 900×1125 (4:5), gallery 900×600. Use `next/image` with dimensions or `fill`+`sizes`; hero priority, rest lazy. The wordmark is inline SVG, not a file. Reuse `prototype/favicon.svg`.

**Credits.** `prototype/CREDITS.md` and `docs/source/image-credits.md` list Unsplash IDs and URLs; photographer names are absent (license allows, spec wants source notes). `CREDITS.md` omits Bricolage and the legacy fonts — add Bricolage + OFL URL. All images are placeholders needing approval/replacement; never assign stock to a specific dish.

## 3. Interaction behavior and pitfalls

1. **Theme flash:** blocking head script sets `data-mode` pre-paint (`?mode=` > stored > dark). Keep inline script + `suppressHydrationWarning`; never read storage in `useEffect` or server render. Wrap storage in try/catch, dark fallback. Prototype uses `vf-mode`/`data-mode`, production uses `vf-theme`/`data-theme`; keep one (optionally migrate). Update `theme-color` in the script and toggle; keep `color-scheme` on the root.

2. **Mobile nav:** prototype closes on link/Escape and returns focus but does not trap focus, mark content `inert`, or close on client-route change. Close on pathname change and desktop resize; use a focus trap or native `<dialog>`, keep `aria-expanded`/`aria-controls`, and `scrollbar-gutter: stable` to avoid shift. Footer needs 88px bottom padding.

3. **Menu search/variants:** reuse lowercase → NFD → strip U+0300–U+036F → `đ`→`d`; it handles `Phở`, `Bún`, `Gỏi`; test uppercase/multi-word. It indexes number/name/description only, so variant-only terms (“Hähnchen”, “Lachs”) miss — include variant labels. One native `<select>` per multi-variant item; announce price changes (`aria-live`). Keep integer cents; format with `Intl.NumberFormat(locale, EUR)` (prototype hard-codes `de-DE`). Scrollspy hard-codes `header + 150px`; measure the sticky toolbar and set `scroll-margin-top` accordingly. Put the sushi/Vietnamese tab in the URL (`?menu=sushi`), default sushi; don't render both hidden.

4. **Form demo:** native `checkValidity()` plus ≥2h, ≤30 days, 1–12, privacy. `new Date(date + "T" + time)` parses in the browser timezone, not Europe/Berlin — server-side Berlin validation is authoritative, including DST; client validation for UX. Time slots (12:00–21:30) and the 2h/30d/12-person limits are unconfirmed policy. The success pattern (hide form, focus `tabindex="-1"`) is sound, but production needs pending/error states, not simulated success; Resend stays server-side with honeypot/rate limit, no DB.

5. **Map:** iframe is created only on click, so no OSM request before consent. But `innerHTML=""` destroys the fallback link and focus, with no load/error state. Preserve consent text + OSM/Google links, move focus to the iframe/wrapper; no Google embed in phase 1.

6. **Ticker overflow:** rotated `-1.2deg`, scaled `1.02`, two identical groups translating `-50%`, clipped by `overflow-x:hidden` on `html,body`. Keep clipping, but prefer `overflow-x: clip` on a wrapper: `hidden` creates a scroll container and can break sticky positioning. Keep groups identical/`aria-hidden`; pause on hover; stop on reduced motion; animate transform only.

7. **Reduced motion:** `night.css` disables ticker/stickers/scroll-line/hero entrance; `styles.css` zeroes durations; `main.js` disables the glow at load. Keep the media query, but listen for `matchMedia(...).change`. Do not leave `.js .reveal` at opacity 0 when JS fails — add a no-observer/timeout fallback.

8. **Status/SSR:** HTML says “Jetzt geöffnet · bis 22:00” before JS recalculates, so a closed restaurant can look open (permanently wrong without JS). Compute `getOpenStatus()` server-side in Europe/Berlin, refresh each minute and on `visibilitychange`; drive “öffnet morgen” from `hours.ts`.

## 4. Copy safety

**Safe UI strings:** navigation (`Speisekarte`, `Über uns`, `Besuch`, `Kontakt`); skip-link; menu labels; actions (`Tisch reservieren`, `Reservierung anfragen`, `Karte laden`, `In OpenStreetMap öffnen`, `Route planen`); `Öffnungszeiten`, `Allergene & Zusatzstoffe`, `Alle Preise inkl. MwSt.`, `Keine Gerichte gefunden`, `Versuchen Sie einen anderen Suchbegriff.`; form labels; `Anfrage senden`, `Weitere Anfrage`, generic `Vielen Dank!`.

**Owner confirmation required:** all hours (`täglich 12–22`, `Vorläufige Zeiten. Feiertage können abweichen.`); sushi-first positioning versus `Vietnamesische Küche, mitten in Leipzig.`, `Vietnamesisch · Japanisch · Thai`, `Vietnam trifft Japan und Thailand.`; house-made claims (`Vieles entsteht im Haus …`); dietary claims (`viele vegane und vegetarische Optionen`, `Vegan & vegetarisch … mehr als eine Beilage`) — unverified, filters deferred; signature dishes/prices (four Vietnamese, not sushi); ticker items (`Phở`, `Bún Bò Nam Bộ`, `Sommerrollen`, `Mango-Curry`, `Poke Bowl`); reservation policy (12-person limit, 2h/30d, “telefonisch oder per E-Mail”); allergen wording (`Allergeninformationen erhalten Sie bei unserem Personal`, “Buchstaben … wird derzeit geprüft”) — replace with confirmed legend + “Allergene auf Anfrage”; entrance note `Neulindenau · direkt an der Lützner Straße`; NAP, Impressum/Datenschutz, tax statement.

**Drop:** `Vorschau/Prototyp …`, `Hinweis: Dies ist ein Prototyp …`, `So sieht die Bestätigung aus …`, `Prototyp:` notices, `noindex`, prototype footer note.

## 5. Component split

```text
layout/  SiteHeader, ThemeScript, ThemeToggle, MobileNav, LocaleSwitcher,
         SiteFooter, MobileActionBar
home/    Hero, HeroGlow, Ticker, SignatureDishes, StorySection, Gallery, VisitTeaser
menu/    MenuExplorer, MenuTabs, MenuSearch, MenuCategoryNav, MenuList,
         MenuItemRow, VariantSelector, AllergenCodes
visit/   ReservationForm, MapCard, OpeningHoursTable
ui/      Button, Container, Section, SectionHeading, PageHead, OpenStatus, Reveal
```

- `layout`: header/footer server; `ThemeScript` inline; toggle/nav/locale client. Nav owns focus trap/route-close; toggle owns storage/aria/meta.
- `home`: server except `HeroGlow` (pointer → CSS vars; fine pointer + reduced motion) and `Reveal` (shared observer, fallback); ticker content `aria-hidden`.
- `menu`: `MenuExplorer` owns client state (menu, query, URL); list/rows/codes stay server-rendered for SEO; filter with `hidden`.
- `visit`: `ReservationForm` (RHF + Zod + Berlin-time rules) and `MapCard` client; hours server.
- `ui`: server presentational; `OpenStatus` takes a server initial value + client refresh; `Reveal` is the one motion wrapper.
- Logic in `src/lib/` (`theme.ts`, `open-status.ts`, `format.ts`, `menu-search.ts`, `validation/reservation.ts`); content in `src/content/`; components never read PDFs or env. `menu-data.js` shape is right (`id/num/name/desc/variants[].key/label/priceCents`, category `id/name/vi/intro`), but its helpers hard-code prices; convert to typed content.
