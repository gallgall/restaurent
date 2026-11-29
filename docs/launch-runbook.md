# Launch Runbook – 3S Sushi Phase 1

Cập nhật 2026-11-30. Trạng thái: **code và QA sẵn sàng; public launch đang bị chặn bởi dữ liệu chủ quán và access deploy**, không phải bởi code.

> **Owner preview CI/CD:** `.github/workflows/deploy.yml` hiện deploy preview tự động khi push `main`, có basic auth + noindex. Secrets và cách chạy: [`docs/preview-cicd.md`](preview-cicd.md). Các mục production dưới đây (domain thật, Cloudflare, launch gate) vẫn chưa chạy.

## 1. Launch gate

Chạy trước mọi lần deploy:

```bash
pnpm launch:check
```

Gate hiện tại cố ý fail cho đến khi có đủ:

- `NEXT_PUBLIC_SITE_URL` là domain thật, `https://`.
- `RESEND_API_KEY`, `RESERVATION_TO_EMAIL`, `RESERVATION_FROM_EMAIL`.
- Không còn placeholder `[FEHLT]` / `[MISSING]` / `[THIẾU]` trong legal copy.
- Giờ mở cửa không còn “vorläufig / provisional / tạm thời”.

Output hiện tại (2026-11-30):

```text
Launch check: BLOCKED (6)
- NEXT_PUBLIC_SITE_URL is not set.
- RESEND_API_KEY is not set.
- RESERVATION_TO_EMAIL is not set.
- RESERVATION_FROM_EMAIL is not set.
- Legal copy still contains placeholders in src/components/legal/copy.ts.
- Opening hours are still marked provisional in src/content/site.ts.
```

## 2. Dữ liệu chủ quán phải cung cấp

Không tự bịa các thông tin này.

| # | Dữ liệu | Dùng cho |
|---|---|---|
| 1 | Tên pháp lý/Rechtsform, người đại diện, địa chỉ ladungsfähig, email doanh nghiệp, USt-IdNr./Handelsregister nếu có, số điện thoại được public | Impressum, Datenschutz, liên hệ |
| 2 | Domain + ai quản lý DNS/Cloudflare | Deploy, canonical, Resend |
| 3 | Giờ mở cửa chính xác, ngày nghỉ/lễ; takeaway/delivery và kênh nhận | Trang chủ, Visit, JSON-LD, GBP |
| 4 | Xác nhận H/I (Schalenfrüchte), sulfite (12), các món thiếu mã allergen, cross-contamination | Menu, Allergene |
| 5 | Duyệt bản dịch EN/VI (đặc biệt VI) | Toàn site |
| 6 | Ảnh thật (món/không gian/đội ngũ) hoặc chấp thuận ảnh stock có nhãn “Symbolbild” | Home, menu, OG |
| 7 | Hộp thư nhận reservation, thời gian phản hồi, số khách tối đa, chính sách hủy | Form, email, Datenschutz |
| 8 | Ai đứng tên GitHub, DigitalOcean, Resend, Cloudflare, Google Business Profile/Search Console | Access + vận hành |
| 9 | Ngày launch dự kiến | Lịch GBP/verification |

## 3. Access cần có

- GitHub repo `gallgall/restaurent` + quyền tạo Environment/Secrets.
- DigitalOcean project (Frankfurt `fra1`) + SSH key.
- Cloudflare DNS cho domain.
- Resend account + domain đã verify SPF/DKIM.
- Email doanh nghiệp nhận reservation.
- Google Business Profile/Search Console (làm sau khi có website; verification có thể mất vài ngày).

## 4. Hạ tầng droplet (một lần)

Tham chiếu D-028: DigitalOcean Basic $4, Frankfurt, Ubuntu LTS, swap 1 GB.

```bash
# trên droplet, với quyền root
adduser --system --group --home /srv/3s-sushi --shell /usr/sbin/nologin 3s-sushi
install -d -o 3s-sushi -g 3s-sushi /srv/3s-sushi/releases
adduser --disabled-password --gecos "" deploy

apt update
apt install -y curl ca-certificates ufw
# Cài Node.js 22 và Caddy 2 theo hướng dẫn chính thức của NodeSource/Caddy.
node --version

fallocate -l 1G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab

ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

install -m 0755 deploy/remote-deploy.sh /usr/local/bin/3s-sushi-deploy
echo 'deploy ALL=(root) NOPASSWD: /usr/local/bin/3s-sushi-deploy' \
  > /etc/sudoers.d/3s-sushi-deploy
chmod 0440 /etc/sudoers.d/3s-sushi-deploy
```

### Caddy

```bash
install -d -m 0755 /etc/caddy /var/log/caddy
cp deploy/Caddyfile /etc/caddy/Caddyfile
cat > /etc/caddy/3s-sushi.env <<'EOF'
DOMAIN=<domain>
ACME_EMAIL=<email>
EOF
chmod 600 /etc/caddy/3s-sushi.env

install -d /etc/systemd/system/caddy.service.d
cat > /etc/systemd/system/caddy.service.d/env.conf <<'EOF'
[Service]
EnvironmentFile=/etc/caddy/3s-sushi.env
EOF
systemctl daemon-reload
systemctl enable --now caddy
```

Lần đầu cấp certificate: để DNS **DNS-only** (Cloudflare proxy tắt), chạy Caddy, kiểm tra HTTPS, sau đó bật proxy. Nếu bật proxy trước, HTTP-01 có thể thất bại.

### Node app

```bash
cp deploy/3s-sushi.service /etc/systemd/system/3s-sushi.service
cp deploy/3s-sushi.env.example /etc/3s-sushi.env
chmod 600 /etc/3s-sushi.env
# điền domain + Resend thật vào /etc/3s-sushi.env
systemctl daemon-reload
systemctl enable 3s-sushi
```

Chưa start service trước lần deploy đầu vì `/srv/3s-sushi/current` chưa tồn tại.

**Quan trọng:** `NEXT_PUBLIC_SITE_URL` phải có trong `/etc/3s-sushi.env` lúc runtime, không chỉ lúc build. Nếu thiếu, standalone server có thể redirect-loop `/` → `/` (đã gặp khi test release archive).

## 5. GitHub cấu hình

**Owner preview (đang dùng):** xem danh sách secret đầy đủ trong [`docs/preview-cicd.md`](preview-cicd.md). Workflow tự chạy khi push `main` và có thể chạy tay; không cần `.env.local` hay thao tác local.

Các mục dưới đây là cấu hình **production** tương lai, chưa dùng cho preview:

- Repository variable `NEXT_PUBLIC_SITE_URL=https://<domain>`.
- Environment `production` secrets: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_PORT`, `DEPLOY_SSH_KEY`.
- Production workflow sẽ dùng Caddyfile production (không basic auth), build với domain thật và chạy sau khi `pnpm launch:check` PASS.

## 6. Trình tự launch production

1. Chủ quán điền mục 2; cập nhật `src/components/legal/copy.ts`, `src/content/site.ts`, `docs/content-todo.md`.
2. Cập nhật ảnh/VI xong; chạy `pnpm verify && pnpm test:e2e`.
3. Tạo `.env.local` production tạm (không commit), chạy `pnpm launch:check` → PASS.
4. Setup droplet + Caddy + systemd production (mục 4) khi chuyển khỏi preview.
5. Cấu hình GitHub production (mục 5), chạy workflow production (chưa tạo; sẽ tách khỏi preview).
6. Kiểm tra:

```bash
curl -I https://<domain>
curl -fsS https://<domain>/robots.txt
curl -fsS https://<domain>/sitemap.xml | head
curl -fsS https://<domain>/en/menu >/dev/null
curl -fsS https://<domain>/vi/thuc-don >/dev/null
```

7. Gửi một reservation thật, xác nhận email đến hộp thư; kiểm tra success/error UI.
8. Cloudflare Web Analytics (cookieless), UptimeRobot, Search Console; GBP verification.
9. Ghi ngày launch + URL vào `docs/qa/phase-1-report.md` và dashboard.

## 7. Rollback

```bash
cd /srv/3s-sushi
ls -1dt releases/*
ln -sfn /srv/3s-sushi/releases/<previous-sha> current
systemctl restart 3s-sushi
curl -fsS http://127.0.0.1:3000/ >/dev/null
```

Nếu lỗi do env/Resend, sửa `/etc/3s-sushi.env` rồi restart; không cần rollback code.

## 8. Sau launch

- Theo dõi uptime/error 24–48h đầu.
- Kiểm tra reservation inbox mỗi ngày; trả lời trong thời gian đã cam kết.
- Thay ảnh stock/“Symbolbild” bằng ảnh thật khi có.
- Rà allergen H/I + sulfite và các món “auf Anfrage” trước khi mở online ordering.
- Không thêm Google Analytics/cookie tracking nếu chưa có consent.

## 9. Preview cho owner review (CI/CD)

Khi chủ quán muốn xem bản hiện tại trước khi có đủ mục 2:

- Workflow `.github/workflows/deploy.yml` tự deploy khi push `main`; hướng dẫn secret: [`docs/preview-cicd.md`](preview-cicd.md).
- Dùng `deploy/Caddyfile.preview`: basic auth + `X-Robots-Tag: noindex`; workflow tự cài Caddy/Node và cấu hình.
- Domain preview có thể dùng `https://<droplet-ip>.sslip.io` để có HTTPS mà chưa cần domain thật; Caddy vẫn cấp certificate bình thường.
- Build với `NEXT_PUBLIC_SITE_URL=https://<droplet-ip>.sslip.io`; **không** dùng URL này cho launch thật, sau này phải rebuild với domain thật.
- Legal/giờ/allergen vẫn là placeholder và chỉ owner xem; không gửi link preview ra ngoài.
- Resend dùng key test và hộp thư test; kiểm tra form gửi thật một lần.
- Preview này không phải public launch và không được ghi vào Search Console/GBP.
