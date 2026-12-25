# Contributing

This repository uses a shared GitHub workflow so **Antigravity**, **ChatGPT Codex**, and local editors can collaborate safely without conflicts.

## Workflow

1. **Sync before starting:**
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a branch:**
   ```bash
   git checkout -b feat/short-description
   ```
   Use clear prefixes: `feat/`, `fix/`, `docs/`, `chore/`.
3. **Develop and verify locally:**
   ```bash
   npm run check
   npm run build
   npm run dev
   ```
   Test your changes in a browser at `http://localhost:3000`.
4. **Commit and push:**
   - Never commit `.env`, credentials, SSH keys, `node_modules/`, or `server/data.json`.
   - Keep `public/css/style.css` updated if you modify Tailwind classes or `public/css/input.css`.
   ```bash
   git add -p
   git commit -m "feat: concise description"
   git push -u origin feat/short-description
   ```
5. **Open a Pull Request into `main`:**
   - Ensure the `Syntax Check & CSS Build` GitHub Actions check passes.
   - Merge into `main` only after review/verification.
   - Never force-push or rewrite shared `main` history.

## Static Assets vs. User Uploads

- **Static assets** (logo, certificates, design images referenced directly in HTML/JS) belong in `public/images/` and are tracked in Git.
- **User-uploaded images** (uploaded through `/admin`) are stored outside Git in production (`/home/ubuntu/satyam-shared/uploads/`) and ignored locally via `.gitignore`.
