import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGhPages = process.env.DEPLOY_TARGET === 'gh-pages';

export default defineConfig({
  site: 'https://marcmachaalani.github.io',
  base: isGhPages ? '/Romi' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    layout: 'constrained',
  },
});
