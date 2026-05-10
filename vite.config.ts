import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/*
 * SPA template — frontend-only deploy as Workers Static Assets (no
 * @cloudflare/vite-plugin needed). Proxy-compat values are inlined
 * here because @webdiy/starter-vite-preset bundles the CF plugin we
 * don't want.
 *
 * Both `allowedHosts: true` and `hmr: false` are REQUIRED for the
 * WebDIY preview proxy. Do NOT change them.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    allowedHosts: true,
    hmr: false,
  },
});
