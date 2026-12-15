## Proyecto

Portafolio personal tipo CV de Harwing Martínez. Astro 7 estático + Cloudflare Workers (static assets).
Textos y comentarios en español.

- Todo el contenido (ES/EN) está en `src/data/perfil.ts`. Las páginas y el CV se generan desde ahí.
- `npm run dev` → http://localhost:4321 (inglés en /en/, CV imprimible en /cv y /en/cv).
- `npm run recursos` regenera los PDF del CV (`public/harwing-martinez-cv*.pdf`) y la imagen para compartir (`public/og.png`, plantilla en `src/pages/og.astro`). Usa Edge/Chrome headless. Córrelo tras cambiar el contenido.
- `npm run deploy` compila y publica con Wrangler.
- Antes de terminar un cambio: `npm run check`.
