#!/usr/bin/env bash
set -euo pipefail

REVISION="${1:?Usage: deploy-project.sh <git-sha>}"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR=/opt/chatapp/app

for path in \
    "$REPO_DIR/website" \
    "$REPO_DIR/pouta" \
    "$REPO_DIR/configs/snippets" \
    "$REPO_DIR/chatapp/scripts/deploy.sh"; do
    if [ ! -e "$path" ]; then
        echo "ERROR: required deployment input is missing: $path" >&2
        exit 1
    fi
done

if ! command -v rsync >/dev/null 2>&1; then
    echo "ERROR: rsync is required on the deployment host." >&2
    exit 1
fi

sudo -n -v
sudo install -d /var/www/lakurssi /var/www/pouta /etc/nginx/snippets

echo "=> Deploying static sites"
sudo rsync -a --delete \
    --exclude='/week2/templates/stats/' \
    --exclude='/week3/stats/' \
    --exclude='/week4/stats/' \
    "$REPO_DIR/website/" /var/www/lakurssi/
sudo rsync -a --delete "$REPO_DIR/pouta/" /var/www/pouta/

echo "==> Installing nginx snippets and operational scripts"
for config in "$REPO_DIR"/configs/snippets/*.conf; do
    [ -f "$config" ] || continue
    sudo install -m 0644 "$config" "/etc/nginx/snippets/${config##*/}"
done

for script in "$REPO_DIR"/scripts/*.sh; do
    [ -f "$script" ] || continue
    sudo install -m 0755 "$script" "/usr/local/bin/${script##*/}"
done

sudo nginx -t
sudo systemctl reload nginx

echo "=> Deploying chat application"
if [ ! -w "$APP_DIR" ]; then
    echo "ERROR: $APP_DIR is not writable by $(id -un); run server-setup.sh or fix ownership." >&2
    exit 1
fi
rsync -a --delete \
    --exclude='.env' \
    --exclude='REVISION' \
    --exclude='.venv' \
    --exclude='__pycache__' \
    "$REPO_DIR/chatapp/" "$APP_DIR/"
bash "$APP_DIR/scripts/deploy.sh" "$REVISION"

echo "==> Whole-project deployment complete: $REVISION"