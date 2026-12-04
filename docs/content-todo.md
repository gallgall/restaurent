# Content TODO – 3S Sushi

Cập nhật 2026-12-02. Các mục dưới đây **chưa có dữ liệu chốt**; phase 1 xử lý theo phương án ghi kèm, không publish dữ liệu chưa xác nhận.

## 1. Menu – cần bổ sung sau
- [x] **Pa5 Veggie Rolls** — giá **6,50 €** (đã xác nhận). Hiển thị bình thường.
- [x] **Pa7 Tori Rolls** — giá **6,50 €** (đã xác nhận). Hiển thị bình thường.
- [x] **Special Rolls** — đã chốt 4 pcs = 6,50 €; 8 pcs = 7,50 € (PDF in ngược cột).
- [x] **P1–P7** = **Panierte Big Rolls**; **Pa1–Pa7** = **Panierte Mini Rolls** (đã chốt).
- [x] **Temaki Te1–Te6 + Fire Special Nigiri F5** — đã bổ sung vào draft; sushi source canonical. Counts: **11 categories, 115 items, 131 variant objects** (D-029).
- [x] **Legend allergen** — đã có `docs/source/allergen-legend.pdf` + `docs/source/allergen-legend.md` (A–N, 1–13). Phase 1 có thể hiển thị mã + legend cho món có mã; món thiếu mã ghi “Allergene auf Anfrage”. Mapping đầy đủ trước khi bán online.
- [ ] Xác nhận **H/I** (cả hai ghi “Schalenfrüchte”) và cách hiển thị **sulfite (12)** như allergen hay phụ gia.
- [ ] **Allergen gaps cần xác nhận** (không tự bịa):
  - Main menu không có mã ở bất kỳ đâu: **6, 47, 86**.
  - Main menu chỉ có mã ở variant: **3 Sommerrollen** (3A E,F; 3B E; 3C A,E), **9 Japan Gyoza** (9A B; 9B A). Xác nhận mã Sommerrollen (E cho tofu/gà có vẻ bất thường).
  - Sushi không có mã: **S2–S6, S9–S13, M8–M21, U1–U16, C1–C7, Sa1–Sa5, N12, Pa7, Te1–Te6** (60/115 món). Phase 1 hiển thị “auf Anfrage”; cần bổ sung trước online ordering.
- [ ] Xác nhận mã trên menu hiện tại khớp legend này (hỏi nhà in/bếp).
- [ ] Rà lỗi chính tả/format: “Piltze”, “Titanic”, “Gürke”, “Flugfisch-Kaviar”, “Spizilsoßen”, “Tufu”, “9.Japan Gyoza”, S9 “18.90”, Sa2 “14,9”.
- [ ] **Source anomalies cần xác nhận** (giữ nguyên, không tự sửa): S12 ghi “2 Nigiri Sake” hai lần; S4 “Kali Maki” / S1 “Kamayo Maki” có thể là Kappa/Kampyo; M19 Kampyo mô tả “Kürbis”; S11 ghi “6 Yakitori Big Rolls” trong khi P1–P7 là Panierte Big Rolls; Sommerrollen codes (trên).
- [ ] **Đồ uống / tráng miệng / lunch / kids** — nếu quán có bán, bổ sung; nếu không, bỏ qua.
- [ ] Mô tả món thiếu/ngắn — bổ sung nếu cần.
- [ ] **Cross-contamination** — dùng chung chảo/dầu/dao thớt với hải sản/đậu phộng/gluten.

## 2. Nội dung website – cần bổ sung sau
- [ ] **Launch gate:** `pnpm launch:check` phải PASS trước public launch; checklist và access trong `docs/launch-runbook.md`.
- [ ] Bản dịch **EN/VI**; chủ quán review bản Việt.
- [ ] **Ảnh thật** 4–8 signature + không gian; thay ảnh stock trước launch.
- [x] **Giờ mở cửa** chính xác: **11:00–21:00 hằng ngày** (đã chốt 2026-12-02). Còn xác nhận ngày nghỉ/lễ.
- [ ] **Takeaway/delivery** (nếu có): kênh nhận đơn, phí, khu vực giao.
- [x] **Impressum/Datenschutz**: đã điền tên pháp lý, người đại diện, địa chỉ, email doanh nghiệp; không có USt-IdNr./Handelsregister. Còn **Rechtsanwalt/Datenschutzberater** rà soát trước launch.
- [x] **Datenschutz D-028:** đã thêm Cloudflare CDN/DNS/Proxy, GoDaddy email, DigitalOcean, Resend; đã xác nhận Sentry/UptimeRobot/R2 không dùng, GitHub Actions không xử lý dữ liệu khách; đã chốt Cloudflare Web Analytics. Còn rà soát pháp lý.
- [ ] **Allergen review:** bếp/nhà in xác nhận H/I, sulfite (12), mapping các món thiếu mã và cross-contamination trước launch/online ordering.
- [ ] **Build deploy:** set `NEXT_PUBLIC_SITE_URL=https://<domain>` trong CI/deploy build (D-039). Giá trị này được bake vào canonical, hreflang, JSON-LD, sitemap, robots và OG URL; thiếu nó build sẽ dùng `http://localhost:3000`. CI/E2E cố ý dùng localhost.
- [ ] **Domain** + email doanh nghiệp.
- [ ] **Google Business Profile** — sau khi có website + email; verify trước launch.

## 3. Cách phase 1 xử lý các mục trên
- Pa5/Pa7: hiển thị giá **6,50 €**; P = **Panierte Big Rolls**, Pa = **Panierte Mini Rolls**.
- Variant count: main menu có **175 variant objects** = 146 selectable + 29 synthetic Standard; UI không render selector một lựa chọn.
- Allergen: hiển thị item-level codes; nếu rỗng, hiển thị mã của variant đang chọn; chỉ ghi “auf Anfrage” khi cả hai rỗng.
- Allergen: **đã có legend**; xác nhận H/I + sulfite + legal review trước launch/online ordering.
- Các mục khác: placeholder hoặc ẩn; **không chặn build**, nhưng chặn launch nếu là dữ liệu pháp lý/vận hành bắt buộc.
- Không tự bịa giá/allergen/món.
