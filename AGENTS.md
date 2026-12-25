# AGENTS.md — AI Coding Agent Instructions

This repository hosts the **Satyam Grama Sangham** website (`anaducs/satyam`), collaboratively maintained by **Antigravity**, **ChatGPT Codex**, and human contributors.

## Architecture Overview

- **Runtime:** Node.js (`v24.16.0` in production; `>=20` supported) + Express 5 + Tailwind CSS 3
- **Backend:** `server/server.js` (serves `public/`, exposes `/api/health`, `/api/data`, `/api/newsletters`, protected `POST /api/data`, protected `POST /api/upload`, protected `/admin` & `/admin.html`)
- **Frontend:** Multi-page static HTML in `public/` with vanilla JS in `public/js/` and Tailwind CSS (`public/css/input.css` → `public/css/style.css`)
- **Production:** Oracle Cloud Ubuntu 22.04 LTS → Nginx (HTTPS via Certbot) → PM2 (`server`) on `127.0.0.1:3000`

## Key Directories

| Path | Purpose | Version-controlled? |
| --- | --- | --- |
| `server/server.js` | Express API and static server | Yes |
| `server/data.example.json` | Empty data schema template | Yes |
| `server/data.json` | Local runtime JSON data | **No** (gitignored) |
| `public/*.html` | Website pages | Yes |
| `public/js/` | Frontend JavaScript | Yes |
| `public/css/` | Tailwind input and compiled CSS | Yes |
| `public/images/` | Static site assets | Yes (uploads ignored via `public/images/[0-9]*-*`) |
| `assests/` | Original brand/source assets | Yes |
| `scripts/deploy.sh` | Production deployment script | Yes |

## Development, Build & Test Commands

```bash
npm install
npm run check       # Syntax check server & frontend JS
npm run build:css   # Rebuild minified Tailwind CSS
npm run dev         # Local dev server with auto-reload (http://localhost:3000)
```

Before opening a pull request, always run:

```bash
npm run check && npm run build
```

## Collaboration & Git Workflow

1. Always pull the latest `main` before starting new work: `git checkout main && git pull origin main`.
2. Work on a feature branch (e.g., `feat/...`, `fix/...`, `docs/...`) — **never force-push to `main`**.
3. Open a pull request into `main` so CI (`Syntax Check & CSS Build`) runs before merge.
4. Keep commits focused and avoid modifying unrelated files.

## Protected Runtime Data & Security Rules

- **Never** commit `.env`, API keys, passwords, SSH private keys (`*.key`, `*.pem`, `id_ed25519*`), `node_modules/`, backups, or logs.
- **Never** commit live `server/data.json` or runtime user-uploaded images (`public/images/[0-9]*-*`).
- **Never** hardcode credentials in `server/server.js` or frontend files. Admin auth uses `ADMIN_USER` and `ADMIN_PASSWORD` from environment variables.
- **Never** directly edit `/home/ubuntu/satyam-shared/data.json` or `/home/ubuntu/satyam-shared/uploads/` from feature branches or automated scripts.
- **Never** run destructive Git commands (`git clean -fd`, `git push --force`) on production.
- Distinguish static design assets (kept in `public/images/` and tracked in Git) from user-uploaded files (written to `UPLOADS_DIR` in production).

## Production Deployment

- Merging approved changes into `main` triggers `.github/workflows/deploy.yml` (runs checks, then invokes `/home/ubuntu/satyam/scripts/deploy.sh` when `ORACLE_*` secrets are configured).
- Manual deployment on the server: `/home/ubuntu/satyam/scripts/deploy.sh`.
- See [DEPLOYMENT.md](DEPLOYMENT.md) for backup and rollback procedures.
