# Launch Runbook – 3S Sushi Phase 1

Cập nhật 2026-12-05. Trạng thái: **code và QA sẵn sàng; public launch đang bị chặn bởi dữ liệu chủ quán và access deploy**, không phải bởi code.

> **Production deploy:** `.github/workflows/deploy-production.yml` (chạy tay từ GitHub Actions) build và deploy bản production. Hướng dẫn từng bước: [`docs/production-deploy.md`](production-deploy.md).

## 1. Launch gate

Chạy trước mọi lần deploy:

```bash
pnpm launch:check
```

Gate hiện tại cố ý fail cho đến khi có đủ:

- `NEXT_PUBLIC_SITE_URL` là domain thật, `https://`.
- `RESEND_API_KEY`, `RESERVATION_TO_EMAIL`, `RESERVATION_FROM_EMAIL`.
- Không còn placeholder `[FEHLT]` / `[MISSING]` / `[THIẾU]` trong legal copy — đã hoàn tất ngày **05.12.2026**.
- Giờ mở cửa không còn “vorläufig / provisional / tạm thời” — đã chốt **11:00–21:00 hằng ngày**.

Output khi chưa có `.env.local` (2026-12-05):

```text
Launch check: BLOCKED (4)
- NEXT_PUBLIC_SITE_URL is not set.
- RESEND_API_KEY is not set.
- RESERVATION_TO_EMAIL is not set.
- RESERVATION_FROM_EMAIL is not set.
```

Lưu ý: legal copy không còn placeholder, nhưng vẫn cần **Rechtsanwalt/Datenschutzberater** rà soát trước public launch. Allergen mapping (H/I, sulfite, các món thiếu mã) vẫn cần bếp xác nhận.

## 2. Dữ liệu chủ quán phải cung cấp

Không tự bịa các thông tin này.

| # | Dữ liệu | Dùng cho |
|---|---|---|
| 1 | Tên pháp lý/Rechtsform, người đại diện, địa chỉ ladungsfähig, email doanh nghiệp, USt-IdNr./Handelsregister nếu có, số điện thoại được public | Impressum, Datenschutz, liên hệ |
| 2 | Domain + ai quản lý DNS/Cloudflare | Deploy, canonical, Resend |
| 3 | Giờ mở cửa **đã chốt 11:00–21:00 hằng ngày**; cần xác nhận ngày nghỉ/lễ; takeaway/delivery và kênh nhận | Trang chủ, Visit, JSON-LD, GBP |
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

> Phần này là tham khảo thủ công. Workflow production tự cài Node/Caddy, tạo user/dirs, ghi Caddyfile/env và deploy; bạn chỉ cần mở port. Làm tay chỉ khi không dùng được workflow.

Tham chiếu D-028: DigitalOcean Basic $4, Frankfurt, Ubuntu LTS, swap 1 GB.

```bash
# trên droplet, với quyền root
adduser --system --group --home /srv/3s-sushi --shell /usr/sbin/nologin sushi
install -d -o sushi -g sushi /srv/3s-sushi/releases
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

**Production (workflow hiện tại):** variables/secrets và quy trình đầy đủ tại [`docs/production-deploy.md`](production-deploy.md).

- Variables: `DEPLOY_HOST`, `DEPLOY_USER`, `PRODUCTION_DOMAIN`, `ACME_EMAIL`, `RESERVATION_TO_EMAIL`, `RESERVATION_FROM_EMAIL`.
- Secrets: `DEPLOY_SSH_KEY`, `DEPLOY_PORT` (tuỳ chọn), `RESEND_API_KEY`.
- Workflow `.github/workflows/deploy-production.yml` chạy tay, build với domain thật, cài Caddy production và chạy sau khi `pnpm launch:check` PASS.

## 6. Trình tự launch production

1. Chủ quán điền mục 2; cập nhật `src/components/legal/copy.ts`, `src/content/site.ts`, `docs/content-todo.md`.
2. Cập nhật ảnh/VI xong; chạy `pnpm verify && pnpm test:e2e`.
3. Tạo `.env.local` production tạm (không commit), chạy `pnpm launch:check` → PASS.
4. Mở port 22/80/443 trên droplet (workflow tự cài Node/Caddy và cấu hình production).
5. Chạy workflow **Deploy production** (mục 5); workflow chạy launch gate, build và deploy.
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

## 9. Deploy production (CI/CD)

- Workflow `.github/workflows/deploy-production.yml` chạy tay từ GitHub Actions.
- Build với `NEXT_PUBLIC_SITE_URL=https://<domain>`, cài Caddy production, deploy release và health check.
- Hướng dẫn từng bước: [`docs/production-deploy.md`](production-deploy.md).
- Không còn preview IP hay workflow deploy khi push `main`.
