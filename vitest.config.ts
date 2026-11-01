import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

// The React Router plugin is deliberately absent: it takes over the module
// graph for routing, which the component tests neither need nor want.
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['app/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      include: ['app/**/*.{ts,tsx}'],
      exclude: ['app/paraglide/**', 'app/**/*.{test,spec}.{ts,tsx}'],
    },
  },
});
