# 3S Sushi Leipzig – Prototype giai đoạn 1

Đây là **prototype tĩnh** (HTML/CSS/JS, không build) để xem trước hướng thiết kế
của website giai đoạn 1. Đây không phải code production: bản chính thức sẽ được
xây bằng Next.js theo spec trong `docs/superpowers/specs/`.

> Handoff cho session tiếp theo:
> [`docs/handoff/2026-11-29-night-market-prototype-handoff.md`](../docs/handoff/2026-11-29-night-market-prototype-handoff.md)

## Xem prototype

Cách nhanh nhất:

```bash
cd prototype
python3 -m http.server 4173
```

Sau đó mở <http://localhost:4173>.

Có thể mở trực tiếp `index.html` bằng trình duyệt, nhưng nên dùng local server để
font, ảnh và anchor hoạt động ổn định nhất.

## Những gì đã có

- 8 trang: Startseite, Speisekarte, Besuch & Reservierung, Über uns, Kontakt,
  Impressum, Datenschutz, Allergene.
- Menu đầy đủ từ PDF: 10 nhóm, 49 món gốc, 146 biến thể đạm/giá.
  - Tìm kiếm theo tên/mô tả (hỗ trợ tiếng Việt có dấu).
  - Sticky category nav, active state, tự cuộn ngang trên mobile.
  - Chọn biến thể (Tofu, Hähnchen, Rind, Garnelen, Lachs …) và giá cập nhật.
  - Giá lưu dạng cent, format `de-DE` EUR.
- Trạng thái mở/đóng tính theo Europe/Berlin, giờ placeholder 12:00–22:00.
- Mobile-first: hamburger menu, bottom bar gọi điện/đặt bàn.
- Form đặt bàn demo: validate ngày/giờ, tối thiểu 2 giờ trước, tối đa 30 ngày,
  1–12 người, checkbox Datenschutz, success state.
- Bản đồ OpenStreetMap chỉ tải khi bấm “Karte laden”.
- Giao diện **Night Market** (hướng A): dark-first + light mode, font display Bricolage
  Grotesque + Be Vietnam Pro, ticker chạy, hero glow, hover/reveal animation.
- Theme toggle (Dark/Light) ở header, lưu lựa chọn trong localStorage; mặc định dark.
- Design tokens, font self-host, ảnh stock có license.
- Các trang pháp lý có cấu trúc và placeholder rõ ràng; toàn bộ prototype
  `noindex`.


## Design Lab – 3 hướng thiết kế mới

Mở `design-lab.html` (qua server ở trên) hoặc
<http://localhost:4173/design-lab.html>.

Ba hướng dùng chung nội dung, khác nhau về màu sắc, font, layout và animation:

- **A – Night Market**: dark-first, neon lime, chữ sans lớn, ticker chạy, glow
  theo chuột. Trẻ, năng lượng, hợp khách tối.
- **B – Saigon Pop**: nền kem, đỏ/cà chua/vàng, viền dày, sticker, polaroid,
  card xoay nhẹ, nút bật nảy. Vui, đường phố, nổi bật.
- **C – Fresh Bowl**: nền mint/trắng, card bo tròn, gradient mềm, blob bay,
  sticker xoay chậm. Nhẹ, tươi, hợp bữa trưa/gia đình.

Cả ba đều có **light + dark mode** riêng (không chỉ đảo màu) và tôn trọng
`prefers-reduced-motion`. Dùng dock ở cuối trang để đổi A/B/C và Dark/Light.
Có thể mở trực tiếp:

- `design-lab.html?theme=night&mode=dark`
- `design-lab.html?theme=pop&mode=light`
- `design-lab.html?theme=fresh&mode=light`

Hướng **A – Night Market** đã được áp dụng cho 8 trang chính. B và C vẫn mở được
trong `design-lab.html` để tham khảo.

## Giới hạn của prototype

- **Prototype chỉ tiếng Đức.** Bản DE/EN/VI đầy đủ thuộc build Next.js (VI do chủ quán review).
- **Không có backend.** Form đặt bàn không gửi email; success state chỉ demo.
- **Giờ mở cửa, ảnh, nội dung, pháp lý là placeholder.** Cần chủ quán xác nhận
  trước launch.
- **Chưa có filter vegan/vegetarian** vì dữ liệu món chưa được xác nhận; không
  đoán (theo spec).
- **Chưa hiển thị mã allergen trên menu** vì chưa có bảng legend; trang
  Allergene ghi rõ thông tin tại quán.
- **Không có CMS, reservation thật, ordering, account hay loyalty.**
- Ảnh là ảnh stock Unsplash cho mục đích dựng prototype, không phải ảnh thật của
  quán. Xem `CREDITS.md`.

## Cấu trúc

```text
prototype/
  index.html
  speisekarte.html
  besuch.html
  ueber-uns.html
  kontakt.html
  impressum.html
  datenschutz.html
  allergene.html
  favicon.svg
  assets/
    css/fonts.css      @font-face self-host
    css/styles.css     design system + layout + responsive
    js/menu-data.js    dữ liệu menu từ PDF
    js/main.js         menu, search, status, nav, form, map
    fonts/             Lora + Be Vietnam Pro (woff2)
    img/               ảnh stock đã tải local
  CREDITS.md
  README.md
```

## Ghi chú kỹ thuật

- Font self-host, subset latin / latin-ext / vietnamese, không gọi Google Fonts
  runtime.
- Ảnh có `width`/`height` và lazy-load (trừ hero) để hạn chế CLS.
- `prefers-reduced-motion` được tôn trọng; reveal animation tắt khi người dùng
  chọn giảm chuyển động.
- Các trang dùng chung header/footer markup; không có build step.
- Dữ liệu menu được trích từ `docs/source/menu-source.pdf`; đã đổi tên
  “Leo Salat” → “3S Salat”, giữ “3S Spezial-Soße”,
  “Tufu Bowl” → “Tofu Bowl” theo spec.

## Bước tiếp theo

1. Chủ dự án duyệt hướng thiết kế / nội dung từ prototype này.
2. Chốt các câu hỏi mở trong spec (giờ, takeaway, allergen legend, ảnh thật,
   pháp lý).
3. Lập plan và build bản Next.js production, port design tokens từ
   `assets/css/night.css` (Night Market).
