import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  preview: {
    port: process.env.PORT || 8080,
    host: '0.0.0.0',
    allowedHosts: ['hms-react-production.up.railway.app'],
  },
  server: {
    port: 3000,
  },
});