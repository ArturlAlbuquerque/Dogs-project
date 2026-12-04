import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import svgr from '@depup/vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig({
  base: '/reactRouter-task/',
  plugins: [react(), svgr()],
});
