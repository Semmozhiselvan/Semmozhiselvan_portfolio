import { copyFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = dirname(fileURLToPath(import.meta.url));

/** Copies built index.html to 404.html so direct GitHub Pages route loads/refreshes resolve to the SPA. */
function githubPagesSpaFallback() {
  return {
    name: 'github-pages-spa-404',
    closeBundle() {
      const indexHtml = resolve(rootDir, 'dist', 'index.html');
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, resolve(rootDir, 'dist', '404.html'));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesSpaFallback()],
  base: '/Semmozhiselvan_portfolio/',
});
