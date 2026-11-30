import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // the backend does not allow cross-origin requests, so the dev server
    // forwards the api requests to it
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
