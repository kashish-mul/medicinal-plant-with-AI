# Medicinal Plant AI

An educational botanical identification, curated 20-species ethnopharmacology knowledge base, and research-grounded assistant web application.

## Why GitHub Pages Shows a Blank Page Without a Build Step

GitHub Pages cannot run raw TypeScript/JSX (`src/main.tsx`) or Node.js servers directly from your repository root—it must serve the compiled Vite output (`dist/`).

This repository now includes:
- Relative asset paths (`base: './'`) so the built site loads cleanly at `https://<username>.github.io/<repo-name>/`.
- `.github/workflows/deploy.yml` to build and deploy `dist/` automatically.

### Publishing to GitHub Pages
1. Push all files (including `.github/workflows/deploy.yml`) to the `main` branch on GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (instead of "Deploy from a branch").
4. Wait ~1 minute for the **Deploy to GitHub Pages** workflow to finish, then open the published URL.

> **Static vs. Full-Stack Note:** GitHub Pages hosts static files only. The **Knowledge Base** (20 monographs), **Botanical Plates**, and **Personal Research Dashboard** work completely on GitHub Pages. Live **AI Specimen Identification** and the **AI Research Assistant** require running the Node.js backend (`npm start` with `GEMINI_API_KEY`) on a full-stack host such as Cloud Run, Render, or Railway.

## Running Locally (Full-Stack with AI)

```bash
npm install
GEMINI_API_KEY="your_api_key" npm run dev
```

Open `http://localhost:3000`.
