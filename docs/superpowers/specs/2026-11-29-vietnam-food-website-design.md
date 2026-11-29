# 3S Sushi Leipzig — Thiết kế website giai đoạn 1

- **Ngày:** 2026-11-29
- **Trạng thái:** Approved for build – phase 1 (Night Market; content/legal TODOs tracked in `docs/content-todo.md`). Implementation plan: `docs/superpowers/plans/2026-11-29-3s-sushi-phase-1-production.md`.
- **Tên quán:** 3S Sushi
- **Địa chỉ:** Lützner Str. 133, 04179 Leipzig
- **Điện thoại:** 0341 24706728 (chính), 0341 24841334 (phụ)
- **Mô hình:** Nhà hàng có chỗ ngồi (dine-in); tạm giả định có thêm takeaway/delivery
- **Menu hiện tại:** 2 nguồn:
  - `docs/source/menu-source.pdf`: 11 trang, 10 nhóm, ~49 món gốc/146 biến thể (Việt/Á).
  - `docs/source/sushi-menu-source.pdf`: 6 trang, **11 nhóm sushi, 115 món** (Sushi Menüs, Maki, Inside Out, Crunchy, Sashimi, Nigiri, Panierte Big Rolls, Panierte Mini Rolls, Special Rolls, Fire Special Nigiri F1–F5, Temaki Te1–Te6).
  - Tổng **164 món gốc** (49 + 115); chưa có đồ uống/tráng miệng/lunch. Có mã allergen; legend đã có tại `docs/source/allergen-legend.pdf` / `.md`.
- **Ưu tiên:** sushi-first. Home, menu và SEO dẫn bằng sushi; món Việt/Á là bổ trợ.
- **Lưu ý dữ liệu:** giá Pa5/Pa7 = 6,50 €; P1–P7 = Panierte Big Rolls, Pa1–Pa7 = Panierte Mini Rolls; Special Rolls 4 pcs = 6,50 €, 8 pcs = 7,50 € (PDF in ngược cột). Còn lỗi chính tả cần QA.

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

**Định vị:** “Sushi & vietnamesische Küche, mitten in Leipzig.” Ưu tiên **sushi-first**: sushi menus, maki, inside-out, crunchy, sashimi, nigiri, special rolls; món Việt/Á (pho, bún bò Nam Bộ, cà ri, wok, poke) là bổ trợ. Đây là chất riêng để kể chuyện và cũng khớp tên quán 3S Sushi. Không định vị là “nhà hàng châu Á” chung chung.

**Khách hàng chính:**

- Khách tìm sushi/maki/nigiri ở tây Leipzig, cần menu sushi rõ, giá và set menü.
- Người đi ăn trưa gần nhà/cơ quan, cần menu rõ, giá tầm trung, phục vụ nhanh.
- Sinh viên và người trẻ ở Lindenau/Plagwitz, quan tâm món chay (filter để sau), giá hợp lý, không khí thân mật.
- Gia đình trẻ và khách quốc tế, cần bản tiếng Anh/Việt.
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
- Trang menu HTML đầy đủ 2 nguồn (sushi + Việt/Á), **sushi-first**, có biến thể món/giá, link allergen.
- Trang “Besuch”: địa chỉ, giờ, bản đồ, chỉ đường, form yêu cầu đặt bàn.
- Trang “Über uns”: câu chuyện, nguyên liệu, giá trị; nội dung do chủ quán cung cấp.
- Trang “Kontakt”: điện thoại, email (khi có), địa chỉ, giờ.
- Trang pháp lý: Impressum, Datenschutz, Allergene.
- Ba ngôn ngữ **Đức / Anh / Việt**; tiếng Đức mặc định, tiếng Việt cho chủ quán và cộng đồng người Việt.
- **Dark mode + light toggle** (Night Market): dark mặc định, lưu lựa chọn; cả hai mode phải đạt contrast/QA.
- SEO local, schema Restaurant, sitemap, Open Graph, analytics không cookie.
- Placeholder wordmark, ảnh stock có license cho bản dựng; public launch cần ảnh thật hoặc ảnh stock được chủ quán duyệt, không dùng ảnh món không có thật.
- Ảnh món: ưu tiên ảnh thật cho 4–8 món signature; không gán ảnh stock cho từng món cụ thể.

### Ngoài phạm vi giai đoạn 1

- Giỏ hàng, checkout, thanh toán online, phí giao hàng.
- Tài khoản khách, lịch sử đơn, tích điểm/loyalty.
- Đặt bàn có kiểm tra chỗ trống theo thời gian thực.
- Đặt món online trên website; giai đoạn 1 chỉ đặt qua điện thoại và link đối tác ở giai đoạn 2.
- CMS admin cho chủ quán tự sửa; giai đoạn 1 sửa qua dev/Claude.
- App native/PWA, đa chi nhánh.
- Filter vegan/vegetarian (để sau; phase 1 không hiển thị filter).
- Review tự động từ Google; chỉ thêm khi có profile thật.

## 4. Các hướng đã cân nhắc và quyết định

| Hướng | Mô tả | Ưu điểm | Nhược điểm |
|---|---|---|---|
| **A. Custom Next.js + content nhẹ** | Next.js App Router, TypeScript, Tailwind; menu/giờ ở file dữ liệu có cấu trúc; DigitalOcean Droplet; giai đoạn 3 thêm Supabase/Stripe | Nhanh, mobile-first, SEO tốt, thiết kế tự do, lên platform dễ, hosting rẻ | Sửa menu cần dev/Claude; muốn tự sửa phải thêm CMS nhẹ |
| B. WordPress + WooCommerce | Theme + plugin đặt bàn/ordering | Chủ quán tự sửa; hệ sinh thái lớn; dễ bàn giao agency địa phương | Nặng, bảo trì/security, thiết kế bị khung, plugin dễ xung đột |
| C. Webflow/Framer + dịch vụ ngoài | No-code; đặt bàn qua OpenTable/Resmio; ordering qua Lieferando/Wolt | Ra mắt nhanh nhất, mẫu đẹp, không cần code | Phí tháng, khó làm tài khoản/loyalty riêng, phụ thuộc bên thứ ba |

**Quyết định:** chọn **A**. Lý do: mục tiêu cuối là nền tảng đầy đủ, cần thiết kế riêng và SEO local; giai đoạn 1 vẫn nhẹ, chưa cần database. Rủi ro “khó sửa menu” được giảm bằng dữ liệu có cấu trúc + có thể thêm CMS nhẹ ở giai đoạn 2 mà không làm lại site.

## 5. Kiến trúc thông tin

Tiếng Đức mặc định tại `/`; tiếng Anh tại `/en`; tiếng Việt tại `/vi`.

| Trang | Đường dẫn DE | Đường dẫn EN | Đường dẫn VI | Mục đích |
|---|---|---|---|---|
| Home | `/` | `/en` | `/vi` | Giới thiệu, món signature, giờ, vị trí, CTA |
| Speisekarte | `/speisekarte` | `/en/menu` | `/vi/thuc-don` | Menu sushi-first + món Việt/Á; tab Sushi mặc định |
| Besuch | `/besuch` | `/en/visit` | `/vi/ghe-tham` | Địa chỉ, giờ, bản đồ, form đặt bàn |
| Über uns | `/ueber-uns` | `/en/about` | `/vi/ve-chung-toi` | Câu chuyện, nguyên liệu, giá trị |
| Kontakt | `/kontakt` | `/en/contact` | `/vi/lien-he` | Điện thoại, email, địa chỉ |
| Impressum | `/impressum` | `/en/impressum` | `/vi/impressum` | Pháp lý bắt buộc |
| Datenschutz | `/datenschutz` | `/en/datenschutz` | `/vi/datenschutz` | Chính sách dữ liệu |
| Allergene | `/allergene` | `/en/allergene` | `/vi/allergene` | 14 allergen, thông tin món |

Bản tiếng Đức của Impressum/Datenschutz là bản pháp lý chính; EN/VI là bản dịch tham khảo. Form đặt bàn nằm ở `/besuch#reservieren`; CTA “Reservieren” trên header trỏ tới đây. Giai đoạn 2 có thể tách `/reservieren`.

## 6. Đặc tả từng trang

### 6.1 Header và footer

**Header:**

- Wordmark “3S Sushi” (text logo tạm; thay bằng logo thật khi có).
- Nav: Speisekarte, Über uns, Besuch, Kontakt.
- Chuyển ngôn ngữ DE/EN/VI.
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

1. **Hero:** ảnh sushi hoặc không gian quán (16:9), headline “Sushi & vietnamesische Küche, mitten in Leipzig.”, subcopy ngắn, CTA “Sushi-Karte ansehen” + “Tisch reservieren”, badge trạng thái “Jetzt geöffnet · bis 22:00” (tính theo giờ), địa chỉ nhỏ.
2. **USP strip:** 3–4 điểm: frisch gerollt, sushi & vietnamesische Küche, dine-in & Abholung (nếu xác nhận), Lützner Straße 133.
3. **Signature dishes:** 4 món sushi từ sushi PDF (ví dụ S13 Deluxe 3S, S8 Philadelphia Menü, Sp1 3S Rolls, U4 Ebi Tempura I-O) + có thể 1 món Việt; ảnh + tên + giá + link menu. Chỉ dùng món/giá có trong PDF.
4. **Story:** 2 đoạn ngắn về bếp Việt, rau thơm, nước dùng, gia đình; ảnh. Nội dung do chủ quán cung cấp, không tự bịa.
5. **Gallery:** 4–6 ảnh (placeholder giai đoạn 1; ảnh thật trước launch).
6. **Besuch:** địa chỉ, giờ mở cửa, bản đồ click-to-load, nút chỉ đường, số điện thoại.
7. **Reservation band:** “Tisch reservieren” + số điện thoại + link form.
8. **Footer.**

Không có section testimonial/review trong giai đoạn 1 vì chưa có Google Business Profile và không được tạo review giả. Giai đoạn 2 thêm khi có review thật.

### 6.3 Trang Speisekarte

- Tiêu đề + intro ngắn.
- **Hai tab menu:** “Sushi” (mặc định) và “Vietnamesische Küche”.
  - Sushi: Sushi Menüs, Maki (8 Stk.), Inside Out (8 Stk.), Crunchy Inside Out (8 Stk.), Sashimi (6 Stk.), Nigiri (2 Stk.), Panierte Big Rolls (8 Stk.), Panierte Mini Rolls (8 Stk.), Special Rolls (4/8 Stk.), Fire Special Nigiri (F1–F5), Temaki (Te1–Te6).
  - Vietnamesische Küche: Vorspeisen, Salate, Suppen, Teriyaki, Poke Bowl, Wok-Gerichte, Nudelsuppen, Nudelsalate, Gebratene Nudeln, Gebratener Reis.
- Sticky category nav theo tab đang chọn; tab Sushi mặc định.
- Ô tìm kiếm theo tên món (cả 2 tab).
- Filter “Vegetarisch”/“Vegan”: **để sau (phase 2+)**; phase 1 không hiển thị filter và không gắn tag chưa xác nhận. Giữ `DietTag` trong data model để dùng sau.
- Danh sách món dạng list (không phải card lớn) để menu lớn vẫn dễ quét:
  - Tên món, mô tả ngắn, mã allergen (khi có dữ liệu), tag chay/vegan/cay (chỉ khi xác nhận; phase 1 có thể không có).
  - Món có biến thể: selector (protein hoặc 4/8 pcs) và giá cập nhật theo biến thể.
  - Ảnh món: không bắt buộc cho mọi món. Dùng ảnh thật cho 4–8 signature; có thể thumbnail cho món có ảnh thật; còn lại list text. Không dùng ảnh stock gán cho món cụ thể. Data model có `image?` để bổ sung sau.
  - Giá format `de-DE` EUR; lưu dạng cent.
- Link “Allergene & Zusatzstoffe” tới `/allergene`.
- CTA cuối trang: “Tisch reservieren”, “Telefonisch bestellen” (nếu takeaway xác nhận).
- Không nhúng PDF làm menu chính; PDF chỉ có thể tải ở giai đoạn sau nếu cần bản in.

**Chuyển đổi dữ liệu từ PDF:**

- Nguồn chính:
  - `docs/source/menu-source.pdf` — 10 nhóm Việt/Á, ~49 món gốc/146 biến thể.
  - `docs/source/sushi-menu-source.pdf` — 11 nhóm sushi, 115 món; Sushi Menüs, Maki, Inside Out, Crunchy, Sashimi, Nigiri, Big/Mini Rolls, Special Rolls, Fire Nigiri F1–F5, Temaki Te1–Te6.
- Sushi PDF: giá/tên nhóm đã chốt (Pa5/Pa7 = 6,50 €; P = Panierte Big Rolls; Pa = Panierte Mini Rolls; Special Rolls 4 pcs = 6,50 €, 8 pcs = 7,50 €). Còn lỗi chính tả (“Piltze”, “Titanic”, “Gürke”, “Flugfisch-Kaviar”…). Chuẩn hóa trước khi nhập.
- Giữ nguyên tên món tiếng Đức; thêm bản dịch tiếng Anh và tiếng Việt; chủ quán review bản Việt.
- Đổi tên:
  - “Leo Salat” → “3S Salat”.
  - “3S Spezial-Soße” giữ nguyên.
- Chuẩn hóa lỗi chính tả/đánh số (“Tufu”, “9.Japan Gyoza”, số thứ tự trùng).
- Tách món gốc và biến thể đạm/giá.
- Giữ mã allergen gốc; legend đã có (`docs/source/allergen-legend.pdf` / `.md`). Hiển thị item-level codes; nếu item rỗng, hiển thị mã của variant đang chọn; chỉ ghi “Allergene auf Anfrage” khi cả hai rỗng (ví dụ item 3/9 dùng variant codes; item 6/47/86 dùng fallback). Không mặc định là không allergen. Cần xác nhận H/I (trùng “Schalenfrüchte”) và sulfite (12) trước launch.

### 6.4 Trang Besuch

- Địa chỉ lớn, hai số điện thoại click-to-call.
- Bản đồ: mặc định **static map/OSM click-to-load** + nút “Route planen” mở Google Maps. Nếu muốn nhúng Google Maps: dùng click-to-load + consent (không tải trước khi khách đồng ý), thêm Google vào Datenschutz; dùng Google Maps Embed API chính thức có thể cần API key/billing. Google Maps phổ biến với khách Đức hơn OSM, nhưng link chỉ đường vẫn mở Google Maps nên trải nghiệm không bị mất.
- Bảng giờ mở cửa theo ngày; badge “Jetzt geöffnet/geschlossen”; ghi chú giờ lễ nếu có.
- Thông tin dine-in; takeaway/delivery nếu xác nhận.
- Form đặt bàn:
  - Felder: Name, Telefon, E-Mail, Datum, Uhrzeit, Personen (1–12), Anmerkung, Datenschutz-Checkbox.
  - Không kiểm tra chỗ trống thời gian thực; ghi rõ “Anfrage – wir bestätigen telefonisch oder per E-Mail”.
  - Giới hạn: trong vòng 30 ngày, giờ mở cửa, đặt trước tối thiểu 2 giờ; nhóm >12 gọi điện.
  - Validate client + server bằng Zod; honeypot + kiểm tra thời gian submit; rate limit best-effort in-memory (không thêm shared store giai đoạn 1).
  - Gửi email đến quán qua Resend; env `RESEND_API_KEY`, `RESERVATION_TO_EMAIL`, `RESERVATION_FROM_EMAIL`. Đây là Route Handler chạy server-side trên Node standalone/droplet; key chỉ nằm ở server/env, không bao giờ gửi xuống browser.
  - Success/error state rõ ràng; fallback hiển thị số điện thoại nếu gửi lỗi.
- Không có form liên hệ chung ở giai đoạn 1; trang Kontakt dùng điện thoại/email.

### 6.5 Trang Über uns

- Câu chuyện quán, triết lý nguyên liệu, rau thơm, nước dùng, đồ chay.
- Ảnh không gian/bếp/đội ngũ (placeholder giai đoạn 1).
- Không bịa lịch sử gia đình, giải thưởng, số năm kinh nghiệm; chờ nội dung thật.

### 6.6 Trang Kontakt

- Địa chỉ, điện thoại, email (khi có), giờ mở cửa.
- Link chỉ đường, link đặt bàn.
- Giai đoạn 1 **không có form liên hệ chung**. Form hiện tại là form đặt bàn (ngày/giờ/số khách). Khách hỏi chung dùng điện thoại/email. Nếu muốn, giai đoạn 2 thêm form liên hệ đơn giản (tên/email/nội dung) dùng cùng backend.

### 6.7 Trang pháp lý

**Impressum:** tên pháp lý, địa chỉ, điện thoại, email, người đại diện, mã số thuế/USt-IdNr nếu có. Cần chủ quán cung cấp; không launch nếu thiếu. Chỉ dùng địa chỉ/điện thoại/email doanh nghiệp; **không đăng** số CMND/CCCD/hộ chiếu, ngày sinh, số tài khoản ngân hàng, Steuernummer, chữ ký. USt-IdNr và số đăng ký kinh doanh (nếu có) là thông tin công khai theo luật. Nếu là hộ kinh doanh cá nhân, tên pháp lý có thể là tên chủ; không thể ẩn hoàn toàn sau brand — nên để luật sư/Steuerberater kiểm tra.

**Datenschutz:** DigitalOcean hosting/log, form đặt bàn (dữ liệu nào, mục đích, thời gian lưu), Resend là processor, Cloudflare Web Analytics không cookie, OpenStreetMap click-to-load, quyền của khách, liên hệ. Nếu nhúng Google Maps, phải có consent trước khi tải và khai báo Google trong Datenschutz. Không dùng Google Fonts/Google Maps mặc định.

**Allergene:** trang này cần vì LMIV (EU) 1169/2011 yêu cầu 14 allergen phải có sẵn trước khi khách quyết định gọi món; khi bán online, phải hiển thị trước khi chốt đơn. “Zusatzstoffe” là phụ gia (chất màu, chất bảo quản, chất điều vị, sulfite, caffeine…), tách khỏi allergen. Trang giúp khách tự tra, giảm câu hỏi cho nhân viên và chuẩn bị cho ordering giai đoạn 3. Legend đã có (A–N, 1–13); hiển thị mã + legend cho món có mã, món thiếu mã ghi “Allergene auf Anfrage”. Cần xác nhận H/I (trùng “Schalenfrüchte”), sulfite (12), và cross-contamination trước launch.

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

- Ba ngôn ngữ: **Đức mặc định, Anh, Việt**. Bản tiếng Việt do chủ quán review kỹ (chủ quán là người Việt).
- Giọng điệu: ấm, trực tiếp, không sáo; tiếng Đức dùng “Sie” để phù hợp nhiều lứa tuổi, tránh câu quá dài; tiếng Việt tự nhiên, gần gũi; tiếng Anh trung tính.
- Ví dụ copy:
  - Hero DE: “Sushi & vietnamesische Küche, mitten in Leipzig.”
  - Hero VI: “Sushi & ẩm thực Việt, ngay giữa Leipzig.”
  - Sub: “Frisch gerollt: Maki, Nigiri, Special Rolls – und vietnamesische Klassiker.”
  - CTA: “Sushi-Karte ansehen”, “Tisch reservieren”, “Route planen”.
  - Form: “Reservierungsanfrage – wir bestätigen telefonisch oder per E-Mail.”
- Menu mô tả ngắn 1–2 câu, giữ nguyên thành phần chính; không thêm claim “gesund”/“bio” nếu chưa xác nhận.
- Không dùng review/testimonial giả; không claim “beste”/“Nr. 1”.
- Bản dịch EN/VI do Claude soạn, chủ quán duyệt trước launch. Bản Đức của trang pháp lý là bản chính; EN/VI là bản dịch tham khảo.

## 10. Kỹ thuật

**Stack:**

- Next.js (App Router) + TypeScript strict + Tailwind CSS.
- `next-intl` cho DE/EN/VI; `localePrefix: "as-needed"`; DE tại `/`, EN tại `/en`, VI tại `/vi`; dùng localized pathnames như bảng mục 5.
- `next/font` cho Bricolage Grotesque + Be Vietnam Pro; subset latin/latin-ext/vietnamese. Kiểm tra Bricolage có subset Vietnamese không; nếu không, dùng Be Vietnam Pro cho heading tiếng Việt hoặc chọn display font khác có Vietnamese.
- `zod` cho validate dữ liệu và form.
- Không database giai đoạn 1; content ở `src/content/`. Form đặt bàn dùng Route Handler server-side trên Node standalone/droplet — đây là “backend tối thiểu”, không phải database.
- Deploy DigitalOcean Droplet (standalone, CI build); repo GitHub; Node 22 LTS + pnpm (cần cài trên máy dev).
- Analytics: Cloudflare Web Analytics (không cookie) hoặc Plausible; không Google Analytics giai đoạn 1.
- Map: mặc định static map/OSM click-to-load + link Google Maps. Nếu dùng Google Maps embed: click-to-load + consent, API key/billing theo Google Maps Platform, cập nhật Datenschutz.
- Email form: Resend qua Route Handler `POST /api/reservation`; `RESEND_API_KEY` và các env khác nằm trong environment variables trên droplet/CI (encrypted), không commit, không gửi xuống client. Local dev dùng `.env.local` (gitignored). Xác thực domain gửi với Resend (SPF/DKIM), dùng API key quyền tối thiểu, tách key dev/prod, rotate khi cần. Honeypot + kiểm tra thời gian submit + rate limit best-effort in-memory; nếu bị spam thì thêm Upstash/Cloudflare/Firewall và cập nhật Datenschutz.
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
    vi.json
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
  - Home: “3S Sushi Leipzig – Sushi & vietnamesische Küche in Neulindenau”
  - Menu: “Sushi-Karte & Speisekarte – 3S Sushi Leipzig”
  - Visit: “Besuch & Reservierung – 3S Sushi Leipzig”
- Meta description riêng từng trang, có địa chỉ/khu/cuisine.
- Schema `Restaurant`/`LocalBusiness`: name, address, telephone, openingHoursSpecification, servesCuisine (Sushi, Japanese, Vietnamese, Asian), priceRange (€€), menu URL, acceptsReservations true, geo (cần tọa độ), image, url.
- `hreflang` de/en/vi; canonical; sitemap.xml; robots.txt; OG image; schema có `inLanguage` tương ứng.
- Google Business Profile: **tạm hoãn** đến khi có website + email doanh nghiệp; làm trước launch vì verify mất vài ngày. Primary category dự kiến `Sushi-Restaurant`, secondary `Vietnamesisches Restaurant`/`Asiatisches Restaurant` khi menu sushi đã live. NAP nhất quán; ảnh; giờ; menu link; review link khi có. Quy trình chi tiết: `docs/google-business-profile-setup.md`.
- Từ khóa tự nhiên: “Sushi Leipzig”, “Maki Leipzig”, “Sushi Neulindenau”, “Sushi Lützner Straße”, “vietnamesisches Restaurant Leipzig”, “asiatisch essen Leipzig”. Không nhồi nhét.
- Địa chỉ nằm trong khu có nhiều thương hiệu cùng địa chỉ; cần mô tả rõ lối vào/biển hiệu khi có thông tin, tránh khách nhầm.

## 12. Pháp lý và quyền riêng tư

- **Impressum** theo § 5 DDG: tên, địa chỉ, điện thoại, email, người đại diện, USt-IdNr nếu có. Cần dữ liệu thật trước launch.
- **Datenschutz** theo Art. 13 DSGVO: hosting DigitalOcean, server logs, form đặt bàn, Resend, analytics không cookie, map click-to-load, thời gian lưu, quyền truy cập/xóa, liên hệ.
- **Cookie consent** theo § 25 TDDDG: chỉ cần nếu dùng cookie/tracking không thiết yếu; thiết kế giai đoạn 1 tránh cookie để không cần banner. Nếu thêm analytics có cookie, phải có consent.
- **Allergene** theo LMIV/LMIDV: 14 allergen; thông tin phải có trước khi khách đặt món. Legend đã có; phase 1 hiển thị mã cho món có mã, món thiếu mã ghi “auf Anfrage”; mapping đầy đủ trước khi mở online ordering giai đoạn 3. Cần xác nhận H/I và sulfite (12).
- **Giá** theo Preisangabenverordnung: giá cuối cùng gồm VAT; phí giao hàng (giai đoạn sau) phải hiển thị rõ.
- **BFSG** (từ 28.06.2025) cho dịch vụ số/online ordering giai đoạn 3; kiểm tra nghĩa vụ và ngoại lệ doanh nghiệp nhỏ trước khi bán online.
- Không dùng Google Fonts runtime, Google Maps iframe mặc định, ảnh stock không license.
- Đây là hướng dẫn kỹ thuật, không thay thế tư vấn pháp lý; nên nhờ luật sư/Steuerberater kiểm tra Impressum/Datenschutz/AGB trước launch.

## 13. Lộ trình

| Giai đoạn | Thời gian dự kiến | Nội dung | Điều kiện hoàn thành |
|---|---|---|---|
| **0. Nền móng** | 3–5 ngày | Chốt domain/email/giờ/takeaway; legend allergen; logo/ảnh; cài Node; khởi tạo repo. GBP làm sau khi có website + email, trước launch | Có đủ dữ liệu launch-blocker; asset placeholder sẵn sàng |
| **1. Website giới thiệu** | 4–5 tuần | Toàn bộ trang trong mục 5; menu sushi-first + menu Việt/Á; form đặt bàn; 3 ngôn ngữ; dark/light; SEO; analytics; test; deploy preview | Acceptance criteria mục 14 đạt; chủ quán duyệt nội dung/VI |
| **2. Đặt bàn & đối tác** | 3–4 tuần | Công cụ đặt bàn (Resmio/OpenTable/Google Reserve); link Lieferando/Wolt; newsletter; review thật; QR menu; CMS nhẹ nếu cần | Đặt bàn/đơn tăng; có số liệu |
| **3. Nền tảng riêng** | 6–10 tuần | Giỏ hàng/checkout; Stripe/PayPal/tiền mặt; tài khoản; lịch sử đơn; vùng giao hàng; loyalty v1 | Có volume đủ lớn; pháp lý/allergen đầy đủ |
| **4. Mở rộng** | 4–8+ tuần | PWA/app; nhiều chi nhánh; CRM; loyalty nâng cao | Nhu cầu thực tế |

Thời gian là ước lượng khi nội dung/ảnh sẵn sàng. Giai đoạn 1 có thể launch trước khi có ordering; giai đoạn 3 chỉ nên làm khi lượng đơn qua đối tác đủ lớn.

## 14. Acceptance criteria giai đoạn 1

- Trang chủ, menu, visit, about, contact, legal load được ở **DE/EN/VI**, mobile/desktop; dark/light toggle hoạt động và lưu lựa chọn.
- Địa chỉ, hai số điện thoại, giờ mở cửa hiển thị đúng; trạng thái mở/đóng đúng Europe/Berlin; giờ placeholder phải được thay trước launch.
- Menu lấy đúng từ 2 PDF (sushi + Việt/Á): **49 món Việt/Á + 175 variant objects (146 selectable + 29 Standard)** và **115 món sushi / 11 nhóm / 131 variants**; tab Sushi mặc định; biến thể/giá đúng; không còn “Leo Salat”; menu dùng “3S Salat” và “3S Spezial-Soße”. Allergen: item-level → selected variant → “auf Anfrage”; items 3/9 variant-only; 6/47/86 fallback. Phase 1 **không hiển thị filter vegan/vegetarian**; giữ data model cho phase sau.
- P/Pa đúng tên: P = Panierte Big Rolls, Pa = Panierte Mini Rolls; Pa5/Pa7 = 6,50 €. Allergen: legend + mã cho món có mã; món thiếu mã “auf Anfrage”; xem `docs/content-todo.md`.
- Ảnh món: 4–8 signature có ảnh thật/được duyệt; không gán ảnh stock cho món cụ thể; món còn lại list text.
- Bản đồ static/OSM click-to-load hoạt động; “Route planen” mở đúng địa chỉ trên Google Maps; phase 1 không nhúng Google Maps.
- Form đặt bàn gửi email thành công trong test qua Resend Route Handler; API key chỉ ở env trên droplet, không có trong client/repo; có success/error state; privacy checkbox; không lưu database.
- Không có form liên hệ chung ở giai đoạn 1; trang Kontakt dùng điện thoại/email.
- Impressum, Datenschutz, Allergene có nội dung; không launch nếu thiếu dữ liệu pháp lý. Allergene: legend + mã cho món có mã; món thiếu mã ghi “auf Anfrage”; mapping đầy đủ trước online ordering. Checklist: `docs/allergen-launch-checklist.md`.
- Không có review/testimonial giả; không có link social giả.
- Lighthouse đạt mục tiêu; axe không có lỗi nghiêm trọng; keyboard dùng được.
- SEO metadata/schema/sitemap/hreflang có; Google index được.
- Ảnh stock có license và được ghi nguồn; ảnh món/không gian phải là ảnh thật hoặc được chủ quán duyệt trước public launch; không dùng ảnh món không có thật.

## 15. Rủi ro và câu hỏi mở

### Rủi ro

- **Brand/asset tạm:** logo wordmark và ảnh stock có thể không đại diện; phải thay trước launch.
- **Dữ liệu pháp lý thiếu:** không thể launch nếu thiếu Impressum/Datenschutz/allergen.
- **Menu PDF lỗi:** chính tả, đánh số, biến thể giá; cần QA thủ công.
- **Allergen chưa đủ:** không được bán online giai đoạn 3 khi chưa có mapping đầy đủ.
- **Địa chỉ nhiều thương hiệu:** khách có thể nhầm lối vào; cần mô tả biển hiệu/lối vào.
- **Chưa có Google Business Profile:** bất lợi local SEO; sẽ làm sau khi có website + email doanh nghiệp, trước launch (verify mất vài ngày).
- **Email form:** cần domain gửi đã xác thực SPF/DKIM với Resend; test kỹ.
- **Node chưa cài:** cần cài Node 22 LTS + pnpm trước khi code.
- **Scope creep:** giai đoạn 1 dễ bị kéo sang ordering/loyalty; giữ gate.

### Câu hỏi mở (chủ quán trả lời)

**Ưu tiên trước khi lập plan (từ builder check):**

1. **Quan hệ thương hiệu:** Quán là mới hoàn toàn hay tiếp quản/rebrand từ quán cũ? Có Google Business Profile, domain, Lieferando/Wolt listing cũ không? Menu text do quán tự soạn hay lấy từ Leo Sushi? — Nếu là rebrand, phải claim/rename profile và redirect NAP; nếu menu copy, phải viết lại mô tả để tránh rủi ro bản quyền.
2. **Phạm vi menu:** PDF có phải toàn bộ menu hiện tại? Ngoài PDF có đồ uống/tráng miệng/lunch không? Menu sushi sẽ bổ sung khi nào? Có biến thể size/portion/giá lunch không? — Ảnh hưởng IA, data model và khối lượng dịch.
3. **Launch gate:** Có thể public launch với ảnh stock có license + “Allergene auf Anfrage” không, hay phải có ảnh thật/legal review? Bộ lọc vegan có bắt buộc launch? — Quyết định critical path và acceptance.
4. **Tài khoản & ngày launch:** Có ngày khai trương cố định không? Ai đứng tên GitHub, DigitalOcean, domain, Resend, Google Business Profile/Search Console? — Quyết định lịch và bước access.

**Chi tiết phase 0:**

1. Domain mong muốn + email doanh nghiệp? (Tên quán đã chốt: 3S Sushi.)
2. Giờ mở cửa chính xác, ngày nghỉ, giờ lễ?
3. Có takeaway/delivery không? Nếu có: nhận đơn thế nào, phí/giao khu vực, link Lieferando/Wolt?
4. Bảng legend allergen (A/B/C… tương ứng allergen nào) và xác nhận món vegan/vegetarian?
5. Email liên hệ, tên pháp lý/người đại diện, USt-IdNr cho Impressum?
6. Logo/ảnh thật: khi nào có? Có thể chụp ảnh món/không gian không?
7. Ai nhận email đặt bàn, thời gian phản hồi, số khách tối đa, chính sách hủy?
8. Lối vào/biển hiệu tại Lützner Str. 133; khu dine-in có tách khỏi bếp chung không?
9. Google Business Profile: làm sau khi có website + email doanh nghiệp; ai sẽ quản lý?
10. Bản dịch tiếng Việt/Anh có cần duyệt riêng không? (Bản Việt do chủ quán review.)
11. Tên “3S Salat” và “3S Spezial-Soße” đã ổn chưa?
12. Có lunch menu/giá riêng không?

## 16. Quyết định đã chốt

- Khách hàng ở **Leipzig**, không phải Berlin.
- Quán có **dine-in**; tạm giả định takeaway/delivery.
- Menu hiện tại là **PDF**; ảnh menu giấy không phải nguồn chuẩn.
- Tên quán: **3S Sushi**. Đổi “Leo Salat” → “3S Salat”; giữ “3S Spezial-Soße”.
- Chọn hướng **A: custom Next.js + content nhẹ**.
- **Ưu tiên sushi-first:** sushi là trục chính của home/menu/SEO; món Việt/Á là bổ trợ.
- **Menu hiện tại 2 nguồn:** `sushi-menu-source.pdf` (115 món/11 nhóm) + `menu-source.pdf` (~49 món gốc/10 nhóm); sushi tab mặc định. Cần QA các giá thiếu/không rõ trong sushi PDF.
- **Filter vegan/vegetarian:** để sau (phase 2+); phase 1 không hiển thị filter/tag chưa xác nhận.
- **Dark mode + light toggle** nằm trong giai đoạn 1 (Night Market, dark mặc định); không còn ngoài phạm vi.
- **Ba ngôn ngữ Đức/Anh/Việt** trong giai đoạn 1; DE mặc định, bản Việt do chủ quán review.
- Ảnh món: ảnh thật cho 4–8 signature; không gán ảnh stock cho từng món cụ thể; data model có `image?`.
- Bản đồ: **static map/OSM click-to-load + link Google Maps** (đã chốt); phase 1 không nhúng Google Maps.
- Form đặt bàn dùng Route Handler server-side trên Node standalone/droplet + Resend; API key trong env trên droplet; không database; không có form liên hệ chung giai đoạn 1.
- Impressum chỉ dùng dữ liệu doanh nghiệp; không đăng giấy tờ cá nhân/số tài khoản/Steuernummer/chữ ký.
- **Ước lượng phase 1:** 4–5 tuần do 2 menu + 3 ngôn ngữ + dark mode QA.
- Giai đoạn 1 chưa có ordering/account/loyalty; ưu tiên giới thiệu, menu, đặt bàn, chỉ đường.
- Không dùng review/testimonial giả; không dùng Google Fonts/Google Maps mặc định.
- Dùng placeholder wordmark/ảnh stock có license cho bản dựng; public launch cần ảnh thật hoặc ảnh stock được chủ quán duyệt, không dùng ảnh món không có thật.
- Menu hiện tại: 10 nhóm Việt/Á + 11 nhóm sushi (gồm Temaki Te1–Te6, Fire Nigiri F1–F5); chưa có đồ uống/tráng miệng/lunch. Phase 1 sushi-first, bám đúng 2 PDF.
- Rate limit form đặt bàn: best-effort in-memory + honeypot; chưa thêm shared store/vendor giai đoạn 1.
- Public launch phải có đủ dữ liệu Impressum/Datenschutz và giờ mở cửa chính xác; có thể build/preview với placeholder.
- Quan hệ thương hiệu (mới/rebrand), quyền dùng menu text, ngày launch và account ownership: chờ chủ quán xác nhận ở phase 0.

## 17. Việc còn lại cho builder

- Chọn cấu trúc component cụ thể, đặt tên file, chia section.
- Quyết định chi tiết CSS (spacing scale, shadow, hover/focus state) trong token đã chốt.
- Viết copy nháp tiếng Đức/Anh/Việt từ dàn ý; chủ quán duyệt bản Việt.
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
  menu/search/variant/booking/map; thêm EN + VI.

---

## 19. Cập nhật 2026-11-29 – Phase 1 scope

- **Dark mode + light toggle** nằm trong phase 1; dark mặc định, lưu lựa chọn.
- **Ngôn ngữ:** DE mặc định + EN + VI; bản Việt do chủ quán review kỹ.
- **Filter vegan/vegetarian:** để sau (phase 2+); phase 1 không hiển thị filter/tag chưa xác nhận.
- **Ảnh món:** không bắt buộc cho mọi món; ảnh thật cho 4–8 signature; không gán ảnh stock cho món cụ thể.
- **Bản đồ:** static/OSM click-to-load + link Google Maps (đã chốt); phase 1 không nhúng Google Maps.
- **Form đặt bàn:** Route Handler server-side trên Node standalone/droplet + Resend; key ở env trên droplet; không database; không có form liên hệ chung.
- **Allergene:** legend đã có; phase 1 hiển thị mã + legend cho món có mã, món thiếu mã “auf Anfrage”; xác nhận H/I + sulfite (12) + legal review trước launch; mapping đầy đủ trước online ordering. Checklist: `docs/allergen-launch-checklist.md`.
- **Content TODO:** P1–P7 = Panierte Big Rolls; Pa1–Pa7 = Panierte Mini Rolls; Pa5/Pa7 = 6,50 €; Special Rolls 4 pcs = 6,50 €, 8 pcs = 7,50 €. Các mục còn lại xem `docs/content-todo.md`.
- **Impressum:** chỉ dữ liệu doanh nghiệp; không đăng giấy tờ cá nhân/số tài khoản/Steuernummer/chữ ký.
- **Sushi:** menu sushi đã có (`docs/source/sushi-menu-source.pdf`); phase 1 **sushi-first**, tab Sushi mặc định, home/SEO dẫn bằng sushi.
- **Google Business Profile:** tạm hoãn đến khi có website + email doanh nghiệp; làm trước launch.
- **Ước lượng phase 1:** 4–5 tuần do 2 menu + 3 ngôn ngữ + dark mode QA.
