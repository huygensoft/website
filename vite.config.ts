import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  publicDir: 'static',
  build: {
    outDir: 'public',
    emptyOutDir: true,
    sourcemap: false,
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5209',
        changeOrigin: true,
      },
      '/health': {
        target: 'http://localhost:5209',
        changeOrigin: true,
      },
    },
  },
});
