import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from 'tailwindcss';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url));
// Builds the Academy block as one script + one stylesheet to inline into lfx-v12/index.html.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  define: { 'process.env.NODE_ENV': '"production"' },
  css: { postcss: { plugins: [tailwind(here + 'tailwind.config.cjs')] } },
  build: { assetsInlineLimit: 200000, outDir: here + 'dist', emptyOutDir: true, lib: { entry: here + 'main.tsx', formats: ['iife'], name: 'LfxAcademy', fileName: () => 'academy.js' } },
});
