# Owner Preview CI/CD

Mục tiêu: mỗi lần push `main`, GitHub Actions build và deploy bản preview lên DigitalOcean droplet để chủ quán review. Preview chạy bằng **IP, HTTP**, không basic auth, không noindex; đây **không phải public launch** và vẫn dùng legal/giờ/allergen placeholder.

## Trigger

- Tự động: push lên `main`.
- Thủ công: Actions → **Deploy owner preview** → Run workflow.

Workflow: `.github/workflows/deploy.yml`.

## GitHub Variables cần thêm

Vào **Settings → Secrets and variables → Actions → tab Variables → New repository variable**:

| Variable | Bắt buộc | Giá trị |
|---|---|---|
| `DEPLOY_HOST` | Có | IPv4 public của droplet, ví dụ `164.90.1.2` |
| `DEPLOY_USER` | Có | `root` (hoặc user có sudo NOPASSWD cho `bash`) |
| `RESERVATION_TO_EMAIL` | Có | Hộp thư cá nhân/tạm thời để test |
| `RESERVATION_FROM_EMAIL` | Có | Sender đã verify với Resend; có thể dùng `3S Sushi <...>` |

## GitHub Secrets cần thêm

Vào **Settings → Secrets and variables → Actions → tab Secrets → New repository secret**:

| Secret | Bắt buộc | Giá trị |
|---|---|---|
| `DEPLOY_SSH_KEY` | Có | Private key dùng để SSH, dán nguyên nội dung |
| `DEPLOY_PORT` | Không | Mặc định `22` |
| `RESEND_API_KEY` | Có | Resend API key test |

Không cần `ACME_EMAIL`, `PREVIEW_URL` hay mật khẩu basic auth. Preview URL được tạo trực tiếp từ `DEPLOY_HOST`: `http://<DEPLOY_HOST>`.

## Yêu cầu trên droplet

- Ubuntu LTS, SSH root (hoặc sudo) bằng key trong `DEPLOY_SSH_KEY`.
- Mở port **22 và 80** trên firewall DigitalOcean/UFW. Không cần 443 cho preview HTTP.
- Không có service nào đang chiếm port 80 hoặc `3000`.
- Droplet có thể là máy mới; workflow tự cài Node.js 22, Caddy, tạo user `sushi`, systemd service và thư mục `/srv/3s-sushi`.

## Workflow làm gì

1. Build job: cài dependencies, chạy `pnpm verify` với `NEXT_PUBLIC_SITE_URL=http://<DEPLOY_HOST>`, đóng gói standalone release.
2. Deploy job: tạo `/etc/3s-sushi.env` từ GitHub Variables và Secrets, upload release + Caddy/systemd config.
3. Trên droplet: cài package còn thiếu, deploy release vào `/srv/3s-sushi/releases/<sha>`, symlink `current`, restart `3s-sushi` và Caddy.
4. Health check `http://<DEPLOY_HOST>/`; workflow fail nếu không qua.

App chạy nội bộ bằng `HOSTNAME=localhost` (IPv6 `::1`), Caddy proxy tới `[::1]:3000`; không mở port 3000 ra ngoài.

## Sau khi chạy

- URL: `http://<DEPLOY_HOST>`.
- Không có username/password. Bất kỳ ai biết IP đều xem được; chỉ chia sẻ với owner.
- Không có `noindex`; không gửi link/không thêm vào Search Console/GBP.
- Kiểm tra form reservation một lần; email phải đến `RESERVATION_TO_EMAIL`.
- Legal/giờ/allergen vẫn là placeholder.

## Cập nhật / rollback

- Push `main` để deploy bản mới.
- Rollback code trên droplet:
  ```bash
  ls -1dt /srv/3s-sushi/releases/*
  ln -sfn /srv/3s-sushi/releases/<previous-sha> /srv/3s-sushi/current
  systemctl restart 3s-sushi
  ```
- Dừng preview: tắt workflow, hoặc `systemctl disable --now caddy 3s-sushi`.

## Chuyển sang production sau này

Khi có domain + legal data:

1. Build với domain thật thay vì IP.
2. Thay `deploy/Caddyfile.preview` bằng `deploy/Caddyfile` production (HTTPS, không basic auth).
3. Cập nhật legal copy/giờ/allergen, chạy `pnpm launch:check` → PASS.
4. Bật Cloudflare proxy/analytics và GBP theo `docs/launch-runbook.md`.
