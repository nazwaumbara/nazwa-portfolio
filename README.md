# Nazwa Umbara — Portfolio

Portfolio website built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the prompts (defaults work out of the box: framework = Vite, build command = `npm run build`, output dir = `dist`).

**Option B — Vercel dashboard**
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Vite — just click **Deploy**.

## Project structure

```
src/
  sections/      one component + CSS file per page section
  App.jsx        assembles all sections
  index.css      design tokens (colors, fonts)
```

## Editing content

Each section's data lives at the top of its `.jsx` file (e.g. `PROJECTS` array
in `Projects.jsx`, `EXPERIENCE` array in `Experience.jsx`). Edit those arrays
to update content without touching layout code.
