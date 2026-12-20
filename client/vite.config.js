import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // All API calls go to /api/... and are forwarded to NestJS
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
