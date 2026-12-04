# Deploy production – 3S Sushi (3ssushi.de)

> Preview IP đã được gỡ khỏi repo. Deploy production dùng workflow
> `.github/workflows/deploy-production.yml`, chạy **tay** từ GitHub Actions.
> Không còn workflow tự deploy khi push `main`.

Mục tiêu sau khi làm xong:

- `https://3ssushi.de` phục vụ bản production.
- Caddy tự xin và gia hạn chứng chỉ HTTPS.
- App Next.js chạy nội bộ ở `[::1]:3000`; Caddy reverse proxy.
- Không còn cấu hình preview trong repo hoặc trên droplet.

---

## 1. Điều kiện bắt buộc

- [x] Domain `3ssushi.de` đã add vào Cloudflare và zone đang **Active**.
- [x] Có IPv4 droplet và SSH root (hoặc user có sudo).
- [x] Resend đã verify domain `3ssushi.de` (SPF/DKIM).
- [x] Legal copy và allergen không còn placeholder; giờ mở cửa đã chốt **11:00–21:00 hằng ngày**. Còn **Rechtsanwalt/Datenschutzberater** rà soát và bếp xác nhận allergen.
- [ ] `pnpm launch:check` chạy **PASS**.
- [ ] Có quyền admin repo GitHub để thêm Variables/Secrets.

Nếu `pnpm launch:check` còn fail, workflow production sẽ dừng ở bước
**Launch gate**. Đây là chủ ý: không public launch khi còn thiếu cấu hình,
legal review hoặc dữ liệu allergen.

Kiểm tra local:

```bash
cp .env.example .env.local
# điền NEXT_PUBLIC_SITE_URL, RESEND_API_KEY, RESERVATION_TO_EMAIL, RESERVATION_FROM_EMAIL
pnpm launch:check
```

Kết quả mong đợi:

```text
Launch check: PASS
```

---

## 2. Cloudflare DNS

### 2.1. Bản ghi website

Cloudflare → **DNS → Records**:

| Type | Name | Content | Proxy |
|---|---|---|---|
| A | `@` | `<droplet-ip>` | **DNS only** (mây xám) |
| CNAME | `www` | `@` | Để sau — xem mục 6.3 |

- Xoá A/AAAA cũ của `@` nếu còn trỏ hosting/parking.
- Không thêm record `www` nếu chưa xử lý redirect.
- Giữ nguyên MX/TXT/Resend; không đụng trong bước này.

### 2.2. Kiểm tra DNS

Chạy trên máy local:

```bash
dig NS 3ssushi.de @1.1.1.1
dig A 3ssushi.de @1.1.1.1
dig CAA 3ssushi.de @1.1.1.1
```

Kết quả mong đợi:

- `NS` → nameserver Cloudflare.
- `A` → đúng `<droplet-ip>`.
- `CAA` → rỗng, hoặc có `issue "letsencrypt.org"`.

Nếu máy Mac dùng Tailscale, `dig` có thể trả `status: REFUSED` với
`SERVER: 100.100.100.100`. Đó là Tailscale MagicDNS, không phải lỗi domain.
Dùng `@1.1.1.1` để kiểm tra. Muốn trình duyệt phân giải được, tạm tắt
**Use Tailscale DNS** trên macOS hoặc đổi system DNS sang `1.1.1.1`.

### 2.3. Resend

Nếu chưa thêm, vào Resend → Domains → `3ssushi.de` và thêm đúng các record
Resend cung cấp vào Cloudflare:

| Type | Name | Content |
|---|---|---|
| MX | `send` | `feedback-smtp.<region>.amazonses.com` priority 10 |
| TXT | `send` | `v=spf1 include:amazonses.com ~all` |
| TXT | `resend._domainkey` | khóa DKIM `p=...` |
| TXT | `_dmarc` | `v=DMARC1; p=none; ...` (khuyến nghị) |

Sau đó bấm **Verify** trong Resend.

### 2.4. Chưa bật proxy

Giữ A record ở **DNS only** cho tới khi workflow deploy thành công và Caddy
đã có chứng chỉ. Bật proxy trước có thể làm HTTP-01 thất bại.

---

## 3. GitHub Variables và Secrets

GitHub → **Settings → Secrets and variables → Actions**.

### Variables

| Variable | Giá trị |
|---|---|
| `DEPLOY_HOST` | IPv4 droplet, ví dụ `167.172.221.151` |
| `DEPLOY_USER` | `root` hoặc user có sudo |
| `PRODUCTION_DOMAIN` | `3ssushi.de` |
| `ACME_EMAIL` | email nhận thông báo Let's Encrypt |
| `RESERVATION_TO_EMAIL` | hộp thư nhận đơn đặt bàn |
| `RESERVATION_FROM_EMAIL` | `3S Sushi <reservierung@3ssushi.de>` |

### Secrets

| Secret | Bắt buộc | Giá trị |
|---|---|---|
| `DEPLOY_SSH_KEY` | Có | private key SSH |
| `DEPLOY_PORT` | Không | mặc định `22` |
| `RESEND_API_KEY` | Có | Resend API key production |

---

## 4. Chuẩn bị droplet

SSH vào droplet:

```bash
ssh root@<droplet-ip>
```

Mở port:

```bash
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw status verbose
```

Mở thêm 22/80/443 trên DigitalOcean Cloud Firewall nếu đang dùng.

Workflow production sẽ tự:

- cài Node.js 22 và Caddy nếu thiếu;
- tạo user `sushi` và `/srv/3s-sushi` nếu thiếu;
- ghi `/etc/caddy/Caddyfile`, `/etc/caddy/3s-sushi.env`;
- ghi `/etc/3s-sushi.env`, `/etc/systemd/system/3s-sushi.service`;
- xoá cấu hình preview cũ;
- deploy release, restart service và health check.

**Không cần** thao tác Caddy tay, và **không build trên droplet**.

Nếu muốn giữ bản preview cũ để tham khảo:

```bash
mkdir -p /root/3s-sushi-preview-backup
cp -a /etc/caddy/. /root/3s-sushi-preview-backup/
cp -a /etc/3s-sushi.env /root/3s-sushi-preview-backup/app.env
```

### 4.1. Gỡ preview ngay (tuỳ chọn)

Nếu muốn dừng preview trước khi chạy production:

```bash
systemctl disable --now caddy 3s-sushi
rm -f /etc/systemd/system/caddy.service.d/3s-sushi-preview.conf
rm -f /etc/caddy/3s-sushi-preview.env
systemctl daemon-reload
```

Workflow production sẽ `enable` và `restart` lại hai service. Nếu bỏ qua bước
này, lần deploy production đầu tiên vẫn tự thay Caddyfile và xoá file preview.

> Việc xoá `.github/workflows/deploy.yml` trong repo chỉ có hiệu lực trên
> GitHub sau khi commit/push. Nếu workflow preview cũ vẫn còn trên GitHub,
> hãy Disable nó cho tới khi push thay đổi.

---

## 5. Chạy deploy production

GitHub → **Actions → Deploy production → Run workflow → Run workflow**.

Workflow làm:

1. Chạy `pnpm launch:check`.
2. `pnpm verify` (typecheck, lint, 129 unit tests, build với domain).
3. Đóng gói standalone release.
4. Upload release + Caddyfile + service unit + env lên droplet.
5. Cài Caddy production, xoá preview config.
6. Kích hoạt release, restart `3s-sushi` và `caddy`.
7. Health check `https://3ssushi.de/`.

Lần đầu có thể mất 5–10 phút. Kết quả mong đợi: job xanh, release mới trong
`/srv/3s-sushi/releases/`.

Nếu fail, mở job **Deploy production to droplet** → xem step lỗi. Lỗi thường
gặp ở mục 10.

---

## 6. Chứng chỉ HTTPS và Cloudflare proxy

### 6.1. Kiểm tra origin trước khi bật proxy

```bash
curl -I --resolve 3ssushi.de:443:<droplet-ip> https://3ssushi.de
```

- `--resolve` ép domain trỏ thẳng IP droplet, bỏ qua DNS/Cloudflare.
- Phải thấy `HTTP/2 200` và chứng chỉ hợp lệ.

Xem log Caddy nếu lỗi:

```bash
journalctl -u caddy -n 100 --no-pager
```

### 6.2. Bật proxy

Khi origin HTTPS đã OK:

1. Cloudflare → DNS → chuyển A `@` sang **Proxied** (mây cam).
2. SSL/TLS → Overview → **Full (strict)**.
3. SSL/TLS → Edge Certificates → **Always Use HTTPS** On, min TLS 1.2.
4. Kiểm tra:
   ```bash
   curl -I https://3ssushi.de
   ```
   Phải thấy `server: cloudflare` và `cf-ray`.

### 6.3. `www` (tuỳ chọn)

Caddyfile production chỉ phục vụ `3ssushi.de`, chưa có `www`.

Nếu muốn `www` hoạt động, sau khi proxy đã bật:

1. Thêm CNAME `www → @`, Proxied.
2. Cloudflare → Rules → Redirect Rules: `www.3ssushi.de/*` → `https://3ssushi.de/$1` (301).

Không bật `www` Proxied trước khi có redirect, nếu không sẽ gặp 526/404.

### 6.4. HSTS

Caddyfile gửi HSTS `includeSubDomains` trong 1 năm. Chỉ mở site bằng trình
duyệt sau khi `curl` đã 200; đảm bảo mọi subdomain (kể cả `email.3ssushi.de`)
đều chạy HTTPS.

---

## 7. Kiểm tra sau deploy

```bash
curl -I https://3ssushi.de
curl -fsS https://3ssushi.de/robots.txt
curl -fsS https://3ssushi.de/sitemap.xml | head
curl -fsS https://3ssushi.de/en/menu >/dev/null
curl -fsS https://3ssushi.de/vi/thuc-don >/dev/null
curl -s https://3ssushi.de/ | grep -o 'rel="canonical"[^>]*'
```

Kiểm tra thêm:

- Gửi một reservation thật; email phải đến `RESERVATION_TO_EMAIL`.
- `journalctl -u 3s-sushi -n 50 --no-pager`.
- `journalctl -u caddy -n 50 --no-pager`.
- Bật Cloudflare Web Analytics; cập nhật Datenschutz nếu chưa.

Sau khi bật proxy, `dig A 3ssushi.de` sẽ trả IP Cloudflare — bình thường.
Muốn kiểm tra origin, dùng `curl --resolve` như mục 6.1.

---

## 8. Deploy bản cập nhật

Chạy lại workflow **Deploy production**. Mỗi lần deploy giữ 5 release gần
nhất trong `/srv/3s-sushi/releases/`.

Không còn cơ chế preview push-to-main. Push `main` chỉ chạy CI
(`.github/workflows/ci.yml`), không deploy.

---

## 9. Rollback

Rollback code về release trước:

```bash
ssh root@<droplet-ip>
ls -1dt /srv/3s-sushi/releases/*
ln -sfn /srv/3s-sushi/releases/<previous-sha> /srv/3s-sushi/current
systemctl restart 3s-sushi
curl -fsS http://127.0.0.1:3000/ >/dev/null
```

Nếu lỗi do env/Resend:

```bash
nano /etc/3s-sushi.env
systemctl restart 3s-sushi
```

Lưu ý: lần chạy workflow tiếp theo sẽ ghi đè `/etc/3s-sushi.env` bằng giá trị
trong GitHub Variables/Secrets. Sửa lâu dài phải sửa trên GitHub rồi chạy lại.

---

## 10. Lỗi thường gặp

| Triệu chứng | Nguyên nhân | Xử lý |
|---|---|---|
| Workflow fail ở **Launch gate** | Còn placeholder legal/giờ hoặc thiếu env | Điền dữ liệu, chạy `pnpm launch:check` local |
| `Missing GitHub variable/secret` | Chưa thêm biến | Thêm đúng tên ở mục 3 |
| `dig` trên Mac trả `REFUSED` | Tailscale MagicDNS `100.100.100.100` | Dùng `@1.1.1.1`; tắt Tailscale DNS khi test browser |
| Caddy không xin được cert | Proxy đang bật, port 80/443 đóng, DNS sai, CAA chặn | Để DNS only, mở port, kiểm tra CAA |
| Cloudflare 526 | Full (strict) nhưng origin cert không hợp lệ | Kiểm tra `curl --resolve`; xem log Caddy |
| Cloudflare 525 | TLS handshake origin lỗi | Kiểm tra Caddy/port 443 |
| 502 Bad Gateway | App Next.js không chạy | `systemctl status 3s-sushi`; `journalctl -u 3s-sushi` |
| Redirect loop | Cloudflare SSL đang **Flexible** | Đổi sang **Full (strict)** |
| `www` 404/526 | Chưa có redirect hoặc Caddy không phục vụ www | Làm mục 6.3 |
| App redirect loop `/ → /` | Thiếu `NEXT_PUBLIC_SITE_URL` lúc runtime | Kiểm tra `/etc/3s-sushi.env` |

---

## 11. Workflow ghi những gì lên droplet

| Đường dẫn | Nguồn |
|---|---|
| `/etc/caddy/Caddyfile` | `deploy/Caddyfile` |
| `/etc/caddy/3s-sushi.env` | `DOMAIN`, `ACME_EMAIL` từ GitHub Variables |
| `/etc/systemd/system/caddy.service.d/env.conf` | nạp env cho Caddy |
| `/etc/3s-sushi.env` | `NEXT_PUBLIC_SITE_URL`, Resend values |
| `/etc/systemd/system/3s-sushi.service` | `deploy/3s-sushi.service` |
| `/etc/logrotate.d/3s-sushi` | `deploy/logrotate-3s-sushi` (Server-Logfiles 30 Tage) |
| `/srv/3s-sushi/releases/<sha>` | release archive |
| `/srv/3s-sushi/current` | symlink tới release mới |

Các file preview cũ bị xoá tự động:

- `/etc/systemd/system/caddy.service.d/3s-sushi-preview.conf`
- `/etc/caddy/3s-sushi-preview.env`

---

## 12. Ghi chú

- `docs/progress/phase-1.html` là snapshot lịch sử của giai đoạn preview;
  không phản ánh trạng thái production.
- Workflow production là **manual dispatch** để tránh deploy public ngoài ý muốn.
- Muốn tự deploy khi push `main`, thêm trigger `push` vào workflow sau khi
  production đã ổn định.
