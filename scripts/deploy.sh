#!/usr/bin/env bash
set -Eeuo pipefail

APP_DIR="${APP_DIR:-/home/ubuntu/satyam}"
SHARED_DIR="${SHARED_DIR:-/home/ubuntu/satyam-shared}"
BACKUP_ROOT="${BACKUP_ROOT:-/home/ubuntu/backups}"
BRANCH="${DEPLOY_BRANCH:-main}"
PM2_APP="${PM2_APP:-server}"
LOCAL_HEALTH_URL="${LOCAL_HEALTH_URL:-http://127.0.0.1:3000/api/health}"
PUBLIC_URL="${PUBLIC_URL:-https://satyamgramasangham.org/}"
LOCK_FILE="/tmp/satyam-deploy.lock"

exec 9>"$LOCK_FILE"
if ! flock -n 9; then
  echo "[deploy] Another deployment is already running. Exiting." >&2
  exit 1
fi

cd "$APP_DIR"

PREV_COMMIT="$(git rev-parse HEAD)"
TS="$(date -u +%Y%m%dT%H%M%SZ)"
BACKUP_DIR="${BACKUP_ROOT}/predeploy-${TS}"
mkdir -p "$BACKUP_DIR" "$SHARED_DIR/uploads"

rollback() {
  local exit_code=$?
  echo "[deploy] ERROR (exit=${exit_code}). Rolling back to ${PREV_COMMIT}..." >&2
  git reset --hard "$PREV_COMMIT" >/dev/null 2>&1 || true
  if [ -f "$SHARED_DIR/data.json" ]; then
    echo "[deploy] Shared runtime data preserved at $SHARED_DIR/data.json"
  fi
  pm2 restart "$PM2_APP" --update-env >/dev/null 2>&1 || true
  pm2 save >/dev/null 2>&1 || true
  exit "$exit_code"
}
trap rollback ERR

echo "[deploy] Recording current commit: ${PREV_COMMIT}"
echo "$PREV_COMMIT" > "$BACKUP_DIR/prev_commit.txt"

echo "[deploy] Creating pre-deployment backup at ${BACKUP_DIR}"
if [ -f "$SHARED_DIR/data.json" ]; then
  cp "$SHARED_DIR/data.json" "$BACKUP_DIR/data.json"
elif [ -f "$APP_DIR/server/data.json" ]; then
  cp "$APP_DIR/server/data.json" "$BACKUP_DIR/data.json"
fi
tar -czf "$BACKUP_DIR/uploads.tar.gz" -C "$SHARED_DIR" uploads 2>/dev/null || true
if [ -f "$SHARED_DIR/.env" ]; then
  cp "$SHARED_DIR/.env" "$BACKUP_DIR/.env"
fi

echo "[deploy] Fetching latest ${BRANCH} from origin..."
git fetch origin "$BRANCH"
NEW_COMMIT="$(git rev-parse "origin/${BRANCH}")"
echo "[deploy] Deploying commit: ${NEW_COMMIT}"

# Fast-forward / reset tracked source files only; never run git clean -fd against runtime data
git checkout "$BRANCH"
git reset --hard "origin/${BRANCH}"

echo "[deploy] Installing dependencies..."
npm ci --omit=dev

echo "[deploy] Running syntax checks..."
npm run check

# Load shared runtime environment for PM2 if present
if [ -f "$SHARED_DIR/.env" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$SHARED_DIR/.env"
  set +a
fi

echo "[deploy] Restarting PM2 process '${PM2_APP}'..."
if pm2 describe "$PM2_APP" >/dev/null 2>&1; then
  pm2 restart "$PM2_APP" --update-env
else
  pm2 start "$APP_DIR/server/server.js" --name "$PM2_APP" --cwd "$APP_DIR"
fi
pm2 save

echo "[deploy] Verifying local health check: ${LOCAL_HEALTH_URL}"
OK=0
for i in $(seq 1 15); do
  if curl -fsS --max-time 5 "$LOCAL_HEALTH_URL" | grep -q '"status":"ok"'; then
    OK=1
    break
  fi
  sleep 1
done
if [ "$OK" -ne 1 ]; then
  echo "[deploy] Local health check failed." >&2
  exit 1
fi

echo "[deploy] Verifying public HTTPS endpoint: ${PUBLIC_URL}"
HTTP_CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 --resolve satyamgramasangham.org:443:127.0.0.1 "$PUBLIC_URL")"
if [ "$HTTP_CODE" != "200" ]; then
  echo "[deploy] Public HTTPS check via local Nginx returned HTTP ${HTTP_CODE}." >&2
  exit 1
fi

trap - ERR
echo "[deploy] Deployment succeeded: ${PREV_COMMIT} -> ${NEW_COMMIT} (HTTPS=${HTTP_CODE})"
