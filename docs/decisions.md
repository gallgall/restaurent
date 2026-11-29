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
| D-007 | 2026-11-29 | Build bằng **Next.js + TypeScript + Tailwind**, content nhẹ, deploy Vercel | Mục tiêu dài hạn là platform; cần thiết kế/SEO riêng | WordPress; Webflow/Framer | Accepted (stack); hosting superseded by D-028 |
| D-008 | 2026-11-29 | Visual direction **Night Market**; dark mặc định + light toggle | Chủ dự án duyệt từ Design Lab | A/B/C khác | Accepted |
| D-009 | 2026-11-29 | Ngôn ngữ phase 1: **DE mặc định + EN + VI**; bản Việt do chủ quán review | Chủ quán là người Việt, muốn review sát | DE/EN only | Accepted |
| D-010 | 2026-11-29 | Filter vegan/vegetarian **để sau** (phase 2+) | Chủ dự án quyết định | Bật filter phase 1 | Accepted |
| D-011 | 2026-11-29 | Allergen: dùng **legend đã có** (`A–N`, `1–13`), hiển thị mã cho món có mã; món thiếu mã ghi “auf Anfrage”; xác nhận H/I + sulfite + legal review trước launch/online ordering | Chủ dự án cung cấp legend | Mức A (không mã) | Accepted, còn xác nhận chi tiết |
| D-012 | 2026-11-29 | Bản đồ: **static/OSM click-to-load + link Google Maps**; phase 1 không nhúng Google Maps | Chủ dự án đồng ý | Google Maps embed + consent | Accepted |
| D-013 | 2026-11-29 | Form đặt bàn: **Route Handler server-side + Resend**, key trong Vercel env; không database; **không form liên hệ chung** phase 1 | Cần giữ key kín; giảm scope/spam | Formspree/Web3Forms; mailto | Accepted (vị trí key điều chỉnh bởi D-028) |
| D-014 | 2026-11-29 | Pa5/Pa7 thiếu giá: **ẩn khỏi menu public**, giữ data TODO; nhóm Pa tạm gọi **“Mini Rolls (8 Stk.)”**; các mục khác trong `docs/content-todo.md` | Chủ dự án yêu cầu đánh dấu để bổ sung sau | Đoán giá; hiển thị “Preis auf Anfrage” | Superseded by D-021 |
| D-015 | 2026-11-29 | Special Rolls: **4 pcs = 6,50 €; 8 pcs = 7,50 €** (PDF in ngược cột) | Chủ dự án xác nhận | Giữ đúng PDF (4 pcs 7,50 / 8 pcs 6,50) | Accepted |
| D-016 | 2026-11-29 | Google Business Profile **tạm hoãn** đến khi có website + email doanh nghiệp; làm trước launch | Chủ dự án quyết định | Làm ngay | Accepted |
| D-017 | 2026-11-29 | Phase 1 **không** gồm ordering/checkout/payment/account/loyalty/live availability/app/multi-location | Giữ scope; platform ở phase 2/3 | Làm full platform ngay | Accepted |
| D-018 | 2026-11-29 | Phase 1 ước lượng **4–5 tuần** | 2 menu + 3 ngôn ngữ + dark mode QA | 2–3 tuần | Accepted |
| D-019 | 2026-11-29 | Cách thực thi: **workflows nhiều agent song song**, **superpowers** (TDD, review, verification), decision log, **artifact tiến độ** | Chủ dự án yêu cầu | Làm tuần tự một session | Accepted |
| D-020 | 2026-11-29 | Source menu: `docs/source/menu-source.pdf`; sushi: `docs/source/sushi-menu-source.pdf`; legend: `docs/source/allergen-legend.pdf` | Tập trung nguồn chuẩn | File ngoài repo | Accepted |
| D-021 | 2026-11-29 | **P1–P7 = Panierte Big Rolls**; **Pa1–Pa7 = Panierte Mini Rolls**; **Pa5 và Pa7 = 6,50 €**. Không ẩn Pa5/Pa7 nữa | Chủ dự án bổ sung dữ liệu | Giữ tên tạm/ẩn món | Accepted; supersedes D-014 |
| D-022 | 2026-11-29 | Duyệt implementation plan và bắt đầu **Wave 0**; thực thi bằng Workflow waves + superpowers TDD/review; commit local, không push | Chủ dự án: “OK, bắt đầu theo plan” | Làm tuần tự | Accepted |
| D-023 | 2026-11-29 | Progress dashboard tạo tại `docs/progress/phase-1.html`; Artifact publish tạm hoãn vì session dùng `ANTHROPIC_AUTH_TOKEN`, cần `/login` claude.ai để publish | Artifact tool từ chối publish; local file vẫn dùng được | Chờ login rồi publish | Superseded by D-037 |
| D-024 | 2026-11-29 | Stack chốt theo scaffold thực tế: **Node 22.23.5, pnpm 12.23.0, Next.js 16.4.6, React 19.3.0, Tailwind 4.3.3, TypeScript 5.9.3** | create-next-app@latest + pnpm install | Hạ version để dùng Next 15 | Accepted |
| D-025 | 2026-11-29 | Font self-host qua `next/font/google` (Bricolage Grotesque + Be Vietnam Pro, latin/latin-ext/vietnamese); không gọi Google Fonts runtime | Giữ subset tiếng Việt và build-time self-host, không cần copy font thủ công | @font-face thủ công | Accepted |
| D-026 | 2026-11-29 | Next 16 dùng **`src/proxy.ts`** cho locale routing thay cho `middleware.ts` | Build cảnh báo middleware deprecated; proxy là convention mới | Giữ middleware | Accepted |
| D-027 | 2026-11-29 | Wave 0 + Wave 2 hoàn tất: Tasks 1, 2, 3, 6, 7; 17 unit tests, typecheck/lint/build pass; Wave 1 drafts đang chờ critic | Theo plan; verification từng bước | Làm gộp toàn bộ | Accepted |
| D-028 | 2026-11-29 | Hosting phase 1: **DigitalOcean Droplet Basic $4/tháng** (512 MB RAM, 1 vCPU, 10 GB SSD, 500 GB transfer, Frankfurt) + **dịch vụ free**: Cloudflare DNS/CDN, Caddy + Let's Encrypt, GitHub Actions, UptimeRobot, Sentry free, Cloudflare Web Analytics, R2 backup, Resend free. Build Next.js **trong CI**, không build trên droplet; bật swap 1 GB; key Resend trong `.env` trên droplet. Nếu OOM, nâng gói $6 (1 GB). | Developer không ngại vận hành; traffic phase 1 rất thấp; không hợp lý trả $20/tháng cho Vercel Pro. | Vercel Pro $20; Cloudflare Workers $5; VPS khác | Accepted; supersedes D-007 (phần hosting); điều chỉnh D-013 (vị trí key) |
| D-029 | 2026-11-29 | **Bao gồm Temaki Te1–Te6 và Fire Special Nigiri F5**; sushi source là canonical. Counts chốt: **11 categories, 115 items, 131 variant objects** (thay cho “10/~108”). | Wave 1 critic C-01: source PDF có Temaki + F5 bị thiếu trong draft/plan. | Bỏ Temaki/F5 và ghi scope decision | Accepted |
| D-030 | 2026-11-29 | Main menu có **175 variant objects = 146 selectable variants (20 món nhiều lựa chọn) + 29 synthetic “Standard”** cho món một giá. UI **không render selector một lựa chọn**. Allergen display: item-level codes → selected variant codes → “Allergene auf Anfrage” chỉ khi cả hai rỗng. | Wave 1 critic C-02/C-03; dữ liệu đúng nhưng contract UI/test cần rõ. | Đổi data để bỏ Standard; hiển thị item-only | Accepted |
| D-031 | 2026-11-29 | Wave 1 critic C-01..C-09: C-01 (Temaki/F5) + C-02/C-03 (variant/allergen rule) chốt; C-06 (S11 VI) fix; C-04 (Cloudflare/Sentry/R2 legal) và C-05/C-08 (allergen gaps/typos) giữ TODO trước launch; C-07/C-09 plan cleanup. | Critic report `docs/drafts/wave-1-critique.md`; resolution `docs/drafts/wave-1-resolution.md`. | Bỏ qua critic | Accepted |
| D-032 | 2026-11-29 | Tasks 4/5 hoàn tất: drafts đã chuyển thành `src/content/menu/main.ts` + `sushi.ts`; 49 món/175 variant objects + 115 sushi/131 variants; 23 unit tests, `pnpm verify` pass. | D-029/D-030 + critic resolution; TDD data tests. | Giữ JSON draft làm source runtime | Accepted |
| D-033 | 2026-11-29 | **`localeCookie: false`** trong next-intl routing; ngôn ngữ chỉ nằm trong URL, localStorage chỉ lưu theme; cập nhật Datenschutz copy. | Wave 3 review: next-intl mặc định đặt cookie `NEXT_LOCALE` trái với cam kết “no cookie” và copy privacy. | Giữ cookie + khai báo; dùng consent banner | Accepted |
| D-034 | 2026-11-29 | Legal slugs giữ tiếng Đức dưới mọi locale: `/en/impressum`, `/en/datenschutz`, `/en/allergene`; spec §5 đã cập nhật. | Wave 3 review: spec ghi `/en/imprint` nhưng routing/plan dùng slug Đức; chọn slug Đức vì trang pháp lý Đức là bản chính. | Đổi sang slug EN | Accepted |
| D-035 | 2026-11-29 | Wave 3 review fixes: bỏ `runtime = "nodejs"` khỏi route để build với cacheComponents; dùng `toTelHref` chung; home directions dùng `/maps/dir`; thêm MapCard vào home VisitTeaser; bỏ aria-label che nội dung signature; index aria-hidden. | Reviewer: pass minor issues + build failure; fixes applied. | Giữ nguyên | Accepted |
| D-036 | 2026-11-29 | Wave 3 hoàn tất: Tasks 8–12 (home, menu, visit/reservation, about/contact, legal/allergen); reviewer pass minor; W3-01..W3-07 fixed; 109 tests, `pnpm verify` pass; 19 public routes 200. | Workflow `phase1-wave3-pages` output + resolution `docs/drafts/wave-3-resolution.md`. | Giữ nguyên | Accepted |
| D-037 | 2026-11-29 | Progress artifact **giữ local** tại `docs/progress/phase-1.html`; không publish lên claude.ai, không cần login; cập nhật sau mỗi wave | Chủ dự án: “Giữ artifact local.” | Publish artifact | Accepted; supersedes D-023 |
| D-038 | 2026-11-29 | Wave 4 hoàn tất: SEO localized + Restaurant JSON-LD + sitemap/robots/OG; E2E production chạy trên **standalone server**; fix W4-01 bằng accessible name chứa visible label (bỏ aria-label thủ công ở brand/allergen); thêm 3 E2E served-SEO checks. Kết quả: **128 unit tests + 52 E2E pass**, gồm 6 axe runs. | Reviewer W4-01..W4-05; `docs/drafts/wave-4-resolution.md`. | Giữ axe fail hoặc test trên dev server | Accepted |
| D-039 | 2026-11-29 | `NEXT_PUBLIC_SITE_URL` là **bắt buộc trong build deploy** (domain thật); CI/Playwright pin `http://localhost:3000` để test deterministic. Giá trị được bake vào canonical/hreflang/JSON-LD/sitemap/robots/OG. | W4-03: build hiện tại fallback localhost; deploy DigitalOcean build trong CI (D-028). | Hard-code domain; dùng runtime env | Accepted; launch prerequisite |
| D-040 | 2026-11-29 | **Cloudflare Web Analytics** bật ở bước deploy Cloudflare (cookieless, inject qua proxy), không thêm package/script vào app; cập nhật Datenschutz trước launch. Không dùng Google Analytics. | W4-04 + spec §3; chưa có domain/token trong build phase 1. | Thêm beacon code ngay; GA4 | Accepted; thực hiện khi deploy |
| D-041 | 2026-11-29 | **Port visual language Night Market từ prototype vào production UI**: full-bleed hero + type scale lớn, ticker, logo mark, section eyebrow, flat menu rows + sticky toolbar, gallery rail, reserve band, grain/reveal motion, mobile action bar. Giữ nguyên sushi-first content, i18n, routing, form/API và test contracts; **không gán ảnh stock cho món sushi cụ thể** (signature cards typographic, ảnh chỉ dùng làm Symbolbild). | Chủ dự án phản hồi: sản phẩm khác xa prototype, chức năng ổn nhưng giao diện quá formal/boring; yêu cầu kiểm tra prototype và tối ưu. | A: port đầy đủ; B: chỉ hero/ticker/grain; C: polish nhẹ | Accepted |
| D-042 | 2026-11-29 | **Tắt auto locale detection** (`localeDetection: false`): URL `/` luôn trả tiếng Đức, không redirect theo `Accept-Language`; EN/VI chỉ qua switcher hoặc URL `/en`, `/vi`. Thêm nút đổi ngôn ngữ (quả địa cầu) trên header mobile và đưa switcher trong menu mobile lên ngay dưới nav. | Chủ dự án hỏi vì sao demo không có tiếng Đức: điện thoại/browser tiếng Anh khiến next-intl tự redirect `/` → `/en`, dù DE là ngôn ngữ chính. Bản dịch Đức vẫn đầy đủ. | Giữ detection; chỉ thêm gợi ý “chọn Deutsch”; hiển thị switcher to hơn | Accepted |

### Ghi chú triển khai D-028

- **Droplet:** DigitalOcean Basic $4/tháng, region Frankfurt (`fra1`), Ubuntu LTS, swap 1 GB, firewall chỉ mở 22/80/443.
- **Build/deploy:** GitHub Actions build `next build` (`output: "standalone"`) → rsync artifact lên droplet → symlink release + restart systemd; Caddy reverse proxy + auto TLS. Không build trên droplet 512 MB.
- **Free services:** Cloudflare (DNS, proxy/CDN, Web Analytics), UptimeRobot (uptime), Sentry free (errors), Cloudflare R2 + restic (backup), Resend free (form đặt bàn).
- **Trước launch:** cập nhật Datenschutz (DigitalOcean, Cloudflare, Resend là processor; bỏ Vercel), thay Vercel Analytics bằng Cloudflare Web Analytics, cập nhật spec/plan còn nhắc Vercel.
- **Khi cần:** bật DO weekly backup (+20%, $0.80/tháng) hoặc nâng lên gói $6 (1 GB) nếu OOM; cả hai đều là thay đổi nhỏ.

## Quy ước

- **Accepted**: đã chốt, dùng cho build.
- **Proposed**: đang đề xuất, chưa chốt.
- **Superseded**: đã bị thay bởi quyết định mới (ghi ID mới).
- Quyết định kỹ thuật nhỏ (tên biến, cấu trúc file) ghi trong commit/plan, không cần entry riêng.
- Khi có thay đổi lớn: thêm entry mới, không sửa entry cũ.
