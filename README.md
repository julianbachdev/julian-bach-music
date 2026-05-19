# Julian Bach — Music Website

Artist website for [julianbach.com](https://julianbach.com), built with Vite, React, TypeScript, React Router, and Linaria.

## Setup

```bash
npm install
cp .env.example .env   # if .env does not exist
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |

## Pages

- `/` — Home
- `/about` — About
- `/music` — Music / releases
- `/shows` — Upcoming and past shows
- `/contact` — Contact links

## Styling

Each component/page uses **Linaria**: JSX at the top of the file, CSS in a `css` block at the bottom. Global reset only in `src/index.css`.

## Supabase (public assets)

Public files are served from Supabase Storage. Set your project URL in `.env`:

```
VITE_SUPABASE_URL=https://xebxacwaneaynsbzacll.supabase.co
```

Use the helper in `src/lib/assets.ts`:

```ts
import { publicAsset } from './lib/assets'

<img src={publicAsset('your-bucket/path.jpg')} alt="..." />
```

Create a **public** bucket in the Supabase dashboard and upload images/audio there.

## Project structure

```
src/
├── components/   Layout, Nav
├── pages/        Home, About, Music, Shows, Contact
├── lib/          assets.ts (Supabase URL helper)
├── App.tsx       Router
└── index.css     Global reset
```
