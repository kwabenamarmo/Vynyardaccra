# The Vynyard, Accra — Website

Marketing website for **The Vynyard, Accra** — "Residential Luxury. Total Autonomy."

## Tech Stack
- React 18 + TypeScript
- Vite 5 (build tooling)
- Tailwind CSS 3 + shadcn/ui components
- React Router, Framer Motion

## Getting Started
```bash
npm install      # or: bun install / pnpm install
npm run dev      # start the local dev server (http://localhost:8080)
npm run build    # production build to /dist
npm run preview  # preview the production build locally
```

No external accounts, API keys, or backend services are required — the build runs fully offline.

## Project Structure
```
/
├─ public/            # Static files served as-is (favicon, og-image)
├─ src/
│  ├─ assets/         # Local images (bundled by Vite)
│  ├─ components/     # Reusable UI + section components
│  ├─ pages/          # Route pages
│  ├─ App.tsx         # Routes
│  └─ main.tsx        # App entry
├─ index.html         # HTML entry / metadata
├─ tailwind.config.ts # Design tokens
└─ vite.config.ts     # Build config
```

## Assets
All images are stored locally in `src/assets/` and imported directly, so they
are bundled at build time. No CDN or remote asset host is required.

## License / Ownership
Owned and maintained by Marmo's Studios.
