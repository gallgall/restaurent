# Owner Preview CI/CD

Mục tiêu: mỗi lần push `main`, GitHub Actions build và deploy bản preview lên DigitalOcean droplet để chủ quán review. Đây **không phải public launch**: preview có basic auth, `X-Robots-Tag: noindex`, legal/giờ/allergen vẫn là placeholder.

## Trigger

- Tự động: push lên `main`.
- Thủ công: Actions → **Deploy owner preview** → Run workflow.

Workflow: `.github/workflows/deploy.yml`.

## GitHub Secrets cần thêm

Vào **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Bắt buộc | Giá trị |
|---|---|---|
| `DEPLOY_HOST` | Có | IPv4 public hoặc hostname của droplet |
| `DEPLOY_USER` | Có | `root` (hoặc user có sudo NOPASSWD cho `bash`) |
| `DEPLOY_SSH_KEY` | Có | Private key dùng để SSH, dán nguyên nội dung |
| `DEPLOY_PORT` | Không | Mặc định `22` |
| `RESEND_API_KEY` | Có | Resend API key test |
| `RESERVATION_TO_EMAIL` | Có | Hộp thư cá nhân/tạm thời để test |
| `RESERVATION_FROM_EMAIL` | Có | Sender đã verify với Resend; có thể dùng `3S Sushi <...>` |
| `PREVIEW_BASIC_AUTH_USER` | Không | Mặc định `owner` |
| `PREVIEW_BASIC_AUTH_PASSWORD` | Có | Mật khẩu review; workflow tự hash bcrypt |
| `ACME_EMAIL` | Có | Email cho Let's Encrypt |
| `PREVIEW_URL` | Không | Ví dụ `https://1.2.3.4.sslip.io`; nếu bỏ trống, workflow tự dùng `https://<DEPLOY_HOST>.sslip.io` khi host là IPv4 |

`PREVIEW_URL`/`DEPLOY_HOST` phải trỏ về droplet. Nếu dùng `sslip.io`, DNS công khai tự resolve; không cần Cloudflare.

## Yêu cầu trên droplet

- Ubuntu LTS, SSH root (hoặc sudo) bằng key trong `DEPLOY_SSH_KEY`.
- Mở port **22, 80, 443** trên firewall DigitalOcean/UFW.
- Không có service nào đang chiếm port 80/443 hoặc `3000`.
- Droplet có thể là máy mới; workflow tự cài Node.js 22, Caddy, tạo user `3s-sushi`, systemd service và thư mục `/srv/3s-sushi`.

## Workflow làm gì

1. Build job: cài dependencies, chạy `pnpm verify` với `NEXT_PUBLIC_SITE_URL` của preview, đóng gói standalone release.
2. Deploy job: tạo `/etc/3s-sushi.env` từ GitHub Secrets, hash mật khẩu basic auth, upload release + Caddy/systemd config.
3. Trên droplet: cài package còn thiếu, deploy release vào `/srv/3s-sushi/releases/<sha>`, symlink `current`, restart `3s-sushi` và Caddy.
4. Health check `https://<preview-host>/` bằng basic auth; workflow fail nếu không qua.

## Sau khi chạy

- URL: `PREVIEW_URL` hoặc `https://<DEPLOY_HOST>.sslip.io`.
- User: `PREVIEW_BASIC_AUTH_USER` hoặc `owner`.
- Password: `PREVIEW_BASIC_AUTH_PASSWORD`.
- Kiểm tra form reservation một lần; email phải đến `RESERVATION_TO_EMAIL`.
- Không gửi link preview ra ngoài, không thêm vào Search Console/Google Business Profile.

## Cập nhật / rollback

- Đổi mật khẩu: sửa secret `PREVIEW_BASIC_AUTH_PASSWORD`, chạy lại workflow.
- Rollback code: sửa workflow hoặc SSH vào droplet:
  ```bash
  ls -1dt /srv/3s-sushi/releases/*
  ln -sfn /srv/3s-sushi/releases/<previous-sha> /srv/3s-sushi/current
  systemctl restart 3s-sushi
  ```
- Dừng preview: tắt workflow, hoặc `systemctl disable --now caddy 3s-sushi`.

## Chuyển sang production sau này

Khi có domain + legal data:

1. Đổi `PREVIEW_URL`/`NEXT_PUBLIC_SITE_URL` sang domain thật.
2. Thay `deploy/Caddyfile.preview` bằng `deploy/Caddyfile` production (bỏ basic auth, bỏ `X-Robots-Tag`).
3. Cập nhật legal copy/giờ/allergen, chạy `pnpm launch:check` → PASS.
4. Bật Cloudflare proxy/analytics và GBP theo `docs/launch-runbook.md`.
