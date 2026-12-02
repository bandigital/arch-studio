import { defineConfig } from 'vite';

// base './' lets the built site run from any sub-folder or static host.
export default defineConfig({
  base: './',
  // Vite entry is app.html; index.html at the repo root is the built single-file page served by GitHub Pages.
  appType: 'mpa',
  build: { rollupOptions: { input: 'app.html' }, target: 'es2020', chunkSizeWarningLimit: 900 },
});
