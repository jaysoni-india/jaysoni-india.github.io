import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jaysoni.dev',
  base: '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
