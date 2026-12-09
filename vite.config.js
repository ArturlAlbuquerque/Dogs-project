import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import svgr from '@depup/vite-plugin-svgr';

export default defineConfig({
  base: '/Dogs-project/',
  plugins: [react(), svgr()],
});