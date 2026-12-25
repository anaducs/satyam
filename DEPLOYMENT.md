# Deployment Guide

Production runs at `https://satyamgramasangham.org/` on Oracle Cloud Ubuntu 22.04 LTS (`80.225.209.54`).

## Architecture

```text
Internet (80/443)
  -> Nginx (Certbot TLS; 80 redirects to 443)
    -> Express app (PM2 process: "server", port 3000)
      -> Code checkout: /home/ubuntu/satyam
      -> Shared runtime data: /home/ubuntu/satyam-shared/
           ├── .env       (PORT, ADMIN_USER, ADMIN_PASSWORD, DATA_FILE, UPLOADS_DIR)
           ├── data.json  (live JSON data edited via /admin)
           └── uploads/   (user-uploaded images served at /images/*)
```

## Automated Deployment (GitHub Actions)

Workflow: `.github/workflows/deploy.yml`

1. Pull requests and pushes to `main` run `npm ci`, `npm run check`, and `npm run build:css`.
2. On push to `main` (or manual `workflow_dispatch`), if the repository secrets below are set, GitHub Actions runs `/home/ubuntu/satyam/scripts/deploy.sh` over SSH:
   - `ORACLE_HOST` (`80.225.209.54`)
   - `ORACLE_USER` (`ubuntu`)
   - `ORACLE_SSH_KEY` (dedicated deployment private key; never commit it to Git)

## Manual Deployment

SSH into the Oracle Cloud server and run:

```bash
/home/ubuntu/satyam/scripts/deploy.sh
```

What `scripts/deploy.sh` does:
1. Acquires an exclusive lock (`/tmp/satyam-deploy.lock`) to prevent overlapping deploys.
2. Records the previous commit and backs up `data.json`, `uploads/`, and `.env` to `/home/ubuntu/backups/predeploy-<timestamp>/`.
3. Fetches and checks out `origin/main` without running destructive `git clean`.
4. Runs `npm ci --omit=dev` and `npm run check`.
5. Loads `/home/ubuntu/satyam-shared/.env` and restarts PM2 process `server` with `--update-env` (saving with `pm2 save`).
6. Verifies `http://127.0.0.1:3000/api/health` and local HTTPS via Nginx (`satyamgramasangham.org:443`).
7. Automatically rolls back to the previous commit and restarts PM2 if any step fails.

## Rollback Procedure

To roll back manually to a previous commit:

```bash
cd /home/ubuntu/satyam
git log -n 5 --oneline
git reset --hard <good-commit-sha>
npm ci --omit=dev
set -a && source /home/ubuntu/satyam-shared/.env && set +a
pm2 restart server --update-env
pm2 save
```

To restore runtime data from a backup:

```bash
cp /home/ubuntu/backups/<backup-folder>/data.json /home/ubuntu/satyam-shared/data.json
tar -xzf /home/ubuntu/backups/<backup-folder>/uploads.tar.gz -C /home/ubuntu/satyam-shared
```

## Persistence Services

- **PM2 auto-start:** `pm2-ubuntu.service` (enabled via systemd)
- **Firewall persistence:** `netfilter-persistent` (`/etc/iptables/rules.v4` allows TCP `22`, `80`, `443`)
- **SSL renewal:** `certbot.timer` (managed automatically by systemd)
