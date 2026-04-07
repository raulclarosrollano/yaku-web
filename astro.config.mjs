// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.dev/config
// Note: update 'site' with the real domain before production deploy
export default defineConfig({
  site: 'https://yaku.netlify.app',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      // Include both language versions in the sitemap
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          en: 'en-US',
        },
      },
    })
  ]
});
