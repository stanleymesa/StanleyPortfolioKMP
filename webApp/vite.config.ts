import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

/** The address that search engines and link previews get. It follows the Firebase project in .firebaserc. */
const project = JSON.parse(readFileSync(new URL('.firebaserc', import.meta.url), 'utf8')).projects.default;
const siteUrl = `https://${project}.web.app`;

export default defineConfig({
  root: '.',
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) }],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: { port: 8080 },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
