# Wave 1 critique resolution

Nguồn: `docs/drafts/wave-1-critique.md` (2026-11-29). Trạng thái xử lý:

| ID | Mức | Nội dung | Trạng thái |
|---|---|---|---|
| C-01 | High | Thiếu Temaki Te1–Te6; F5 | **Resolved** — đã thêm `temaki` category + 6 items vào `docs/drafts/sushi-menu.json`; F5 đã có. Counts mới: **11 categories / 115 items / 131 variants** (D-029). |
| C-02 | High | Item 3/9 có allergen ở variant, item-level rỗng | **Resolved in contract** — UI rule: item codes → selected variant codes → “auf Anfrage” chỉ khi cả hai rỗng; tests bổ sung vào Task 9 (D-030). Sommerrollen codes E vẫn cần chủ quán xác nhận. |
| C-03 | Medium | 175 variant objects vs 146 | **Resolved in docs** — 175 = 146 selectable (20 multi-option items) + 29 synthetic Standard; UI không render selector một lựa chọn; plan/inventory cập nhật (D-030). |
| C-04 | Medium | Datenschutz D-028 thiếu Cloudflare CDN/DNS, Sentry/UptimeRobot/R2/GitHub Actions | **Resolved in draft** — legal-outline thêm mục Cloudflare CDN/DNS + đánh giá từng dịch vụ; vẫn là launch/legal review item. |
| C-05 | Medium | Allergen gaps chưa itemize | **Resolved in content-todo** — thêm danh sách main 6/47/86, variant-only 3/9, sushi 60/115 món; owner xác nhận hoặc chấp nhận “auf Anfrage”. |
| C-06 | Low | S11 descriptionVi = EN | **Resolved** — đã dịch VI trong draft. |
| C-07 | Low | Prototype audit khuyên next/font/local, trái D-025 | **Resolved** — audit cập nhật sang next/font/google; plan Task 2 cập nhật. |
| C-08 | Low | Source anomalies chưa track | **Resolved in content-todo** — S12 duplicate Nigiri Sake; S4 Kali/Kamayo; M19 Kürbis; S11 Yakitori Big Rolls; Sommerrollen codes. |
| C-09 | Low | Plan còn `middleware.ts` | **Resolved** — plan dùng `src/proxy.ts` (D-026). |

## Ghi chú
- Không sửa giá/allergen/món ngoài source; Temaki/F5 lấy từ `docs/source/sushi-menu-source.txt`.
- Các mục “owner xác nhận” vẫn mở; phase 1 dùng fallback “Allergene auf Anfrage” cho món thiếu mã.
- Drafts đã sẵn sàng cho Task 4/5 integration sau khi QA JSON/schema.
