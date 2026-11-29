# Handoff – 3S Sushi Leipzig prototype (Night Market)

- **Ngày:** 2026-11-29
- **Trạng thái:** Prototype tĩnh đã áp dụng hướng **A – Night Market**. **Chưa phải production.**
- **Ngôn ngữ:** prototype tiếng Đức; production **DE/EN/VI**. **Tài liệu:** tiếng Việt.
- **Chủ dự án:** đã xem prototype và thấy “khá tốt”; chưa duyệt nội dung/pháp lý để launch.
- **Cập nhật:** menu sushi đã có (`docs/source/sushi-menu-source.pdf`); phase 1 **sushi-first**; giá/tên P/Pa đã chốt (P = Panierte Big Rolls, Pa = Panierte Mini Rolls; Pa5/Pa7 = 6,50 €; Special Rolls 4 pcs = 6,50 € / 8 pcs = 7,50 €); filter vegan/vegetarian để sau; map static/OSM + Google link đã chốt; **legend allergen đã có** (`docs/source/allergen-legend.pdf` / `.md`); GBP tạm hoãn đến khi có website + email doanh nghiệp.
- **Phase 1 bổ sung:** dark mode, DE/EN/VI, sushi-first (2 menu), ảnh signature, map static/OSM + Google link, form Resend server-side, không form liên hệ chung; filter vegan/vegetarian để sau. Xem spec §19. Các mục dữ liệu còn thiếu đánh dấu tại `docs/content-todo.md`.
- **Server hiện tại:** `http://localhost:4173` (background process có thể đã dừng; xem cách chạy lại bên dưới).

---

## 0. TL;DR cho session tiếp theo

1. Đây là **prototype HTML/CSS/JS tĩnh**, không có build step, không có Next.js, không có backend.
2. Hướng thiết kế đã chọn là **A – Night Market**, đã áp lên 8 trang chính:
   - dark là mặc định, có light mode;
   - font display Bricolage Grotesque, body Be Vietnam Pro;
   - ticker marquee, hero glow, sticker, hover/reveal animation;
   - menu/search/variant, form demo, map, mobile bar vẫn hoạt động.
3. **B và C** vẫn còn trong `prototype/design-lab.html` để tham khảo, không phải hướng production.
4. Prototype + docs đã được merge vào **`main`**; branch **`prototype/night-market`** vẫn còn trong lịch sử. Chưa push/deploy.
5. **Chưa có Node** trên máy; muốn build Next.js production cần cài Node 22 LTS + pnpm.
6. Nội dung/giá/giờ/ảnh/pháp lý vẫn là **placeholder**; form không gửi email; site `noindex` và chưa deploy.

---

## 1. Cách chạy & xem

```bash
cd /Users/gamestudio/Documents/projects/restaurent/prototype
python3 -m http.server 4173
```

Mở:

- Trang chính: <http://localhost:4173/>
- Menu: <http://localhost:4173/speisekarte.html>
- Đặt bàn: <http://localhost:4173/besuch.html>
- Design Lab A/B/C: <http://localhost:4173/design-lab.html>

Có thể ép mode bằng query:

- `?mode=dark`
- `?mode=light`

Theme toggle thật nằm ở header mọi trang; lựa chọn lưu vào `localStorage` key `vf-mode`.
Design Lab dùng key riêng `vf-lab-*`, không ảnh hưởng site chính.

Không cần Node, npm hay build gì để xem prototype.

---

## 2. Quyết định & phạm vi

- Người dùng phản hồi bản đầu tiên quá formal/giống blog/newspaper; yêu cầu dark mode, trẻ hơn, sống động hơn, có animation.
- Đã dựng 3 hướng trong Design Lab:
  - **A – Night Market** (đã chọn, đã áp dụng)
  - **B – Saigon Pop** (chỉ tham khảo)
  - **C – Fresh Bowl** (chỉ tham khảo)
- Hướng A dùng: nền tối, lime `#D9FF6B`, coral `#FF7A59`, Bricolage Grotesque, ticker, hero glow, sticker, card hover, gallery ngang.
- Vẫn giữ phạm vi **giai đoạn 1**: giới thiệu, menu, đặt bàn demo, địa chỉ/giờ, pháp lý placeholder. Không có ordering/account/loyalty.
- Spec gốc vẫn chọn Next.js cho production; mục 18 của spec đã ghi nhận hướng A. Bảng màu/font cũ ở mục 8 chỉ còn giá trị lịch sử cho bản Night.
- Site hiện chỉ tiếng Đức; production thêm EN + VI (bản Việt do chủ quán review).

---

## 3. File map

### Trang chính (8 trang)

| File | Nội dung |
|---|---|
| `prototype/index.html` | Home: hero, ticker, 4 món signature, story, gallery ngang, visit + map, CTA |
| `prototype/speisekarte.html` | Menu 10 nhóm; search, category nav, variant selector |
| `prototype/besuch.html` | Địa chỉ, giờ, map, form đặt bàn demo |
| `prototype/ueber-uns.html` | Story, ảnh, 3 giá trị |
| `prototype/kontakt.html` | Địa chỉ, 2 số điện thoại, giờ, CTA |
| `prototype/impressum.html` | Impressum placeholder |
| `prototype/datenschutz.html` | Datenschutz placeholder |
| `prototype/allergene.html` | 14 allergen LMIV + ghi chú dữ liệu chưa đủ |

### Trang phụ / tham khảo

- `prototype/design-lab.html` – A/B/C switcher + dark/light; A là hướng đã áp dụng.
- `prototype/typo.html` – bảng so sánh font cũ; **legacy**, không link từ site; có thể xoá.
- `prototype/favicon.svg`

### CSS

- `assets/css/fonts.css` – @font-face Lora + Be Vietnam Pro các weight.
- `assets/css/fonts-typo.css` – Bricolage Grotesque, Fraunces, Playfair, Newsreader (Bricolage đang dùng; các font còn lại chủ yếu cho trang typo).
- `assets/css/styles.css` – **base cũ** (layout, component, responsive). Vẫn được load trước `night.css`.
- `assets/css/night.css` – **skin Night Market**: token dark/light, header, hero, ticker, dish cards, gallery ngang, CTA, form/menu/legal override, animation. Đây là file quan trọng nhất khi port sang production.
- `assets/css/design-lab.css` – CSS riêng cho Design Lab A/B/C.
- `assets/css/typo.css` – CSS trang so sánh font (legacy).

### JS

- `assets/js/main.js` – theme toggle + localStorage, hero glow, mobile nav, reveal, status giờ Leipzig, render menu/search/variant, form validation demo, map click-to-load.
- `assets/js/menu-data.js` – 10 nhóm, 49 món gốc, 146 biến thể đạm/giá; dữ liệu lấy từ menu Việt/Á. **Prototype chưa có menu sushi**; production sẽ thêm ~108 món sushi và đặt sushi-first.
- `assets/js/design-lab.js` – logic A/B/C + dark/light riêng của Design Lab.

### Assets & tài liệu

- `assets/fonts/` – font self-host.
- `assets/img/` – ảnh Unsplash (hero, món, story, interior, gallery-1…6).
- `prototype/README.md` – hướng dẫn ngắn + mô tả Design Lab.
- `prototype/CREDITS.md` – license font/ảnh.
- `docs/superpowers/specs/2026-11-29-vietnam-food-website-design.md` – spec, mục 18 là amendment hướng A.
- `docs/handoff/2026-11-29-night-market-prototype-handoff.md` – file này.

> **Lưu ý:** header/footer/theme toggle/head script được lặp lại trong 8 file HTML.
> Không có generator/build step trong repo. Nếu sửa nav/footer/theme toggle phải sửa
> đủ 8 file. Không copy file HTML cũ từ đâu; bản hiện tại là source.

---

## 4. Hành vi quan trọng

### Theme dark/light

- Mỗi trang có script inline trong `<head>` đọc `?mode=` hoặc `localStorage.vf-mode`,
  mặc định `dark`, gắn `data-mode` lên `<html>` trước khi CSS paint.
- `main.js` đồng bộ `aria-label`/`aria-pressed`, cập nhật `meta[name=theme-color]`,
  lưu `vf-mode` khi bấm toggle.
- `night.css` định nghĩa token dark ở `:root` và override light ở
  `html[data-mode="light"]`.
- Hero luôn tối (ảnh + overlay) ở cả hai mode; phần còn lại đổi palette.

### Menu

- `menu-data.js` là source of truth. Render client-side vào `#menu-root`.
- Search normalize tiếng Việt có dấu; category nav sticky/scrollspy; chọn biến thể
  cập nhật giá; hash từ home (ví dụ `speisekarte.html#cat-nudelsuppen`) được scroll
  sau khi render.
- Mã allergen trên menu **có thể hiển thị** cùng legend (`docs/source/allergen-legend.pdf`); món không có mã ghi “auf Anfrage”. Cần xác nhận H/I và sulfite (12).
- Không có filter vegan/vegetarian vì dữ liệu chưa xác nhận.

### Form đặt bàn

- Validate ngày/giờ (min 2h, max 30 ngày), 1–12 người, privacy checkbox.
- Không gửi email; success state là demo, có ghi rõ “Prototyp”.
- Production dự kiến dùng Resend + route handler (xem spec).

### Map & status

- Map OpenStreetMap chỉ load iframe sau khi bấm “Karte laden”.
- Route link mở Google Maps.
- Status mở/đóng tính theo Europe/Berlin với giờ placeholder 12:00–22:00; vì vậy
  có thể hiện “Geschlossen” dù giờ người xem khác.

### Animation

- Ticker, reveal-on-scroll, hero glow theo chuột, sticker float/wiggle, card hover.
- Có `prefers-reduced-motion`; ticker pause on hover.
- Không dùng thư viện animation nặng.

### Mobile

- Header gọn: brand + theme toggle + hamburger; reserve chuyển xuống bottom bar.
- Bottom bar cố định: Anrufen / Reservieren.
- Mobile nav overlay; body scroll lock; theme toggle vẫn ở header.
- Menu page có toolbar sticky; gallery ngang trên home.

---

## 5. Đã kiểm tra những gì

- 8 trang trả `HTTP 200`; không thấy 404 hay console error trong các lần kiểm tra.
- Menu: 10 categories, 49 items; search “pho” trả Phở/Pho Tron/Pho Xao;
  variant 77 đổi 9,90 → 12,90 €; anchor `#cat-nudelsuppen` hoạt động.
- Form demo success; map click-to-load tạo iframe OSM.
- Theme toggle dark → light, reload giữ mode; sang trang khác giữ mode.
- Mobile: không tràn ngang (390/390), header actions nằm trong viewport,
  mobile nav mở/đóng được.
- axe-core 4.10.2, WCAG 2.1 A/AA:
  - 8 trang × 2 mode × 1440px/390px = **32/32 pass**;
  - Design Lab 6 theme/mode combos × 2 viewport = **12/12 pass**.
- Những test này là ad-hoc (Python Playwright + Chrome), **không có test suite
  trong repo**. Nếu làm production phải thêm Vitest/Playwright thật.

---

## 6. Known limitations / gotchas

- **Placeholder nội dung:** giờ, ảnh stock, legal text, món thiếu mã allergen, email. Tên quán “3S Sushi” đã chốt; không launch với dữ liệu còn placeholder.
- **Form không gửi email**, success chỉ demo. Không có database.
- **Prototype chỉ tiếng Đức**; production cần EN + VI.
- **Chưa có filter vegan/vegetarian** (để sau); mã allergen hiển thị được với legend, nhưng cần rà món thiếu mã.
- **Menu prototype hiện chỉ có menu Việt/Á**, chưa có sushi/đồ uống/tráng miệng/lunch. Production thêm menu sushi (~108 món) và đặt sushi-first; sushi PDF có vài giá thiếu/không rõ cần xác nhận.
- **Ảnh Unsplash** là placeholder; phải thay bằng ảnh thật/được duyệt trước launch.
- **Legal pages có placeholder**; Impressum/Datenschutz cần dữ liệu thật và review.
- **Chưa cài Node** trên máy; production Next.js cần Node 22 LTS + pnpm.
- **Header/footer lặp 8 file**, không có build/generator. Sửa global phải sửa hết.
- **CSS 2 lớp:** `styles.css` là base cũ khá lớn; `night.css` override. Đừng xoá
  `styles.css` nếu chưa kiểm tra toàn bộ; production nên port token/component từ
  `night.css`, không copy cả đống legacy.
- **Legacy dư:** `typo.html`, `typo.css`, các font Fraunces/Playfair/Newsreader/Lora,
  `.proto-bar` CSS, USP strip bị `display:none` trong `index.html`. Dọn sau nếu muốn.
- **Ticker/gallery overflow:** site dùng `overflow-x: hidden` để clip ticker xoay;
  đừng bỏ nếu chưa kiểm tra mobile.
- **Menu render bằng JS:** anchor từ home cần JS; nếu tắt JS menu trống (có noscript).
- **`vf-mode`** là key theme của site; **`vf-lab-*`** là của Design Lab. Đừng lẫn.
- **Site `noindex`**, chưa deploy, chưa analytics/cookie. Map OSM chỉ tải khi click.
- **Git:** `main` đã merge commit prototype + docs; branch `prototype/night-market` vẫn còn;
  chưa push. Trước khi sửa lớn, hỏi chủ dự án nếu cần push/backup.

---

## 7. Câu hỏi mở cần chủ quán trả lời (trước production/launch)

Xem đầy đủ ở spec mục 15. Tối thiểu cần:

1. Domain + email + tên pháp lý cho Impressum (tên quán đã chốt: **3S Sushi**).
2. Quan hệ thương hiệu: quán mới hay rebrand? Có Google Business Profile /
   Lieferando/Wolt listing cũ? Menu text có nguồn gốc từ đâu?
3. Giờ mở cửa chính xác, ngày nghỉ/ngày lễ.
4. Có takeaway/delivery không? Kênh nhận đơn, phí, khu vực giao.
5. Legend allergen đã có; cần xác nhận H/I (trùng “Schalenfrüchte”), sulfite (12), và rà món không có mã (hiển thị “auf Anfrage”). Mapping đầy đủ trước online ordering. Filter vegan/vegetarian để sau.
6. Dữ liệu Impressum: tên pháp lý, người đại diện, USt-IdNr, email.
7. Ai nhận email đặt bàn, thời gian phản hồi, số khách tối đa, chính sách hủy.
8. Logo/ảnh thật: khi nào có? Có được dùng ảnh stock cho launch không?
9. Bản dịch EN/VI có cần duyệt riêng không? (Bản Việt do chủ quán review.)
10. Ai sở hữu GitHub/DigitalOcean/domain/Resend/Google Business Profile?
11. Ngày launch dự kiến.
12. Menu sushi: giá/tên nhóm đã chốt (P = Panierte Big Rolls, Pa = Panierte Mini Rolls; Pa5/Pa7 = 6,50 €; Special Rolls 4 pcs = 6,50 / 8 pcs = 7,50). Legend allergen đã có; cần xác nhận H/I + sulfite (12) và món thiếu mã.

Không tự bịa câu trả lời; các placeholder phải được thay trước khi public.

---

## 8. Next steps

### Nếu tiếp tục prototype

- Chỉnh nội dung/giờ/ảnh nếu chủ quán cung cấp.
- Có thể dọn legacy (`typo.html`, font dư, USP hidden) để repo gọn.
- Có thể thêm EN/VI nếu muốn xem trước, nhưng production mới là bản đủ.
- B/C vẫn trong Design Lab để tham khảo; nếu đổi hướng phải làm lại trên 8 trang.

### Nếu chuyển sang production

1. Chốt các câu hỏi ở mục 7/spec §15.
2. Sau khi có website + email doanh nghiệp, tạo/claim Google Business Profile theo `docs/google-business-profile-setup.md` (cần signage + verification; verify mất vài ngày).
3. Cài Node 22 LTS + pnpm (hiện chưa có).
4. Lập plan theo quy trình `superpowers:writing-plans` trước khi code.
5. Scaffold Next.js App Router + TypeScript strict + Tailwind; port token/component
   từ `night.css`; self-host Bricolage + Be Vietnam Pro; dark mặc định + light toggle;
   animation tôn trọng `prefers-reduced-motion`.
6. `next-intl` cho DE (mặc định) + EN + VI; giữ IA ở spec mục 5.
7. Port `menu-data.js` + sushi menu (`sushi-menu-source.pdf`) sang content có type/Zod; sushi-first (tab Sushi mặc định, home/SEO dẫn sushi); giữ variant/giá cent; filter vegan/vegetarian để sau. Dùng đúng tên P = Panierte Big Rolls, Pa = Panierte Mini Rolls; Pa5/Pa7 = 6,50 €; allergen hiển thị mã + legend cho món có mã, món thiếu mã “auf Anfrage”. Xem `docs/content-todo.md`.
8. Route handler đặt bàn + Resend; map static/OSM click-to-load + link Google Maps; analytics không cookie.
9. SEO/schema/sitemap/hreflang; legal pages thật; images thật.
10. Vitest + Playwright; CI (tsc, lint, test); deploy DigitalOcean; kiểm tra Lighthouse/axe.
11. Đối chiếu acceptance criteria spec §14 trước khi launch.

---

## 9. Checklist 15 phút đầu cho session sau

1. Đọc file này + `prototype/README.md` + spec (đặc biệt §14, §15, §18, §19).
2. `git status` – `main` đã có prototype + handoff; branch `prototype/night-market`
   vẫn còn nếu cần đối chiếu.
3. Chạy server; mở home/menu/besuch; thử theme toggle, menu, form, map, mobile nav.
4. Hỏi chủ dự án: tiếp tục chỉnh prototype hay chuyển sang plan/build production.
5. Nếu production: chốt blockers ở mục 7 trước, không tự bịa giờ/pháp lý/ảnh.

---

## 10. Số liệu nhanh

- 8 trang chính + Design Lab + trang typo legacy.
- 10 nhóm menu, 49 món gốc, 146 biến thể đạm/giá.
- 3 hướng Design Lab: A đã áp dụng, B/C tham khảo.
- Theme key site: `vf-mode`; Design Lab: `vf-lab-theme`, `vf-lab-mode`, `vf-lab-override`.
- Server: Python `http.server`, port `4173`.
- Git: `main` đã merge (initial `ab067dd`); branch `prototype/night-market`; chưa push.
- Máy: Python 3.14 có; Node/npm/pnpm chưa cài.
- Axe: 32/32 site checks + 12/12 Design Lab checks pass.
- Ảnh: Unsplash, credit ở `CREDITS.md`; chưa phải ảnh quán.
