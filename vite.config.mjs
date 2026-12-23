// Vite in place of Create React App (deprecated since February 2025). The build goes to build/, the webDir
// capacitor.config.ts names; paths are relative.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'build' },
  server: { port: 3000 },
});
