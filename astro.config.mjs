// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio 100 % estático: Cloudflare Workers solo sirve los archivos de dist/.
export default defineConfig({
  // Cámbialo cuando tengas dominio propio (se usa en el sitemap y al compartir el enlace).
  site: 'https://harwing.dev',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (url) => !url.endsWith('/og/'), i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } } })],
  devToolbar: { enabled: false },
});
