import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

import { paraglideCompilerOptions } from './paraglide.config.mjs';

export default defineConfig({
  plugins: [
    tailwindcss(),
    paraglideVitePlugin(paraglideCompilerOptions),
    reactRouter(),
    tsconfigPaths(),
  ],
});
