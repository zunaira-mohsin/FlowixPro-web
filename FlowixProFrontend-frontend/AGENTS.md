# Flowix Pro Frontend

A React SPA built with Vite, TypeScript, TailwindCSS, and React Router.

## Tech Stack

- **PNPM**: Prefer pnpm
- **Frontend**: React 18 + React Router 6 (SPA) + TypeScript + Vite + TailwindCSS 3
- **Testing**: Vitest
- **UI**: Radix UI + TailwindCSS 3 + Lucide React icons

## Project Structure

```
client/                   # React SPA
├── pages/                # Route components (Index.tsx = home)
├── components/ui/        # UI component library
├── App.tsx               # App entry + routing
└── global.css            # Tailwind theme and global styles
```

## SPA Routing

Routes are defined in `client/App.tsx` using React Router 6. Page components live in `client/pages/`.

```typescript
import { BrowserRouter, Routes, Route } from "react-router-dom";

<Routes>
  <Route path="/" element={<Index />} />
  <Route path="*" element={<NotFound />} />
</Routes>;
```

### Styling

- **Primary**: TailwindCSS 3 utility classes
- **Theme**: `client/global.css`
- **UI components**: `client/components/ui/`
- **Utility**: `cn()` in `client/lib/utils.ts` (`clsx` + `tailwind-merge`)

Path alias: `@/*` → `client/*`

## Development Commands

```bash
pnpm dev         # Start dev server (http://localhost:8080)
pnpm build       # Production build → dist/spa
pnpm preview     # Preview production build locally
pnpm typecheck   # TypeScript validation
pnpm test        # Run Vitest tests
```

## Adding Features

### New page route

1. Create `client/pages/MyPage.tsx`
2. Add a route in `client/App.tsx`:

```typescript
<Route path="/my-page" element={<MyPage />} />
```

### New theme colors

Edit `client/global.css` and `tailwind.config.ts`.

## Production Deployment

- **Build**: `pnpm build` (output in `dist/spa`)
- Deploy `dist/spa` to any static host (Netlify, Vercel, etc.)
- SPA fallback: route all paths to `index.html`

## Architecture Notes

- Frontend-only; API calls go to external backends as needed
- TypeScript throughout the `client/` app
- Vite dev server with HMR on port 8080
