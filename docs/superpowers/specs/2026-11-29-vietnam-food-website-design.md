# Vietnam Food Leipzig — Thiết kế website giai đoạn 1

- **Ngày:** 2026-11-29
- **Trạng thái:** Draft chờ duyệt
- **Tên tạm:** Vietnam Food (chưa chốt tên chính thức)
- **Địa chỉ:** Lützner Str. 133, 04179 Leipzig
- **Điện thoại:** 0341 24706728 (chính), 0341 24841334 (phụ)
- **Mô hình:** Nhà hàng có chỗ ngồi (dine-in); tạm giả định có thêm takeaway/delivery
- **Menu hiện tại:** `menu-quán.pdf` (11 trang, PDF có text layer; bản sao tại `docs/source/menu-source.pdf`); ~90 món, 10 nhóm, có mô tả/giá/mã allergen và biến thể đạm. Không có nhóm sushi, đồ uống, tráng miệng.

---

## 1. Mục tiêu và bối cảnh

Xây website cho một quán ăn châu Á mới tại Neulindenau, Leipzig. Khách hàng mục tiêu là người dân Leipzig, đặc biệt khu Lindenau/Plagwitz/Neulindenau: sinh viên, gia đình trẻ, dân sáng tạo, người quan tâm đồ chay và khách quốc tế.

Mục tiêu dài hạn là một nền tảng đầy đủ giống [Leo Sushi Berlin](https://leo-sushi-berlin.de): menu online, đặt bàn, đặt món, tài khoản, tích điểm. Tuy nhiên, giai đoạn 1 chỉ cần một website giới thiệu nhanh, đẹp, mobile-first, giúp khách:

1. Biết quán là ai, ở đâu, mở cửa khi nào.
2. Xem menu và giá rõ ràng, lọc được món chay/vegan.
3. Gọi điện hoặc gửi yêu cầu đặt bàn.
4. Mở chỉ đường đến quán.

Thành công của giai đoạn 1: website được index trên Google, khách tìm thấy menu/giờ/địa chỉ trong vài giây, form đặt bàn gửi được, và không có lỗi pháp lý cơ bản.

## 2. Định vị và khách hàng

**Định vị:** “Vietnamese kitchen with Japanese/Thai influences, mitten in Leipzig.” Không định vị là “nhà hàng châu Á” chung chung. Menu PDF có lợi thế rõ: pho, bún bò Nam Bộ, cà ri, rau thơm, đồ chay/pho chay, poke bowl, teriyaki/udon/miso. Đây là chất riêng để kể chuyện. PDF hiện **không có nhóm sushi**; nếu quán có sushi ngoài PDF, bổ sung sau khi xác nhận.

**Khách hàng chính:**

- Người đi ăn trưa gần nhà/cơ quan, cần menu rõ, giá tầm trung, phục vụ nhanh.
- Sinh viên và người trẻ ở Lindenau/Plagwitz, quan tâm món chay, giá hợp lý, không khí thân mật.
- Gia đình trẻ và khách quốc tế, cần bản tiếng Anh.
- Khách đặt bàn cho tối/nhóm bạn, cần số điện thoại và form đặt bàn đơn giản.
- Giai đoạn sau: khách đặt giao hàng qua Lieferando/Wolt và khách quay lại dùng tích điểm.

**Điều không muốn trở thành:**

- Một website “châu Á” chung chung, copy giao diện Leo Sushi.
- Một trang chỉ có PDF menu.
- Một website giả tạo review, giờ mở cửa sai, phí giao hàng không khớp.
- Một website nặng, chậm, khó dùng trên điện thoại.
- Một website đẹp nhưng không giúp khách gọi/đến quán.

## 3. Phạm vi giai đoạn 1

### Trong phạm vi

- Trang chủ giới thiệu quán, món signature, câu chuyện, vị trí, giờ mở cửa.
- Trang menu HTML đầy đủ từ PDF, có biến thể món/giá, lọc vegan/vegetarian (với dữ liệu xác nhận), link allergen.
- Trang “Besuch”: địa chỉ, giờ, bản đồ, chỉ đường, form yêu cầu đặt bàn.
- Trang “Über uns”: câu chuyện, nguyên liệu, giá trị; nội dung do chủ quán cung cấp.
- Trang “Kontakt”: điện thoại, email (khi có), địa chỉ, giờ.
- Trang pháp lý: Impressum, Datenschutz, Allergene.
- Song ngữ Đức/Anh; tiếng Đức mặc định.
- SEO local, schema Restaurant, sitemap, Open Graph, analytics không cookie.
- Placeholder wordmark, ảnh stock có license cho bản dựng; public launch cần ảnh thật hoặc ảnh stock được chủ quán duyệt, không dùng ảnh món không có thật.

### Ngoài phạm vi giai đoạn 1

- Giỏ hàng, checkout, thanh toán online, phí giao hàng.
- Tài khoản khách, lịch sử đơn, tích điểm/loyalty.
- Đặt bàn có kiểm tra chỗ trống theo thời gian thực.
- Đặt món online trên website; giai đoạn 1 chỉ đặt qua điện thoại và link đối tác ở giai đoạn 2.
- CMS admin cho chủ quán tự sửa; giai đoạn 1 sửa qua dev/Claude.
- App native/PWA, đa chi nhánh, tiếng Việt trên website.
- Review tự động từ Google; chỉ thêm khi có profile thật.
- Dark mode.

## 4. Các hướng đã cân nhắc và quyết định

| Hướng | Mô tả | Ưu điểm | Nhược điểm |
|---|---|---|---|
| **A. Custom Next.js + content nhẹ** | Next.js App Router, TypeScript, Tailwind; menu/giờ ở file dữ liệu có cấu trúc; Vercel; giai đoạn 3 thêm Supabase/Stripe | Nhanh, mobile-first, SEO tốt, thiết kế tự do, lên platform dễ, hosting rẻ | Sửa menu cần dev/Claude; muốn tự sửa phải thêm CMS nhẹ |
| B. WordPress + WooCommerce | Theme + plugin đặt bàn/ordering | Chủ quán tự sửa; hệ sinh thái lớn; dễ bàn giao agency địa phương | Nặng, bảo trì/security, thiết kế bị khung, plugin dễ xung đột |
| C. Webflow/Framer + dịch vụ ngoài | No-code; đặt bàn qua OpenTable/Resmio; ordering qua Lieferando/Wolt | Ra mắt nhanh nhất, mẫu đẹp, không cần code | Phí tháng, khó làm tài khoản/loyalty riêng, phụ thuộc bên thứ ba |

**Quyết định:** chọn **A**. Lý do: mục tiêu cuối là nền tảng đầy đủ, cần thiết kế riêng và SEO local; giai đoạn 1 vẫn nhẹ, chưa cần database. Rủi ro “khó sửa menu” được giảm bằng dữ liệu có cấu trúc + có thể thêm CMS nhẹ ở giai đoạn 2 mà không làm lại site.

## 5. Kiến trúc thông tin

Tiếng Đức mặc định tại `/`; tiếng Anh tại `/en`.

| Trang | Đường dẫn DE | Đường dẫn EN | Mục đích |
|---|---|---|---|
| Home | `/` | `/en` | Giới thiệu, món signature, giờ, vị trí, CTA |
| Speisekarte | `/speisekarte` | `/en/menu` | Menu HTML đầy đủ, lọc món, giá |
| Besuch | `/besuch` | `/en/visit` | Địa chỉ, giờ, bản đồ, form đặt bàn |
| Über uns | `/ueber-uns` | `/en/about` | Câu chuyện, nguyên liệu, giá trị |
| Kontakt | `/kontakt` | `/en/contact` | Điện thoại, email, địa chỉ |
| Impressum | `/impressum` | `/en/imprint` | Pháp lý bắt buộc |
| Datenschutz | `/datenschutz` | `/en/privacy` | Chính sách dữ liệu |
| Allergene | `/allergene` | `/en/allergens` | 14 allergen, thông tin món |

Form đặt bàn nằm ở `/besuch#reservieren`; CTA “Reservieren” trên header trỏ tới đây. Giai đoạn 2 có thể tách `/reservieren`.

## 6. Đặc tả từng trang

### 6.1 Header và footer

**Header:**

- Wordmark tạm “Vietnam Food” (text logo, dễ thay).
- Nav: Speisekarte, Über uns, Besuch, Kontakt.
- Chuyển ngôn ngữ DE/EN.
- Số điện thoại click-to-call trên desktop.
- Nút chính “Reservieren” trỏ `/besuch#reservieren`.
- Mobile: hamburger menu, nút gọi và đặt bàn cố định ở bottom bar (không che nội dung).

**Footer:**

- Tên, địa chỉ, hai số điện thoại, email (khi có).
- Giờ mở cửa tóm tắt.
- Nav phụ + Impressum + Datenschutz + Allergene.
- Language switch.
- Social icons chỉ hiện khi có link thật; không dùng link `#` giả.

### 6.2 Trang chủ

Thứ tự section:

1. **Hero:** ảnh món hoặc không gian quán (16:9), headline “Vietnamesische Küche, mitten in Leipzig.”, subcopy ngắn, CTA “Speisekarte ansehen” + “Tisch reservieren”, badge trạng thái “Jetzt geöffnet · bis 22:00” (tính theo giờ), địa chỉ nhỏ.
2. **USP strip:** 3–4 điểm: frische Kräuter, vegan & vegetarisch, dine-in & Abholung (nếu xác nhận), Lützner Straße 133.
3. **Signature dishes:** 4 món từ menu (ví dụ Pho, Bún Bò Nam Bộ, Mango-Curry, Poke Bowl), ảnh + tên + giá + link menu. Chỉ dùng món/giá có trong PDF.
4. **Story:** 2 đoạn ngắn về bếp Việt, rau thơm, nước dùng, gia đình; ảnh. Nội dung do chủ quán cung cấp, không tự bịa.
5. **Gallery:** 4–6 ảnh (placeholder giai đoạn 1; ảnh thật trước launch).
6. **Besuch:** địa chỉ, giờ mở cửa, bản đồ click-to-load, nút chỉ đường, số điện thoại.
7. **Reservation band:** “Tisch reservieren” + số điện thoại + link form.
8. **Footer.**

Không có section testimonial/review trong giai đoạn 1 vì chưa có Google Business Profile và không được tạo review giả. Giai đoạn 2 thêm khi có review thật.

### 6.3 Trang Speisekarte

- Tiêu đề + intro ngắn.
- Sticky category nav: Vorspeisen, Salate, Suppen, Teriyaki, Poke Bowl, Wok-Gerichte, Nudelsuppen, Nudelsalate, Gebratene Nudeln, Gebratener Reis. Đây là toàn bộ nhóm có trong PDF hiện tại; không có sushi, đồ uống, tráng miệng hay lunch menu. Nếu chủ quán có thêm, cần bổ sung dữ liệu và cập nhật IA.
- Ô tìm kiếm theo tên món.
- Filter “Vegetarisch” và “Vegan” chỉ hiện khi dữ liệu món xác nhận; không đoán.
- Danh sách món dạng list (không phải card lớn) để 90 món vẫn dễ quét:
  - Tên món, mô tả ngắn, mã allergen (khi có dữ liệu), tag chay/vegan/cay.
  - Nếu món có biến thể đạm: hiển thị selector (Tofu, Hähnchen, Rind, Garnelen, Lachs…) và giá cập nhật theo biến thể.
  - Giá format `de-DE` EUR; lưu dạng cent.
- Link “Allergene & Zusatzstoffe” tới `/allergene`.
- CTA cuối trang: “Tisch reservieren”, “Telefonisch bestellen” (nếu takeaway xác nhận).
- Không nhúng PDF làm menu chính; PDF chỉ có thể tải ở giai đoạn sau nếu cần bản in.

**Chuyển đổi dữ liệu từ PDF:**

- Nguồn: `docs/source/menu-source.pdf` (bản sao từ `~/Downloads/menu-quán.pdf`); PDF có text layer nên trích xuất được, không phải scan.
- Giữ nguyên tên món tiếng Đức; thêm bản dịch tiếng Anh.
- Đổi tạm:
  - “Leo Salat” → “Salat Vietnam”.
  - “3S Spezial-Soße” → “Haus-Spezial-Soße”.
- Chuẩn hóa lỗi chính tả/đánh số (“Tufu”, “9.Japan Gyoza”, số thứ tự trùng).
- Tách món gốc và biến thể đạm/giá.
- Giữ mã allergen gốc; cần bảng legend từ chủ quán. Nếu chưa có, trang Allergene ghi “Allergeninformationen erhalten Sie bei unserem Personal” và không hiển thị mã chưa xác nhận.

### 6.4 Trang Besuch

- Địa chỉ lớn, hai số điện thoại click-to-call.
- Bản đồ: click-to-load OpenStreetMap (không tải iframe/Google Maps mặc định để tránh consent), link “Route planen” mở Google Maps.
- Bảng giờ mở cửa theo ngày; badge “Jetzt geöffnet/geschlossen”; ghi chú giờ lễ nếu có.
- Thông tin dine-in; takeaway/delivery nếu xác nhận.
- Form đặt bàn:
  - Felder: Name, Telefon, E-Mail, Datum, Uhrzeit, Personen (1–12), Anmerkung, Datenschutz-Checkbox.
  - Không kiểm tra chỗ trống thời gian thực; ghi rõ “Anfrage – wir bestätigen telefonisch oder per E-Mail”.
  - Giới hạn: trong vòng 30 ngày, giờ mở cửa, đặt trước tối thiểu 2 giờ; nhóm >12 gọi điện.
  - Validate client + server bằng Zod; honeypot + kiểm tra thời gian submit; rate limit best-effort in-memory (không thêm shared store giai đoạn 1).
  - Gửi email đến quán qua Resend; env `RESEND_API_KEY`, `RESERVATION_TO_EMAIL`, `RESERVATION_FROM_EMAIL`.
  - Success/error state rõ ràng; fallback hiển thị số điện thoại nếu gửi lỗi.
- Không có form liên hệ chung ở giai đoạn 1; trang Kontakt dùng điện thoại/email.

### 6.5 Trang Über uns

- Câu chuyện quán, triết lý nguyên liệu, rau thơm, nước dùng, đồ chay.
- Ảnh không gian/bếp/đội ngũ (placeholder giai đoạn 1).
- Không bịa lịch sử gia đình, giải thưởng, số năm kinh nghiệm; chờ nội dung thật.

### 6.6 Trang Kontakt

- Địa chỉ, điện thoại, email (khi có), giờ mở cửa.
- Link chỉ đường, link đặt bàn.
- Không có form liên hệ riêng.

### 6.7 Trang pháp lý

**Impressum:** tên pháp lý, địa chỉ, điện thoại, email, người đại diện, mã số thuế/USt-IdNr nếu có. Cần chủ quán cung cấp; không launch nếu thiếu.

**Datenschutz:** Vercel hosting/log, form đặt bàn (dữ liệu nào, mục đích, thời gian lưu), Resend là processor, Vercel Analytics không cookie, OpenStreetMap click-to-load, quyền của khách, liên hệ. Không dùng Google Fonts/Google Maps mặc định.

**Allergene:** danh sách 14 allergen theo LMIV; bảng mã A/B/C… khi có legend; ghi chú “Allergene auf Anfrage” nếu chưa đủ dữ liệu. Khi chuyển sang đặt món online giai đoạn 3, phải có mapping đầy đủ trước khi bán.

## 7. Mô hình dữ liệu menu

```ts
export type DietTag = "vegan" | "vegetarian" | "spicy";

export interface MenuVariant {
  id: string;
  label: { de: string; en: string }; // Tofu, Hähnchen, Rind, Garnelen, Lachs
  priceCents: number;
  allergens?: string[]; // mã A/B/C... map sang LMIV
  diet?: DietTag[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: { de: string; en: string };
  description: { de: string; en: string };
  variants: MenuVariant[];
  tags?: DietTag[];
  allergens?: string[];
  featured?: boolean;
  image?: string;
}
```

- Giá lưu bằng **cent** để tránh lỗi số thực; format bằng `Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" })`.
- Mỗi món luôn có ít nhất một variant; món một giá dùng variant “Standard”.
- `allergens` có thể ở cấp món hoặc variant; variant override nếu khác.
- Category có `id`, `name.de`, `name.en`, `order`.
- Site config riêng: tên, địa chỉ, điện thoại, email, giờ, tọa độ, social, domain.
- Validate dữ liệu bằng Zod khi build/test: ID duy nhất, giá > 0, category tồn tại, variant không rỗng.
- Test tự động cho logic “đang mở/đóng” theo Europe/Berlin, kể cả ngày nghỉ/nghỉ lễ nếu có.

## 8. Thiết kế hình ảnh

**Concept:** “Vietnamese contemporary + Leipzig editorial”. Ba từ khóa: ấm, thủ công, địa phương. Không đèn lồng/rồng/đỏ-vàng sáo rỗng; không copy Leo Sushi.

**Màu sắc:**

| Token | Hex | Dùng cho |
|---|---|---|
| Paper | `#F4EFE6` | Nền chính |
| Surface | `#FFFDF8` | Card, form |
| Ink | `#1B1A17` | Chữ chính |
| Muted | `#6F6A60` | Chữ phụ |
| Line | `#D9D0C2` | Viền, divider |
| Turmeric | `#E0B04A` | CTA chính, highlight |
| Jade | `#24594C` | Accent, tag vegan |
| Terracotta | `#B9553F` | Accent nhỏ, giá/khuyến mãi |
| Danger | `#A33A2B` | Lỗi form |

Nếu menu giấy đen/vàng đã là nhận diện, giữ đen + vàng làm accent; dùng paper/jade để cân bằng.

**Typography:**

- Display: **Lora** (serif) cho headline; body: **Be Vietnam Pro** (sans) cho nội dung.
- Cả hai cần subset `latin`, `latin-ext`, `vietnamese`; kiểm tra kỹ dấu tiếng Việt và umlaut tiếng Đức.
- Self-host qua `next/font`; không gọi Google Fonts runtime.
- Scale dùng `clamp()`: 14/16/18/24/32/48/64.

**Bố cục:**

- Container tối đa 1200px; gutter 16px mobile, 24px tablet, 48px desktop.
- Grid 12 cột; section padding 64–96px desktop, 40–56px mobile.
- Ảnh hero 16:9; ảnh món 4:5; ảnh không gian 3:2.
- Bo góc 2–4px; pill cho tag; shadow rất nhẹ.
- Nền paper có thể thêm grain rất nhẹ bằng CSS; không dùng ảnh nền nặng.
- Motion 150–250ms; tôn trọng `prefers-reduced-motion`; không autoplay carousel.

**Hình ảnh:**

- Giai đoạn dựng: ảnh stock có license (Unsplash/Pexels), lưu local, ghi nguồn trong `CREDITS.md`; không hotlink.
- Trước launch: thay bằng ảnh thật (món, không gian, đội ngũ). Nên có 30–40 ảnh; 4:5 và 16:9; ánh sáng tự nhiên, khói, tay bưng bát, rau thơm.
- Không dùng ảnh từ Leo Sushi.

## 9. Nội dung và ngôn ngữ

- Tiếng Đức mặc định; tiếng Anh đầy đủ cho các trang chính. Giai đoạn 1 chưa có tiếng Việt.
- Giọng điệu: ấm, trực tiếp, không sáo; dùng “Sie” để phù hợp nhiều lứa tuổi, tránh câu quá dài.
- Ví dụ copy:
  - Hero: “Vietnamesische Küche, mitten in Leipzig.”
  - Sub: “Frische Kräuter, hausgemachte Saucen und Gerichte, die satt machen – ob mit Fleisch, Fisch oder vegan.”
  - CTA: “Speisekarte ansehen”, “Tisch reservieren”, “Route planen”.
  - Form: “Reservierungsanfrage – wir bestätigen telefonisch oder per E-Mail.”
- Menu mô tả ngắn 1–2 câu, giữ nguyên thành phần chính; không thêm claim “gesund”/“bio” nếu chưa xác nhận.
- Không dùng review/testimonial giả; không claim “beste”/“Nr. 1”.
- Bản dịch tiếng Anh do người/Claude soạn, cần chủ quán duyệt trước launch.

## 10. Kỹ thuật

**Stack:**

- Next.js (App Router) + TypeScript strict + Tailwind CSS.
- `next-intl` cho DE/EN; `localePrefix: "as-needed"`; DE tại `/`, EN tại `/en`.
- `next/font` cho Be Vietnam Pro + Lora; subset latin/latin-ext/vietnamese.
- `zod` cho validate dữ liệu và form.
- Không database giai đoạn 1; content ở `src/content/`.
- Deploy Vercel; repo GitHub; Node 22 LTS + pnpm (cần cài trên máy dev).
- Analytics: Vercel Analytics (không cookie) hoặc Plausible; không Google Analytics giai đoạn 1.
- Map: OpenStreetMap click-to-load; link chỉ đường Google Maps.
- Email form: Resend qua Route Handler `POST /api/reservation`; env vars; honeypot + kiểm tra thời gian submit; rate limit best-effort in-memory. Không thêm shared store/vendor giai đoạn 1; ghi rõ giới hạn, nếu bị spam thì thêm Upstash/Vercel Firewall và cập nhật Datenschutz.
- Tests: Vitest cho logic menu/giờ; Playwright smoke test cho các trang chính và form (nếu thời gian cho phép).
- Lint/format: ESLint + Prettier; `tsc --noEmit` trong CI.

**Cấu trúc thư mục dự kiến:**

```text
src/
  app/
    [locale]/
      page.tsx
      speisekarte/page.tsx
      besuch/page.tsx
      ueber-uns/page.tsx
      kontakt/page.tsx
      impressum/page.tsx
      datenschutz/page.tsx
      allergene/page.tsx
    api/reservation/route.ts
    layout.tsx
  components/
  content/
    site.ts
    menu.ts
    categories.ts
    allergens.ts
  lib/
    hours.ts
    format.ts
    validation.ts
  messages/
    de.json
    en.json
public/
  images/
```

**Hiệu năng:**

- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.
- LCP < 2.5s, CLS < 0.1, INP < 200ms.
- `next/image` AVIF/WebP; `sizes` đúng; hero priority; ảnh below-fold lazy.
- Font subset + `display: swap`; không thư viện animation nặng; map chỉ tải khi click.
- Menu page 90 món: server-render, không client-side filter toàn bộ nếu không cần; filter/search có thể client-side nhẹ.

**Accessibility:**

- WCAG 2.1 AA: contrast ≥ 4.5:1 cho text thường, focus visible, skip link, semantic headings, label cho form, alt text, keyboard nav, `prefers-reduced-motion`.
- Kiểm tra bằng axe DevTools/Playwright; không chỉ dựa vào Lighthouse.

## 11. SEO và local SEO

- Title pattern:
  - Home: “Vietnam Food Leipzig – Vietnamesische Küche in Neulindenau”
  - Menu: “Speisekarte – Vietnam Food Leipzig”
  - Visit: “Besuch & Reservierung – Vietnam Food Leipzig”
- Meta description riêng từng trang, có địa chỉ/khu/cuisine.
- Schema `Restaurant`/`LocalBusiness`: name, address, telephone, openingHoursSpecification, servesCuisine (Vietnamese, Asian), priceRange (€€), menu URL, acceptsReservations true, geo (cần tọa độ), image, url. Chỉ thêm `Sushi` nếu menu thực tế có nhóm sushi.
- `hreflang` de/en; canonical; sitemap.xml; robots.txt; OG image.
- Google Business Profile: tạo/claim ở giai đoạn 0; NAP nhất quán; ảnh; giờ; menu link; review link khi có.
- Từ khóa tự nhiên: “vietnamesisches Restaurant Leipzig”, “asiatisch essen Leipzig”, “Lützner Straße”, “Neulindenau”, “vegan vietnamesisch Leipzig”. Không nhồi nhét.
- Địa chỉ nằm trong khu có nhiều thương hiệu cùng địa chỉ; cần mô tả rõ lối vào/biển hiệu khi có thông tin, tránh khách nhầm.

## 12. Pháp lý và quyền riêng tư

- **Impressum** theo § 5 DDG: tên, địa chỉ, điện thoại, email, người đại diện, USt-IdNr nếu có. Cần dữ liệu thật trước launch.
- **Datenschutz** theo Art. 13 DSGVO: hosting Vercel, server logs, form đặt bàn, Resend, analytics không cookie, map click-to-load, thời gian lưu, quyền truy cập/xóa, liên hệ.
- **Cookie consent** theo § 25 TDDDG: chỉ cần nếu dùng cookie/tracking không thiết yếu; thiết kế giai đoạn 1 tránh cookie để không cần banner. Nếu thêm analytics có cookie, phải có consent.
- **Allergene** theo LMIV/LMIDV: 14 allergen; thông tin phải có trước khi khách đặt món. Giai đoạn 1 chưa bán online nên có thể ghi “auf Anfrage”, nhưng phải có bảng legend và dữ liệu món trước khi mở online ordering giai đoạn 3.
- **Giá** theo Preisangabenverordnung: giá cuối cùng gồm VAT; phí giao hàng (giai đoạn sau) phải hiển thị rõ.
- **BFSG** (từ 28.06.2025) cho dịch vụ số/online ordering giai đoạn 3; kiểm tra nghĩa vụ và ngoại lệ doanh nghiệp nhỏ trước khi bán online.
- Không dùng Google Fonts runtime, Google Maps iframe mặc định, ảnh stock không license.
- Đây là hướng dẫn kỹ thuật, không thay thế tư vấn pháp lý; nên nhờ luật sư/Steuerberater kiểm tra Impressum/Datenschutz/AGB trước launch.

## 13. Lộ trình

| Giai đoạn | Thời gian dự kiến | Nội dung | Điều kiện hoàn thành |
|---|---|---|---|
| **0. Nền móng** | 3–5 ngày | Chốt tên/domain/email/giờ/takeaway; legend allergen; logo/ảnh; Google Business Profile; cài Node; khởi tạo repo | Có đủ dữ liệu launch-blocker; asset placeholder sẵn sàng |
| **1. Website giới thiệu** | 2–3 tuần | Toàn bộ trang trong mục 5; menu HTML; form đặt bàn; SEO; analytics; test; deploy preview | Acceptance criteria mục 14 đạt; chủ quán duyệt nội dung |
| **2. Đặt bàn & đối tác** | 3–4 tuần | Công cụ đặt bàn (Resmio/OpenTable/Google Reserve); link Lieferando/Wolt; newsletter; review thật; QR menu; CMS nhẹ nếu cần | Đặt bàn/đơn tăng; có số liệu |
| **3. Nền tảng riêng** | 6–10 tuần | Giỏ hàng/checkout; Stripe/PayPal/tiền mặt; tài khoản; lịch sử đơn; vùng giao hàng; loyalty v1 | Có volume đủ lớn; pháp lý/allergen đầy đủ |
| **4. Mở rộng** | 4–8+ tuần | PWA/app; nhiều chi nhánh; CRM; loyalty nâng cao | Nhu cầu thực tế |

Thời gian là ước lượng khi nội dung/ảnh sẵn sàng. Giai đoạn 1 có thể launch trước khi có ordering; giai đoạn 3 chỉ nên làm khi lượng đơn qua đối tác đủ lớn.

## 14. Acceptance criteria giai đoạn 1

- Trang chủ, menu, visit, about, contact, legal load được ở DE/EN, mobile/desktop.
- Menu lấy đúng từ PDF; biến thể/giá đúng; không còn “Leo Salat”/“3S” nếu chưa xác nhận quyền thương hiệu.
- Địa chỉ, hai số điện thoại, giờ mở cửa hiển thị đúng; trạng thái mở/đóng đúng theo Europe/Berlin.
- Form đặt bàn gửi email thành công trong test; có success/error state; có privacy checkbox; không lưu dữ liệu vào database.
- Bản đồ click-to-load hoạt động; link chỉ đường mở đúng địa chỉ.
- Impressum, Datenschutz, Allergene có nội dung; không launch nếu thiếu dữ liệu pháp lý.
- Không có review/testimonial giả; không có link social giả.
- Lighthouse đạt mục tiêu; axe không có lỗi nghiêm trọng; keyboard dùng được.
- SEO metadata/schema/sitemap/hreflang có; Google index được.
- Ảnh stock có license và được ghi nguồn; ảnh món/không gian phải là ảnh thật hoặc được chủ quán duyệt trước public launch; không dùng ảnh món không có thật.

## 15. Rủi ro và câu hỏi mở

### Rủi ro

- **Brand/asset tạm:** tên “Vietnam Food”, logo và ảnh stock có thể không đại diện; phải thay trước launch.
- **Dữ liệu pháp lý thiếu:** không thể launch nếu thiếu Impressum/Datenschutz/allergen.
- **Menu PDF lỗi:** chính tả, đánh số, biến thể giá; cần QA thủ công.
- **Allergen chưa đủ:** không được bán online giai đoạn 3 khi chưa có mapping đầy đủ.
- **Địa chỉ nhiều thương hiệu:** khách có thể nhầm lối vào; cần mô tả biển hiệu/lối vào.
- **Chưa có Google Business Profile:** bất lợi local SEO; làm ở giai đoạn 0.
- **Email form:** cần domain gửi đã xác thực SPF/DKIM với Resend; test kỹ.
- **Node chưa cài:** cần cài Node 22 LTS + pnpm trước khi code.
- **Scope creep:** giai đoạn 1 dễ bị kéo sang ordering/loyalty; giữ gate.

### Câu hỏi mở (chủ quán trả lời)

**Ưu tiên trước khi lập plan (từ builder check):**

1. **Quan hệ thương hiệu:** Quán là mới hoàn toàn hay tiếp quản/rebrand từ quán cũ? Có Google Business Profile, domain, Lieferando/Wolt listing cũ không? Menu text do quán tự soạn hay lấy từ Leo Sushi? — Nếu là rebrand, phải claim/rename profile và redirect NAP; nếu menu copy, phải viết lại mô tả để tránh rủi ro bản quyền.
2. **Phạm vi menu:** PDF có phải toàn bộ menu hiện tại? Có sushi/đồ uống/tráng miệng/lunch ngoài PDF không? Có biến thể size/portion/giá lunch không? — Ảnh hưởng IA, data model và khối lượng dịch.
3. **Launch gate:** Có thể public launch với ảnh stock có license + “Allergene auf Anfrage” không, hay phải có ảnh thật/legal review? Bộ lọc vegan có bắt buộc launch? — Quyết định critical path và acceptance.
4. **Tài khoản & ngày launch:** Có ngày khai trương cố định không? Ai đứng tên GitHub, Vercel, domain, Resend, Google Business Profile/Search Console? — Quyết định lịch và bước access.

**Chi tiết phase 0:**

1. Tên chính thức và domain mong muốn?
2. Giờ mở cửa chính xác, ngày nghỉ, giờ lễ?
3. Có takeaway/delivery không? Nếu có: nhận đơn thế nào, phí/giao khu vực, link Lieferando/Wolt?
4. Bảng legend allergen (A/B/C… tương ứng allergen nào) và xác nhận món vegan/vegetarian?
5. Email liên hệ, tên pháp lý/người đại diện, USt-IdNr cho Impressum?
6. Logo/ảnh thật: khi nào có? Có thể chụp ảnh món/không gian không?
7. Ai nhận email đặt bàn, thời gian phản hồi, số khách tối đa, chính sách hủy?
8. Lối vào/biển hiệu tại Lützner Str. 133; khu dine-in có tách khỏi bếp chung không?
9. Có Google Business Profile chưa? Ai quản lý?
10. Bản dịch tiếng Anh có cần duyệt riêng không?
11. Tên tạm “Salat Vietnam” và “Haus-Spezial-Soße” có ổn không?
12. Có lunch menu/giá riêng không?

## 16. Quyết định đã chốt

- Khách hàng ở **Leipzig**, không phải Berlin.
- Quán có **dine-in**; tạm giả định takeaway/delivery.
- Menu hiện tại là **PDF**; ảnh menu giấy không phải nguồn chuẩn.
- Đổi tạm “Leo Salat” → “Salat Vietnam”; “3S Spezial-Soße” → “Haus-Spezial-Soße”.
- Chọn hướng **A: custom Next.js + content nhẹ**.
- Giai đoạn 1 chưa có ordering/account/loyalty; ưu tiên giới thiệu, menu, đặt bàn, chỉ đường.
- Không dùng review/testimonial giả; không dùng Google Fonts/Google Maps mặc định.
- Dùng placeholder wordmark/ảnh stock có license cho bản dựng; public launch cần ảnh thật hoặc ảnh stock được chủ quán duyệt, không dùng ảnh món không có thật.
- Menu PDF hiện tại chỉ có 10 nhóm (không sushi/đồ uống/tráng miệng/lunch); phase 1 bám đúng PDF. Nếu chủ quán có món ngoài PDF, bổ sung sau khi xác nhận.
- Rate limit form đặt bàn: best-effort in-memory + honeypot; chưa thêm shared store/vendor giai đoạn 1.
- Public launch phải có đủ dữ liệu Impressum/Datenschutz và giờ mở cửa chính xác; có thể build/preview với placeholder.
- Quan hệ thương hiệu (mới/rebrand), quyền dùng menu text, ngày launch và account ownership: chờ chủ quán xác nhận ở phase 0.

## 17. Việc còn lại cho builder

- Chọn cấu trúc component cụ thể, đặt tên file, chia section.
- Quyết định chi tiết CSS (spacing scale, shadow, hover/focus state) trong token đã chốt.
- Viết copy nháp tiếng Đức/Anh từ dàn ý; chủ quán duyệt.
- Chọn implementation cụ thể cho search/filter menu (client-side hay URL params).
- Viết test cho logic giờ mở cửa, format giá, validate form.
- Thiết lập CI, preview deploy, kiểm tra Lighthouse/axe.
- Đề xuất ảnh stock cụ thể và ghi nguồn; không dùng ảnh có watermark.
- Các câu hỏi mở ở mục 15 do chủ quán quyết định, không tự bịa.

---

## 18. Cập nhật 2026-11-29 – hướng thiết kế đã chọn

Chủ dự án đã duyệt hướng **A – Night Market** từ Design Lab và yêu cầu áp dụng cho
prototype 8 trang. Phần màu sắc/typography ở mục 8 được thay bằng hướng này cho
bản dựng hiện tại; các token cũ (Lora, paper/jade/turmeric) chỉ còn giá trị lịch sử.

- **Cảm giác:** trẻ, năng lượng, “night market” đương đại; không còn chất
  blog/newspaper. Dark là mặc định; có light mode riêng (không chỉ đảo màu).
- **Font:** display **Bricolage Grotesque**, body **Be Vietnam Pro**. Bỏ Lora.
- **Màu dark:** nền `#0A0F0C`, surface `#111813`, ink `#F2F6EE`, line `#26332A`,
  accent lime `#D9FF6B`, coral `#FF7A59`.
- **Màu light:** nền `#F1EDE1`, surface `#FFFDF6`, ink `#0B120E`, line `#D5CEC0`,
  accent `#3F6200`, highlight lime `#D9FF6B`.
- **Motion:** ticker marquee, reveal on scroll, hover/zoom card, hero glow theo
  chuột, sticker float, CTA sticker; tôn trọng `prefers-reduced-motion`.
- **Dark/light toggle** ở header, lưu `localStorage`; toàn bộ trang dùng chung.
- **Áp dụng:** các trang chính (`index.html`, `speisekarte.html`, `besuch.html`,
  `ueber-uns.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`,
  `allergene.html`) dùng `assets/css/night.css`, giữ nguyên menu/form/map/status.
- **Design Lab:** `prototype/design-lab.html` vẫn chứa A/B/C để tham khảo; B và C
  không phải hướng production.
- **Chưa thay đổi:** nội dung, giá, giờ placeholder, ảnh stock, pháp lý, form demo
  không gửi email; các câu hỏi mở ở mục 15 vẫn cần chủ quán xác nhận.
- Khi build Next.js: port token/component Night Market, theme toggle, giữ
  menu/search/variant/booking/map; thêm EN.
