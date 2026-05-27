import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Number One Restaurant — Vite config.
// - React plugin handles JSX transform (automatic runtime, no `import React` needed in components).
// - We keep the public/ directory for img/ and fonts/, served from the site root.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true },
  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsInlineLimit: 0, // never inline images — keep them as cacheable files
  },
});
