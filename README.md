# Satyam Grama Sangham Website

Official website for **Satyam Grama Sangham** (`https://satyamgramasangham.org/`), built with **Node.js**, **Express**, and **Tailwind CSS**.

## Project Structure

- `server/server.js` — Express backend (static serving, JSON data API, protected admin uploads, `/api/health`)
- `server/data.example.json` — Empty schema template for runtime data (`server/data.json` is gitignored)
- `public/` — Frontend HTML pages, compiled CSS, client JS, and static images
  - `public/css/input.css` — Tailwind source CSS
  - `public/css/style.css` — Compiled Tailwind CSS output
  - `public/js/main.js` — Public site rendering and navigation
  - `public/js/admin.js` — Admin dashboard logic
  - `public/images/` — Static design assets (runtime uploads are stored separately in production)
- `assests/` — Original source brand/media assets
- `scripts/deploy.sh` — Locked, backup-backed, rollback-capable production deployment script
- `.github/workflows/deploy.yml` — Automated CI checks and Oracle Cloud deployment workflow

## Local Development

Requirements: **Node.js >= 20** (production runs **v24.16.0**).

```bash
npm install
cp .env.example .env
# Edit .env and set a local ADMIN_USER and ADMIN_PASSWORD
npm run dev
```

For Tailwind CSS edits, run in a second terminal:

```bash
npm run watch:css
```

Open `http://localhost:3000`.

### Common Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start production Express server |
| `npm run dev` | Start server with Node `--watch` reload |
| `npm run check` | Run syntax checks on server and client JS |
| `npm run build` | Build minified Tailwind CSS (`public/css/style.css`) |
| `npm run watch:css` | Watch and rebuild Tailwind CSS |

## Documentation

- [AGENTS.md](AGENTS.md) — Instructions for AI coding agents (Antigravity, ChatGPT Codex)
- [CONTRIBUTING.md](CONTRIBUTING.md) — Branching, PR, and collaboration workflow
- [DEPLOYMENT.md](DEPLOYMENT.md) — Production architecture, deployment, and rollback guide
