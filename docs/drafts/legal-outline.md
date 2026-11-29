# Legal & Allergen – dàn ý nội dung phase 1 (3S Sushi)

- **Trạng thái:** draft review; chưa phải văn bản pháp lý.
- **Phạm vi:** Impressum, Datenschutz, Allergene. DE là bản chính; EN/VI là bản dịch tham khảo.
- **Nguồn:** spec §6.7/§11/§12/§14/§19; `docs/allergen-launch-checklist.md`, `docs/source/allergen-legend.md`, `docs/content-todo.md`, `docs/google-business-profile-setup.md`.
- **Quy ước:** `[FEHLT: …]` = chưa có dữ liệu; `[PRÜFEN: …]` = cần chủ quán/luật sư xác nhận. Không tự điền dữ liệu pháp lý.

> Tài liệu kỹ thuật, không thay thế tư vấn pháp lý. Luật sư/Steuerberater review trước launch.

## 1. Impressum (`/impressum`)

**Căn cứ:** § 5 DDG; § 18 Abs. 2 MStV.

| Trường | Hiện có / trạng thái |
|---|---|
| Tên pháp lý + Rechtsform | brand “3S Sushi”; `[FEHLT: tên đăng ký, vd. „Inhaber …“ / GmbH]` |
| Địa chỉ | Lützner Str. 133, 04179 Leipzig; xác nhận ladungsfähig |
| Điện thoại | 0341 24706728, 0341 24841334; chốt số hiển thị |
| E-mail doanh nghiệp | `[FEHLT]` |
| Người đại diện | `[FEHLT: họ tên]` |
| USt-IdNr. (§ 27a UStG) | `[FEHLT: có/không + số]`; chỉ đăng nếu thực có |
| Handelsregister (nếu có) | `[FEHLT]` |
| Chịu trách nhiệm nội dung (§ 18 Abs. 2 MStV) | `[FEHLT: họ tên + địa chỉ]` |
| Verbraucherstreitbeilegung | câu chuẩn “nicht bereit/verpflichtet” `[PRÜFEN: luật sư]`; link ODR trong prototype lỗi thời (EU ODR dừng 20.07.2025) |

**Không publish:** CMND/CCCD/hộ chiếu, ngày sinh, IBAN/tài khoản, Steuernummer, chữ ký, địa chỉ/điện thoại/email cá nhân, giấy phép cư trú, dữ liệu sức khỏe. USt-IdNr. và Handelsregister là công khai theo luật, chỉ khi tồn tại.

**Lưu ý:** hộ kinh doanh cá nhân có thể phải nêu tên chủ, không ẩn hoàn toàn sau brand — luật sư/Steuerberater xác nhận. EN/VI chỉ tham khảo.

## 2. Datenschutz (`/datenschutz`)

**Căn cứ:** Art. 13 DSGVO; § 25 TDDDG. Các mục:

1. **Verantwortlicher** — tên/địa chỉ/email/điện thoại; `[FEHLT: pháp nhân + email]`.
2. **Hosting & Server-Logfiles (DigitalOcean)** — DigitalOcean, LLC (Mỹ): IP, thời gian, URL, user agent, referrer; an ninh/ổn định; Art. 6(1)(f); AVV/DPA + SCC/DPF `[PRÜFEN]`; retention log `[PRÜFEN: theo plan]`.
3. **Cloudflare CDN/DNS/Proxy** — Cloudflare, Inc. (Mỹ): IP, request metadata, security logs; CDN/DNS/proxy; Art. 6(1)(f); AVV/DPA + SCC/DPF `[PRÜFEN]`.
4. **Reservierungsanfrage** — Name, Telefon, E-Mail, Datum, Uhrzeit, Personen, Anmerkung; xử lý/xác nhận; Art. 6(1)(b)+(f); không database, chỉ email; honeypot/timing/rate-limit in-memory; retention inbox `[PRÜFEN]`, ai xóa.
5. **Resend** — processor gửi email, Resend Inc. (Mỹ); AVV/DPA + transfer basis; nêu dữ liệu form được gửi.
6. **Webanalyse** — chốt **Cloudflare Web Analytics** (cookiefrei, aggregate, không cookie/quảng cáo); Art. 6(1)(f); không banner nếu không cookie; `[PRÜFEN: AVV/DPA]`.
7. **Sentry / UptimeRobot / R2 / GitHub Actions** — rà từng dịch vụ: Sentry (error context, IP), UptimeRobot (monitoring request/IP), Cloudflare R2 + restic (backup mã hóa, retention), GitHub Actions (CI; không xử lý dữ liệu khách production). Ghi rõ bật/tắt, mục đích, AVV/DPA hoặc lý do “không có dữ liệu cá nhân” `[PRÜFEN]`.
8. **OpenStreetMap click-to-load** — trước click không gửi dữ liệu; sau click IP → OSM Foundation (UK); link privacy; khớp implementation (static tự host vs OSM tiles). Nếu thêm Google Maps: mục Google + consent trước tải.
9. **Cookies/localStorage** — chỉ theme/ngôn ngữ; không tracking; § 25(2) TDDDG `[PRÜFEN]`; không banner phase 1.
10. **Ihre Rechte** — Art. 15–21; khiếu nại Sächsische Datenschutzbeauftragte; email liên hệ.
11. **Speicherdauer** — bảng logs/emails/analytics/map/backup.
12. **Stand** — ngày cập nhật.

**Owner/legal review:** controller + email; retention; AVV DigitalOcean/Cloudflare/Resend + transfer; Sentry/UptimeRobot/R2/GitHub Actions; analytics; OSM consent; § 25 TDDDG; cập nhật nếu thêm Google Maps/newsletter/ordering.

## 3. Allergene (`/allergene`)

1. **Intro** — LMIV (EU) 1169/2011 + LMIDV; 14 allergen; “hỗ trợ, hỏi nhân viên nếu dị ứng”; cross-contamination.
2. **14 allergen LMIV** — bảng 01–14 DE/EN/VI; mapping sang mã menu.
3. **Legend A–N** (`docs/source/allergen-legend.md`):

| A Eier | B Erdnüsse | C Fisch | D Gluten | E Krebstiere | F Lupinen | G Milch |
|---|---|---|---|---|---|---|
| H Schalenfrüchte | I Schalenfrüchte | J Sellerie | K Senf | L Sesam | M Soja | N Weichtiere |

4. **Zusatzstoffe 1–13** — 1 Farbstoff, 2 coffeinhaltig, 3 Antioxidationsmittel, 4 Säuerungsmittel, 5 Konservierungsmittel, 6 Süßstoff, 7 Phenylalaninquelle, 8 chininhaltig, 9 Stabilisatoren, 10 Stickoxydul, 11 Taurin, 12 Sulfite, 13 Azorubin.
5. **Cách đọc mã** — chữ = allergen, số = Zusatzstoff; mã cạnh món + link legend; món không mã ghi **“Allergene auf Anfrage”**, không mặc định “không allergen”.
6. **H/I** — cả hai “Schalenfrüchte” `[PRÜFEN: chủ quán/nhà in]`; không tự đổi nghĩa; tạm hiển thị cả hai nhóm hạt + ghi chú.
7. **Sulfite (12)** — legend xếp Zusatzstoff 12 nhưng LMIV coi là allergen; hiển thị cả hai ngữ cảnh/hoặc trong 14 allergen `[PRÜFEN: luật sư]`.
8. **Cross-contamination** — bếp/chảo/dầu/dao thớt chung với hải sản, đậu phộng, gluten `[PRÜFEN: bếp]`.
9. **Contact + allergen folder** — số điện thoại; bản ghi văn bản tại quán; người phụ trách.

**Phase 1 vs ordering:** phase 1 không đặt món online → mã + “auf Anfrage” là tối thiểu (Mức B/A). Phase 3 bắt buộc mapping đầy đủ từng món trước khi chốt đơn; không “auf Anfrage” trong checkout; kiểm tra BFSG (28.06.2025).

## 4. Launch checklist

- [ ] Chốt pháp nhân, người đại diện, email, USt-IdNr./Handelsregister.
- [ ] Impressum DE đủ trường, không dữ liệu nhạy cảm; EN/VI đúng.
- [ ] Datenschutz khớp thực tế (DigitalOcean, Cloudflare CDN/DNS + Web Analytics, Resend, Sentry/UptimeRobot/R2/GitHub Actions, OSM); AVV/DPA + retention.
- [ ] Không còn `[FEHLT]`/`[PRÜFEN]` trên trang public.
- [ ] Legend A–N + 1–13 đúng; H/I + sulfite (12) xác nhận.
- [ ] Rà 100% món không mã → mã hoặc “auf Anfrage”.
- [ ] Cross-contamination + allergen folder + người phụ trách.
- [ ] Luật sư/Steuerberater review; chủ quán review bản Việt.

## 5. Câu hỏi chính xác cho chủ quán

1. Tên pháp lý + Rechtsform (vd. “3S Sushi, Inhaber …” hay GmbH)? Ai đại diện?
2. Có USt-IdNr. (§ 27a UStG) và/hoặc Handelsregister? Số cụ thể (chỉ đăng nếu có)?
3. Email doanh nghiệp cho Impressum và nhận reservation? Domain nào?
4. Lützner Str. 133 có phải địa chỉ ladungsfähig? Có địa chỉ nhận thư khác?
5. Công bố một hay hai số điện thoại? Số chính?
6. Reservation email lưu bao lâu, ai xóa?
7. Cloudflare Web Analytics hay Plausible? Tài khoản DigitalOcean/Cloudflare có AVV/DPA? Sentry/UptimeRobot/R2/GitHub Actions có bật không?
8. Resend: xác nhận dùng, domain gửi, email nhận?
9. H và I thực sự là allergen nào? Nhà in/bếp xác nhận?
10. Sulfite (12) trong món nào, có >10 mg/kg? Hiển thị allergen hay Zusatzstoff?
11. Món nào không có mã? Bổ sung mã hay “auf Anfrage”?
12. Cross-contamination: dùng chung chảo/dầu/dao thớt với gì? Câu chữ công bố?
13. Ai phụ trách allergen, folder ở đâu, cập nhật khi nào?
14. Có takeaway/delivery? (ảnh hưởng LMIV, giá, phase sau)
15. Ai ký duyệt Impressum/Datenschutz/Allergene trước launch (tên, ngày)?
