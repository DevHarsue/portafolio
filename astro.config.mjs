// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio 100 % estático: Cloudflare Workers solo sirve los archivos de dist/.
export default defineConfig({
  // Dirección pública (se usa en el sitemap, el CV y al compartir el enlace). Cámbiala si compras un dominio.
  site: 'https://portafolio.harwing.workers.dev',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (url) => !url.endsWith('/og/'), i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } } })],
  devToolbar: { enabled: false },
});
