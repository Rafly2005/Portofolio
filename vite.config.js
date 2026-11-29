import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path: '/Portofolio/' matches the GitHub repository name exactly.
// This ensures all asset paths resolve correctly on GitHub Pages at:
// https://rafly2005.github.io/Portofolio/
export default defineConfig({
  base: '/Portofolio/',
  plugins: [react()],
});
