# webdiy-template-spa

Frontend-only React + Vite + Tailwind 4 + Radix Primitives, deployed to Cloudflare Workers Static Assets.

Use this template for calculators, animation demos, marketing pages, mini-games, 3D scenes, creative coding — anything that's purely frontend. If you need users / auth / persistence / server endpoints, scaffold from `webdiy-template-fullstack` instead.

## Stack

- **React 19** + `react-dom` + `react-router-dom`
- **Vite 6** with the `@tailwindcss/vite` plugin
- **Tailwind 4** — design tokens in `src/index.css` under `@theme`, no `tailwind.config.ts`
- **Radix Primitives** + `class-variance-authority` + `clsx` + `tailwind-merge`
- **`motion`** for animation (modern framer-motion successor)
- **`lucide-react`** for icons
- **`react-hook-form`** + **`zod`** for forms
- **5 base components** in [src/components/ui/](src/components/ui) — Button, Input, Card, Dialog, Dropdown

## Setup

```bash
npm install
npm run dev
```

The dev server boots Vite on the default port. WebDIY proxies it through your preview URL.

## Commands

```bash
npm run dev        # vite — local dev server
npm run build      # tsc -b && vite build → dist/
npm run preview    # vite preview — serve dist/ locally
npm run lint       # eslint
npm run deploy     # build + wrangler deploy
```

## Deployment

This template deploys as **Workers Static Assets** — no Worker code, just static files in `dist/`. The first deploy needs you to sign in:

```bash
npx wrangler login
```

Then either:

```bash
npm run deploy
```

or step-by-step:

```bash
npm run build
npx wrangler deploy
```

`not_found_handling = "single-page-application"` in [wrangler.toml](wrangler.toml) makes Workers serve `index.html` for any unmatched path — required for client-side routing via `react-router-dom`.

## Architecture

- [src/components/ui/](src/components/ui) — base UI primitives styled per project. Customise variants via `cva` rather than overriding inline.
- [src/features/](src/features) — organise app code by feature (e.g. `src/features/snake/{Snake.tsx, useGameLoop.ts}`).
- [src/hooks/](src/hooks) — shared React hooks.
- [src/lib/](src/lib) — pure utilities. `cn.ts` is the `clsx + tailwind-merge` helper.
- [src/index.css](src/index.css) — design tokens. Replace the placeholder OKLCH palette before building components.
- [vite.config.ts](vite.config.ts) — required `server.allowedHosts: true` + `server.hmr: false` for the preview proxy.
- [wrangler.toml](wrangler.toml) — CF Workers deploy config.

## Design tokens

The placeholder palette in `src/index.css` is intentionally generic. Replace it with a register-aligned palette before writing components — all 5 base components read from semantic tokens (`bg-primary`, `text-foreground`, `border-border`) so changing the tokens reskins the whole app.

Add new component variants by extending the `cva()` call in `src/components/ui/<name>.tsx`. Don't paper over with inline `className="bg-blue-600 ..."` at call sites.

## Adding specialised libraries

Install on demand — these are the well-trained, Workers-compatible choices:

- **3D / WebGL**: `three` + `@react-three/fiber` + `@react-three/drei`
- **2D / canvas / sprites**: native Canvas API; `pixi.js` for sprite-heavy
- **Charts**: `recharts` for standard, `visx` for custom
- **Drag-and-drop**: `@dnd-kit/core` + `@dnd-kit/sortable`
- **Audio**: `tone.js` for music / synthesis
- **Maps**: `maplibre-gl` (no token needed)
- **Rich text**: `tiptap`

```bash
npm install three @react-three/fiber @react-three/drei
```
