import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/AURA-FASHION/',
  server: {
    port: 5173,
  },
});
