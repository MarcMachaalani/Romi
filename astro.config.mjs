import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://romimachaalani.vercel.app';

export default defineConfig({
  site: vercelUrl,
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    layout: 'constrained',
  },
});
