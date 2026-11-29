# Allergen & Zusatzstoffe – giải thích và mức tối thiểu để launch

Tài liệu cho 3S Sushi, Lützner Str. 133, 04179 Leipzig. Cập nhật 2026-11-29.

> Đây là giải thích thực hành, không phải tư vấn pháp lý. Nên để luật sư/Steuerberater kiểm tra trước launch.

## 1. Allergen là gì?

Allergen là thành phần trong món ăn có thể gây **phản ứng dị ứng** cho một số người, đôi khi nặng (sốc phản vệ). Ở EU/Đức, có **14 allergen chính** phải công bố:

1. **Gluten** – lúa mì, lúa mạch, yến mạch, lúa mạch đen, spelt…
2. **Krebstiere** – tôm, cua, tôm hùm…
3. **Eier** – trứng.
4. **Fisch** – cá.
5. **Erdnüsse** – đậu phộng.
6. **Soja** – đậu nành.
7. **Milch/Laktose** – sữa, phô mai, bơ, kem.
8. **Schalenfrüchte/Nüsse** – hạnh nhân, óc chó, hạt điều, hạt dẻ…
9. **Sellerie** – cần tây.
10. **Senf** – mù tạt.
11. **Sesam** – vừng.
12. **Schwefeldioxid/Sulfite** – sulfite (thường trong rượu, đồ khô; ngưỡng >10 mg/kg).
13. **Lupinen** – hạt lupin.
14. **Weichtiere** – mực, bạch tuộc, ốc, sò…

Ví dụ trong menu 3S:
- Sushi: cá hồi/cá ngừ (Fisch), tôm (Krebstiere), trứng (Eier), sốt soy (Soja + Gluten), tempura (Gluten + Eier), phô mai kem (Milch), vừng (Sesam), surimi (Fisch/Eier/Gluten).
- Món Việt: nước mắm (Fisch), dầu hàu (Weichtiere/Gluten/Soja), đậu phộng (Erdnüsse), bánh phở/mì (Gluten), trứng (Eier), đậu hũ (Soja).

## 2. Zusatzstoffe là gì?

**Zusatzstoffe = phụ gia**, khác allergen. Ví dụ: chất màu, chất bảo quản, chất điều vị (MSG), chất làm ngọt, chất ổn định, sulfit, caffeine. Trong menu có thể phải ghi “mit Farbstoff”, “mit Konservierungsstoff”, “mit Geschmacksverstärker”, “koffeinhaltig”… theo quy định riêng (LMZDV), không trộn với 14 allergen.

## 3. Vì sao cần trang Allergene & Zusatzstoffe?

- Theo LMIV (EU) 1169/2011 và LMIDV, khách phải được biết 14 allergen **trước khi gọi món**.
- Với món không đóng gói (nhà hàng), thông tin có thể bằng văn bản/điện tử hoặc nói miệng kèm bản ghi văn bản + thông báo rõ trong quán.
- Khi **bán online/đặt món**, allergen phải hiển thị **trước khi chốt đơn** — không được giấu trong PDF.
- Trang này giúp khách tự tra, giảm câu hỏi cho nhân viên, giảm rủi ro, tăng trust; là điều kiện bắt buộc cho ordering giai đoạn 3.

## 4. Mức tối thiểu để launch website giai đoạn 1 (chưa bán online)

**Đã có legend** tại `docs/source/allergen-legend.pdf` + `docs/source/allergen-legend.md`, nên phase 1 có thể dùng **Mức B** cho các món có mã. Mức A vẫn là fallback cho món thiếu mã.

### Mức A – Tối thiểu (fallback)
- Trang `/allergene` liệt kê **14 allergen** bằng tiếng Đức (và EN/VI nếu có).
- Ghi rõ: “Allergeninformationen erhalten Sie bei unserem Personal” / “Auf Anfrage”.
- Trong quán có **bản ghi allergen bằng văn bản** (folder/ring binder), nhân viên biết trả lời; có người chịu trách nhiệm cập nhật.
- Trên menu website **không hiển thị mã allergen A/B/C…** nếu chưa có legend; không đoán.
- Đủ cho website giới thiệu, chưa bán online — nhưng nên để luật sư xác nhận.

### Mức B – Hiển thị allergen trên menu (dùng cho món có mã)
- **Legend đã có**: `docs/source/allergen-legend.pdf` / `.md`.
- Với món có mã trong PDF: hiển thị mã + link legend; mã được giải nghĩa đúng.
- Với món **không có mã**: không mặc định là “không allergen”; hiển thị “Allergene auf Anfrage”.
- Ghi chú H/I trùng “Schalenfrüchte” và sulfite (12) cần xác nhận cách hiển thị.
- Ghi chú cross-contamination nếu cần; cập nhật khi công thức/menu thay đổi.

## 5. Mức bắt buộc khi bán online (giai đoạn 3)

- Allergen của từng món phải hiển thị **trước khi khách chốt đơn**.
- Không chấp nhận chỉ ghi “auf Anfrage” trong flow đặt món.
- Cần mapping đầy đủ + quy trình cập nhật khi menu đổi.

## 6. Legend là gì?

**Legend** (tiếng Đức: *Legende*, bảng chú thích) là bảng nhỏ ở cuối/trang sau menu, giải thích các mã hoặc biểu tượng cạnh món ăn. Ví dụ menu ghi:

> S1. Menü 1 (A, D, F) — 9,90 €

**Legend thật của 3S đã có** tại `docs/source/allergen-legend.pdf` / `.md`. Bảng đầy đủ:

| Mã | Ý nghĩa |
|---|---|
| A | Eier |
| B | Erdnüsse |
| C | Fisch |
| D | Glutenhaltiges Getreide |
| E | Krebstiere |
| F | Lupinen |
| G | Milch/Lactose |
| H | Schalenfrüchte |
| I | Schalenfrüchte |
| J | Sellerie |
| K | Senf |
| L | Sesamsamen |
| M | Soja |
| N | Weichtiere |
| 1–13 | Zusatzstoffe (Farbstoff, coffeinhaltig, Antioxidationsmittel, Säuerungsmittel, Konservierungsmittel, Süßstoff, Phenylalaninquelle, chininhaltig, Stabilisatoren, Stickoxydul, Taurin, Sulfite, Azorubin) |

**Lưu ý:** H và I đều ghi “Schalenfrüchte” — cần xác nhận; sulfite nằm ở Zusatzstoffe 12 nhưng theo LMIV cũng là allergen, cần hiển thị phù hợp.

Thông thường trong menu Đức:
- **Chữ cái** (A, B, C, D, F, G, K…) thường là allergen.
- **Số** (1, 2, 4, 11…) thường là phụ gia/Zusatzstoffe.
Nhưng phải xem legend thật để chắc chắn.

### Tìm legend ở đâu?
- Mặt sau hoặc cuối menu giấy.
- File gốc từ nhà in/designer.
- Hỏi người làm menu/nhà cung cấp template.
- Nếu không có: chụp ảnh mặt sau menu gửi mình, hoặc mình tạo bảng 14 allergen mới để bếp xác nhận từng món.

## 7. Những gì mình cần từ chủ quán

Tối thiểu:
1. **Legend:** đã có. Cần xác nhận H/I trùng “Schalenfrüchte” và cách hiển thị sulfite (12).
2. **Xác nhận mã trên menu hiện tại khớp legend** (hỏi nhà in/bếp).
3. **Rà món không có mã**: bổ sung mã hoặc ghi “auf Anfrage”.
4. **Cross-contamination**: dùng chung chảo/dầu/dao thớt với đồ mặn, đậu phộng, hải sản… không.
5. Người chịu trách nhiệm allergen trong quán + quy trình cập nhật.

Template đề xuất (CSV/Excel):

| item_id | name | category | gluten | crustaceans | eggs | fish | peanuts | soy | milk | nuts | celery | mustard | sesame | sulphites | lupin | molluscs | additives | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| S1 | Menü 1 | Sushi Menüs |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |

## 8. Cách làm đề xuất

1. Dùng legend đã có để giải mã mã trên 2 menu.
2. Rà các món không có mã; hiển thị “auf Anfrage” cho đến khi có dữ liệu.
3. Build trang Allergene + hiển thị mã/legend cho món có mã.
4. Xác nhận H/I, sulfite, cross-contamination; legal review trước launch.
5. Trước khi bán online (phase 3), kiểm tra lại toàn bộ mapping + quy trình.

## 9. Nguồn tham khảo

- EU LMIV 1169/2011: https://eur-lex.europa.eu/eli/reg/2011/1169/oj
- DIHK – Merkblatt Allergenkennzeichnung (PDF): https://www.dihk.de/resource/blob/3808/b015c6c542c42e168f95b24eb30c6df7/infoblatt-allergenkennzeichnung-data.pdf
- TrustYourWebsite – Allergene auf der Restaurant-Website: https://trustyourwebsite.com/de/de/guides/allergene-restaurant-website
