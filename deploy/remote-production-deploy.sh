#!/usr/bin/env bash
# One-shot production host setup + release activation. Run as root (or via sudo).
# The GitHub workflow copies this script, the release archive, and the rendered
# production configuration files to /tmp before running it.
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

for file in "$ARCHIVE" /tmp/runtime.env /tmp/caddy.env \
  /tmp/3s-sushi.service /tmp/Caddyfile /tmp/logrotate-3s-sushi \
  /tmp/remote-production-deploy.sh; do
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

if ! command -v logrotate >/dev/null 2>&1; then
  apt-get update -y
  apt-get install -y logrotate
fi

if ! id -u sushi >/dev/null 2>&1; then
  adduser --system --group --home "$BASE" --shell /usr/sbin/nologin sushi
fi

install -d -o sushi -g sushi "$BASE" "$BASE/releases"

# App runtime environment and service unit.
install -m 0600 /tmp/runtime.env /etc/3s-sushi.env
install -m 0644 /tmp/3s-sushi.service /etc/systemd/system/3s-sushi.service

# Production Caddy configuration.
install -d -m 0755 /etc/caddy
install -d -o caddy -g caddy -m 0755 /var/log/caddy
install -m 0644 /tmp/Caddyfile /etc/caddy/Caddyfile
install -m 0644 /tmp/logrotate-3s-sushi /etc/logrotate.d/3s-sushi
install -m 0600 /tmp/caddy.env /etc/caddy/3s-sushi.env
install -d /etc/systemd/system/caddy.service.d
cat > /etc/systemd/system/caddy.service.d/env.conf <<'EOF'
[Service]
EnvironmentFile=/etc/caddy/3s-sushi.env
EOF

# Validate the production Caddyfile with its environment before touching
# the running service.
(
  set -a
  . /etc/caddy/3s-sushi.env
  set +a
  caddy validate --config /etc/caddy/Caddyfile
)

# Remove the old owner-preview configuration if it is still present.
rm -f /etc/systemd/system/caddy.service.d/3s-sushi-preview.conf
rm -f /etc/caddy/3s-sushi-preview.env

RELEASE="$BASE/releases/$SHA"
rm -rf "$RELEASE"
install -d -o sushi -g sushi "$RELEASE"
tar -xzf "$ARCHIVE" -C "$RELEASE"
chown -R sushi:sushi "$RELEASE"
ln -sfn "$RELEASE" "$BASE/current"

systemctl daemon-reload
systemctl enable caddy 3s-sushi
systemctl restart 3s-sushi
systemctl restart caddy

for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -fsS --max-time 2 http://localhost:3000/ >/dev/null; then
    break
  fi
  sleep 1
done

if ! curl -fsS --max-time 2 http://localhost:3000/ >/dev/null; then
  echo "App health check failed." >&2
  journalctl -u 3s-sushi --no-pager -n 60 >&2 || true
  journalctl -u caddy --no-pager -n 60 >&2 || true
  exit 1
fi

rm -f "$ARCHIVE" /tmp/runtime.env /tmp/caddy.env \
  /tmp/3s-sushi.service /tmp/Caddyfile /tmp/logrotate-3s-sushi \
  /tmp/remote-production-deploy.sh
# Keep the current release plus four previous releases for rollback.
ls -1dt "$BASE"/releases/* | tail -n +6 | xargs -r rm -rf

echo "Production release $SHA is live."
