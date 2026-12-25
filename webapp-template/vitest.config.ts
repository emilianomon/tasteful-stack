import { fileURLToPath } from 'node:url';

import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  define: {
    'import.meta.env.VITE_ENVIRONMENT': JSON.stringify('local'),
    'import.meta.env.VITE_MAIN_SERVICE_URL': JSON.stringify('http://localhost:8080'),
  },
  plugins: [svelte()],
  resolve: {
    alias: {
      '@packages': fileURLToPath(new URL('./packages', import.meta.url)),
      '@self': fileURLToPath(new URL('./src', import.meta.url)),
    },
    conditions: ['browser'],
  },
  test: {
    environment: 'jsdom',
    passWithNoTests: true,
    setupFiles: ['./vitest.setup.ts'],
  },
});
