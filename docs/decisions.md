# Decision Log – 3S Sushi Leipzig

Mọi quyết định của team được ghi ở đây theo thứ tự. Cập nhật khi có quyết định mới; không xoá quyết định cũ, nếu đổi thì thêm entry mới và đánh dấu supersedes.

| ID | Ngày | Quyết định | Lý do / bối cảnh | Phương án đã cân nhắc | Trạng thái |
|---|---|---|---|---|---|
| D-001 | 2026-11-29 | Khách mục tiêu ở **Leipzig**, không phải Berlin | Chủ dự án sửa lại yêu cầu ban đầu | Berlin | Accepted |
| D-002 | 2026-11-29 | Tên quán: **3S Sushi**; địa chỉ **Lützner Str. 133, 04179 Leipzig**; phone **0341 24706728** (chính), **0341 24841334** | Chủ dự án cung cấp | Tên tạm “Vietnam Food” | Accepted |
| D-003 | 2026-11-29 | Quán có **dine-in** | Chủ dự án xác nhận | Delivery-only | Accepted |
| D-004 | 2026-11-29 | Menu hiện tại gồm **2 PDF**: menu Việt/Á + sushi; paper menu không phải nguồn chuẩn; legend allergen là PDF riêng | Chủ dự án xác nhận + cung cấp file | Chỉ PDF menu chính; ảnh menu giấy | Accepted |
| D-005 | 2026-11-29 | Định vị **sushi-first**; món Việt/Á là bổ trợ | Chủ dự án yêu cầu ưu tiên sushi | Vietnamese-first | Accepted |
| D-006 | 2026-11-29 | Đổi “Leo Salat” → **3S Salat**; giữ **3S Spezial-Soße** | Tránh nhầm thương hiệu Leo Sushi; tên quán là 3S | Giữ tên Leo; tên tạm khác | Accepted |
| D-007 | 2026-11-29 | Build bằng **Next.js + TypeScript + Tailwind**, content nhẹ, deploy Vercel | Mục tiêu dài hạn là platform; cần thiết kế/SEO riêng | WordPress; Webflow/Framer | Accepted (hướng A) |
| D-008 | 2026-11-29 | Visual direction **Night Market**; dark mặc định + light toggle | Chủ dự án duyệt từ Design Lab | A/B/C khác | Accepted |
| D-009 | 2026-11-29 | Ngôn ngữ phase 1: **DE mặc định + EN + VI**; bản Việt do chủ quán review | Chủ quán là người Việt, muốn review sát | DE/EN only | Accepted |
| D-010 | 2026-11-29 | Filter vegan/vegetarian **để sau** (phase 2+) | Chủ dự án quyết định | Bật filter phase 1 | Accepted |
| D-011 | 2026-11-29 | Allergen: dùng **legend đã có** (`A–N`, `1–13`), hiển thị mã cho món có mã; món thiếu mã ghi “auf Anfrage”; xác nhận H/I + sulfite + legal review trước launch/online ordering | Chủ dự án cung cấp legend | Mức A (không mã) | Accepted, còn xác nhận chi tiết |
| D-012 | 2026-11-29 | Bản đồ: **static/OSM click-to-load + link Google Maps**; phase 1 không nhúng Google Maps | Chủ dự án đồng ý | Google Maps embed + consent | Accepted |
| D-013 | 2026-11-29 | Form đặt bàn: **Route Handler server-side + Resend**, key trong Vercel env; không database; **không form liên hệ chung** phase 1 | Cần giữ key kín; giảm scope/spam | Formspree/Web3Forms; mailto | Accepted |
| D-014 | 2026-11-29 | Pa5/Pa7 thiếu giá: **ẩn khỏi menu public**, giữ data TODO; nhóm Pa tạm gọi **“Mini Rolls (8 Stk.)”**; các mục khác trong `docs/content-todo.md` | Chủ dự án yêu cầu đánh dấu để bổ sung sau | Đoán giá; hiển thị “Preis auf Anfrage” | Superseded by D-021 |
| D-015 | 2026-11-29 | Special Rolls: **4 pcs = 6,50 €; 8 pcs = 7,50 €** (PDF in ngược cột) | Chủ dự án xác nhận | Giữ đúng PDF (4 pcs 7,50 / 8 pcs 6,50) | Accepted |
| D-016 | 2026-11-29 | Google Business Profile **tạm hoãn** đến khi có website + email doanh nghiệp; làm trước launch | Chủ dự án quyết định | Làm ngay | Accepted |
| D-017 | 2026-11-29 | Phase 1 **không** gồm ordering/checkout/payment/account/loyalty/live availability/app/multi-location | Giữ scope; platform ở phase 2/3 | Làm full platform ngay | Accepted |
| D-018 | 2026-11-29 | Phase 1 ước lượng **4–5 tuần** | 2 menu + 3 ngôn ngữ + dark mode QA | 2–3 tuần | Accepted |
| D-019 | 2026-11-29 | Cách thực thi: **workflows nhiều agent song song**, **superpowers** (TDD, review, verification), decision log, **artifact tiến độ** | Chủ dự án yêu cầu | Làm tuần tự một session | Accepted |
| D-020 | 2026-11-29 | Source menu: `docs/source/menu-source.pdf`; sushi: `docs/source/sushi-menu-source.pdf`; legend: `docs/source/allergen-legend.pdf` | Tập trung nguồn chuẩn | File ngoài repo | Accepted |
| D-021 | 2026-11-29 | **P1–P7 = Panierte Big Rolls**; **Pa1–Pa7 = Panierte Mini Rolls**; **Pa5 và Pa7 = 6,50 €**. Không ẩn Pa5/Pa7 nữa | Chủ dự án bổ sung dữ liệu | Giữ tên tạm/ẩn món | Accepted; supersedes D-014 |
| D-022 | 2026-11-29 | Duyệt implementation plan và bắt đầu **Wave 0**; thực thi bằng Workflow waves + superpowers TDD/review; commit local, không push | Chủ dự án: “OK, bắt đầu theo plan” | Làm tuần tự | Accepted |
| D-023 | 2026-11-29 | Progress dashboard tạo tại `docs/progress/phase-1.html`; Artifact publish tạm hoãn vì session dùng `ANTHROPIC_AUTH_TOKEN`, cần `/login` claude.ai để publish | Artifact tool từ chối publish; local file vẫn dùng được | Chờ login rồi publish | Blocked |

## Quy ước

- **Accepted**: đã chốt, dùng cho build.
- **Proposed**: đang đề xuất, chưa chốt.
- **Superseded**: đã bị thay bởi quyết định mới (ghi ID mới).
- Quyết định kỹ thuật nhỏ (tên biến, cấu trúc file) ghi trong commit/plan, không cần entry riêng.
- Khi có thay đổi lớn: thêm entry mới, không sửa entry cũ.
