# MEDICLOCK Deployment

## Option 1: Vercel (recommended)
1. Push this project to GitHub.
2. In Vercel, click **New Project** and import the repo.
3. Deploy (settings are auto-read from `vercel.json`).

## Option 2: Netlify
1. Push this project to GitHub.
2. In Netlify, click **Add new site** → **Import an existing project**.
3. Select the repo and deploy (settings are auto-read from `netlify.toml`).

## Notes
- This is an SPA (React Router), so route fallback to `index.html` is already configured.
- Build command: `npm run build`
- Output directory: `dist`
