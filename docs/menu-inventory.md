# Menu inventory – 3S Sushi

Cập nhật 2026-12-05. Nguồn: `docs/source/menu-source.pdf` (menu Việt/Á) và `docs/source/sushi-menu-source.pdf` (sushi). Giá menu chính cập nhật theo menu chủ quán gửi 2026-12-05.

## 1. Tổng quan

| | Menu chính (Việt/Á) | Menu sushi | Tổng |
|---|---:|---:|---:|
| Số nhóm | 10 | 11 | 21 |
| Món gốc | 49 | 115 | 164 |
| Biến thể | 175 variant objects = 146 selectable + 29 Standard | 131 (16 Special Rolls × 2 cỡ) | ~306 variant objects |
| Khoảng giá | €3,50–15,90 | €3,20–45,00 | €3,20–45,00 |
| Ngôn ngữ | Đức | Đức | Cần EN/VI |
| Allergen | Có mã A/B/C… | Có mã A/B/C… + số | **Legend đã có** (`docs/source/allergen-legend.pdf`); cần rà H/I, sulfite, món thiếu mã |

## 2. Menu chính (Việt/Á)

| Nhóm | Món | Ghi chú |
|---|---|---|
| Vorspeisen | 9 | 1–9; nhiều món có biến thể chay/gà/tôm |
| Salate | 4 | 30–33; biến thể đạm A–D |
| Suppen | 8 | 40–47 |
| Teriyaki Soße | 6 | 50–55; cá hồi/cá ngừ/gà/tôm/mực/vịt |
| Poke Bowl | 6 | 60–65; tofu/seitan/cá hồi/gà/grill/tôm |
| Wok-Gerichte | 7 | 70–76; nhiều biến thể đạm A–I |
| Nudelsuppen | 2 | 77–78; pho và mì Nhật |
| Nudelsalate | 3 | 79–81; pho trộn, udon coco, bún bò Nam Bộ |
| Gebratene Nudeln | 3 | 82–84 |
| Gebratener Reis | 1 | 86 Com Rang |
| **Tổng** | **49 món gốc** | **175 variant objects** = 146 selectable + 29 synthetic Standard |

Điểm mạnh: phủ đủ nhóm món Việt/Á, có nhiều biến thể chay (tofu/seitan), mô tả thành phần, giá rõ. Điểm cần xử lý: chính tả/đánh số, legend allergen (đã có, cần rà), một số mô tả ngắn/thiếu.

## 3. Menu sushi

| Nhóm | Món | Ghi chú |
|---|---|---|
| Sushi Menüs | 13 | S1–S13; set 1–2 người, Deluxe 3S €45 |
| Maki (8 Stk.) | 21 | M1–M21; cá hồi, cá ngừ, tôm, bơ, dưa chuột… |
| Inside Out Sushi (8 Stk.) | 16 | U1–U16; có fish roe/sesame |
| Crunchy Inside Out (8 Stk.) | 7 | C1–C7; tempura flakes, special sauce |
| Sashimi (6 Stk.) | 5 | Sa1–Sa5 |
| Nigiri (2 Stk.) | 12 | N1–N12 |
| Panierte Big Rolls (8 Stk.) — P | 7 | P1–P7 |
| Panierte Mini Rolls (8 Stk.) — Pa | 7 | Pa1–Pa7; Pa5/Pa7 = 6,50 € |
| Special Rolls (4/8 Stk.) | 16 | Sp1–Sp16; mỗi món 2 cỡ, giá 2 cột |
| Fire Special Nigiri | 5 | F1–F5 |
| Temaki | 6 | Te1–Te6 |
| **Tổng** | **115 món** | Nhiều mã allergen; legend đã có, cần rà món thiếu mã |

Điểm mạnh: menu sushi rất đầy đủ, nhiều set và roll đặc trưng; đủ để định vị sushi-first. Điểm cần xử lý: chính tả, legend allergen (đã có, cần rà).

## 4. Đã có

- 2 menu PDF có text layer, trích xuất được.
- Tên món, mô tả/ingredients, giá, biến thể đạm/cỡ.
- Mã allergen trên nhiều món (chưa giải nghĩa).
- Món chay rải rác (tofu, seitan, veggie rolls) nhưng chưa gắn tag hệ thống.
- Set sushi cho 1–2 người, món signature (3S Rolls, Deluxe 3S…).

## 5. Còn thiếu / cần xác nhận

### 5.1 Dữ liệu bắt buộc để hiển thị đúng
- **Legend allergen**: đã có tại `docs/source/allergen-legend.pdf` / `.md`. Cần xác nhận H/I (trùng “Schalenfrüchte”), cách hiển thị sulfite (12), và rà món không có mã.
- **Allergen từng món**: mã trên 2 menu + legend; món thiếu mã ghi “auf Anfrage”; cần bếp/chủ quán xác nhận.
- **Giá đã chốt**:
  - Pa5 Veggie Rolls = **6,50 €**; Pa7 Tori Rolls = **6,50 €**.
  - Special Rolls: **4 pcs = 6,50 €; 8 pcs = 7,50 €** (PDF in ngược cột; đã chuẩn hóa).
- **Tên nhóm đã chốt**: P1–P7 = **Panierte Big Rolls**; Pa1–Pa7 = **Panierte Mini Rolls**.
- **Lỗi chính tả/format**: “Piltze”, “Titanic”, “Gürke”, “Flugfisch-Kaviar”, “Spizilsoßen”, “Tufu”, “9.Japan Gyoza”, “A . Fleich”, S9 “18.90”, Sa2 “14,9”.
- **Số thứ tự menu chính có khoảng trống** (10–29, 34–39, 48–49, 56–59, 66–69, 85): có thể thiếu nhóm/món từ menu gốc; cần xác nhận.
- **Mô tả**: một số món chỉ có tên/nguyên liệu, chưa có mô tả hoàn chỉnh; cần thống nhất độ dài.
- **Cross-contamination**: dùng chung chảo/dầu/dao thớt với hải sản/đậu phộng/gluten không.

### 5.2 Nội dung chưa có
- **Đồ uống, tráng miệng, lunch menu, kids menu**: không có trong 2 PDF; nếu quán có, cần bổ sung.
- **Bản dịch EN/VI**: nguồn chỉ tiếng Đức; phase 1 cần EN + VI.
- **Ảnh món**: 2 PDF không có ảnh; cần ảnh thật cho 4–8 signature.
- **Tag vegan/vegetarian**: filter để sau; nếu muốn hiển thị tag phase 1 cần dữ liệu xác nhận.
- **Thông tin vận hành**: giờ chính xác, takeaway/delivery, phí giao, ngày nghỉ/lễ.
- **Impressum/Datenschutz**: dữ liệu pháp lý, email doanh nghiệp.

### 5.3 Vận hành/pháp lý
- Allergen folder trong quán + người chịu trách nhiệm.
- Giá đã gồm VAT chưa; phí giao hàng (nếu có).
- Điều kiện bảo quản/nguồn nguyên liệu nếu muốn claim “tươi/fresh” (không bắt buộc).
- Menu version/date để tránh giá cũ.

## 6. Cách xử lý đề xuất

1. Dữ liệu giá/tên nhóm đã chốt: Pa5/Pa7 6,50 €; P = Panierte Big Rolls; Pa = Panierte Mini Rolls.
2. Dùng legend đã có để giải mã mã; xác nhận H/I, sulfite, món thiếu mã.
3. Mình chuẩn hóa dữ liệu thành JSON/TS có type + QA.
4. Dịch EN/VI; chủ quán review VI.
5. Chọn 4–8 signature sushi + 1–2 món Việt để chụp ảnh/placeholder.
6. Build menu 2 tab, sushi-first; filter vegan/vegetarian để phase sau.

> Không tự bịa allergen, giá, hoặc món không có trong PDF. Các mục thiếu sẽ được đánh dấu “cần xác nhận” trong content, không publish.
