#!/usr/bin/env bash
# One-shot preview host setup + release activation. Run as root (or via sudo).
# The GitHub workflow copies this script and its inputs to /tmp first.
set -euo pipefail

SHA="${1:?release SHA is required}"
ARCHIVE="/tmp/3s-sushi-${SHA}.tar.gz"
BASE="/srv/3s-sushi"

if [[ "$EUID" -ne 0 ]]; then
  echo "This script must run as root (or via sudo)." >&2
  exit 1
fi

if [[ ! "$SHA" =~ ^[0-9a-f]{7,40}$ ]]; then
  echo "Invalid release SHA: $SHA" >&2
  exit 1
fi

for file in "$ARCHIVE" /tmp/runtime.env /tmp/preview-caddy.env \
  /tmp/3s-sushi.service /tmp/Caddyfile.preview; do
  if [[ ! -f "$file" ]]; then
    echo "Missing upload: $file" >&2
    exit 1
  fi
done

export DEBIAN_FRONTEND=noninteractive

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
if (( NODE_MAJOR < 22 )); then
  apt-get update -y
  apt-get install -y curl ca-certificates gnupg
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

if ! command -v caddy >/dev/null 2>&1; then
  apt-get update -y
  apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl gnupg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' \
    | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' \
    > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y
  apt-get install -y caddy
fi

if ! id -u 3s-sushi >/dev/null 2>&1; then
  adduser --system --group --home "$BASE" --shell /usr/sbin/nologin 3s-sushi
fi

install -d -o 3s-sushi -g 3s-sushi "$BASE" "$BASE/releases"

install -m 0644 /tmp/3s-sushi.service /etc/systemd/system/3s-sushi.service
install -m 0600 /tmp/runtime.env /etc/3s-sushi.env
install -d -m 0755 /etc/caddy
install -m 0644 /tmp/Caddyfile.preview /etc/caddy/Caddyfile
install -m 0600 /tmp/preview-caddy.env /etc/caddy/3s-sushi-preview.env
install -d -o caddy -g caddy -m 0755 /var/log/caddy
install -d /etc/systemd/system/caddy.service.d
cat > /etc/systemd/system/caddy.service.d/3s-sushi-preview.conf <<'EOF'
[Service]
EnvironmentFile=/etc/caddy/3s-sushi-preview.env
EOF

RELEASE="$BASE/releases/$SHA"
rm -rf "$RELEASE"
install -d -o 3s-sushi -g 3s-sushi "$RELEASE"
tar -xzf "$ARCHIVE" -C "$RELEASE"
chown -R 3s-sushi:3s-sushi "$RELEASE"
ln -sfn "$RELEASE" "$BASE/current"

systemctl daemon-reload
systemctl enable caddy 3s-sushi
systemctl restart 3s-sushi
systemctl restart caddy

for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -fsS --max-time 2 http://127.0.0.1:3000/ >/dev/null; then
    break
  fi
  sleep 1
done

if ! curl -fsS --max-time 2 http://127.0.0.1:3000/ >/dev/null; then
  echo "App health check failed." >&2
  journalctl -u 3s-sushi --no-pager -n 60 >&2 || true
  exit 1
fi

rm -f "$ARCHIVE" /tmp/runtime.env /tmp/preview-caddy.env \
  /tmp/3s-sushi.service /tmp/Caddyfile.preview /tmp/remote-preview-deploy.sh
ls -1dt "$BASE"/releases/* | tail -n +6 | xargs -r rm -rf

echo "Preview release $SHA is live."
