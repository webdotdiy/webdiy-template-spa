import path from 'node:path';
import { defineStaticConfig } from '@webdiy/starter-vite-preset/static';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/*
 * SPA template — frontend-only, deploys as Workers Static Assets (no
 * @cloudflare/vite-plugin).
 *
 * `defineStaticConfig` enforces the WebDIY preview-proxy invariants
 * (`server.allowedHosts: true` + `server.hmr: false`) and nothing else.
 * Do NOT swap this import for vite's own `defineConfig` and do NOT set
 * `server.allowedHosts` / `server.hmr` by hand — the preview would break.
 */
export default defineStaticConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
