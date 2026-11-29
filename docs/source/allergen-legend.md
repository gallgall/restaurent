# Allergen- und Zusatzstoff-Legende – 3S Sushi

Nguồn: `docs/source/allergen-legend.pdf` (2 trang, tiêu đề “Allergene – Zusatzstoffe”). Cập nhật 2026-11-29.

## Allergene

| Mã | Ý nghĩa |
|---|---|
| A | Eier |
| B | Erdnüsse |
| C | Fisch |
| D | Glutenhaltiges Getreide (Weizen, Roggen, Hafer, Dinkel) |
| E | Krebstiere |
| F | Lupinen |
| G | Milch einschließlich Lactose |
| H | Schalenfrüchte |
| I | Schalenfrüchte |
| J | Sellerie |
| K | Senf |
| L | Sesamsamen |
| M | Soja |
| N | Weichtiere (Mollusken) |

**Lưu ý:** H và I đều ghi “Schalenfrüchte” — có thể là lỗi template; cần chủ quán/nhà in xác nhận. Trong menu hiện tại, cả H và I đều nên được hiểu là nhóm hạt; không tự đổi một mã thành allergen khác.

**Sulfite:** không nằm trong danh sách allergen ở trên mà nằm ở Zusatzstoffe số **12 “enthält Sulfite”**. Theo LMIV, sulfite là một trong 14 allergen; khi hiển thị cho khách, cần xử lý như allergen (không chỉ như phụ gia). Ghi chú này cần luật sư/khách hàng xác nhận cách trình bày.

## Zusatzstoffe

| Mã | Ý nghĩa |
|---|---|
| 1 | mit Farbstoff |
| 2 | coffeinhaltig |
| 3 | mit Antioxidationsmittel |
| 4 | Säuerungsmittel |
| 5 | mit Konservierungsmittel |
| 6 | mit Süßstoff |
| 7 | enthält eine Phenylalaninquelle |
| 8 | chininhaltig |
| 9 | Stabilisatoren |
| 10 | aufgeschäumt mit Stickoxydul |
| 11 | Taurin |
| 12 | enthält Sulfite |
| 13 | Azorubin: Kann Aktivität und Aufmerksamkeit bei Kindern beeinträchtigen |

## Cách dùng

- Mã trên menu (ví dụ `S1 (A,D,F)`) được giải nghĩa theo bảng trên: A = Eier, D = Gluten, F = Lupinen.
- Không tự suy đoán mã chưa có trong legend.
- Món không ghi mã không đồng nghĩa “không có allergen”; có thể thiếu dữ liệu. Với các món đó, hiển thị “Allergene auf Anfrage” thay vì mặc định an toàn.
- Cần xác nhận lại với bếp/nhà in rằng menu hiện tại dùng đúng legend này (đặc biệt H/I và sulfite).
- Khi bán online, phải hiển thị allergen trước khi chốt đơn; mapping đầy đủ là bắt buộc.

## Việc còn thiếu sau khi có legend

- [ ] Xác nhận H/I (trùng “Schalenfrüchte”) — mã nào là gì.
- [ ] Xác nhận sulfite (12) hiển thị như allergen hay phụ gia.
- [ ] Rà các món **không có mã** trong 2 menu: bổ sung mã hoặc ghi “auf Anfrage”.
- [ ] Xác nhận mã trên menu hiện tại khớp legend này (hỏi nhà in/bếp).
- [ ] Cross-contamination (dùng chung chảo/dầu/dao thớt).
- [ ] Legal review trước launch/online ordering.
