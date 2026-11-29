#!/usr/bin/env bash
# Runs on the droplet as root: installs one release and switches the symlink.
set -euo pipefail

SHA="${1:?release SHA is required}"
ARCHIVE="${2:?release archive is required}"
BASE="${3:-/srv/3s-sushi}"

if [[ ! "$SHA" =~ ^[0-9a-f]{7,40}$ ]]; then
  echo "Invalid release SHA" >&2
  exit 1
fi

if [[ "$ARCHIVE" != /tmp/3s-sushi-*.tar.gz || ! -f "$ARCHIVE" ]]; then
  echo "Unexpected release archive: $ARCHIVE" >&2
  exit 1
fi

RELEASE="$BASE/releases/$SHA"
if [[ -e "$RELEASE" ]]; then
  echo "Release already exists: $RELEASE" >&2
  exit 1
fi

install -d -o 3s-sushi -g 3s-sushi "$BASE/releases"
install -d -o 3s-sushi -g 3s-sushi "$RELEASE"
tar -xzf "$ARCHIVE" -C "$RELEASE"
chown -R 3s-sushi:3s-sushi "$RELEASE"

ln -sfn "$RELEASE" "$BASE/current"
systemctl restart 3s-sushi

for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -fsS --max-time 2 http://127.0.0.1:3000/ >/dev/null; then
    rm -f "$ARCHIVE"
    # Keep the current release plus four previous releases for rollback.
    ls -1dt "$BASE"/releases/* | tail -n +6 | xargs -r rm -rf
    echo "Deployed $SHA"
    exit 0
  fi
  sleep 1
done

echo "Health check failed for $SHA" >&2
exit 1
