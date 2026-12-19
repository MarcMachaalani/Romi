import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGhPages = process.env.DEPLOY_TARGET === 'gh-pages';
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://romimachaalani.vercel.app';

export default defineConfig({
  site: isGhPages ? 'https://marcmachaalani.github.io' : vercelUrl,
  base: isGhPages ? '/Romi' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    layout: 'constrained',
  },
});
