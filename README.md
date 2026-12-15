# Portafolio de Harwing Martínez

Sitio tipo CV en Astro 7 (100 % estático), desplegado gratis en Cloudflare Workers: https://portafolio.harwing.workers.dev

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor local en http://localhost:4321 (`/en/` en inglés, `/cv` CV imprimible) |
| `npm run build` | Compila a `dist/` |
| `npm run recursos` | Regenera los PDF del CV y la imagen para compartir (`public/og.png`) |
| `npm run deploy` | Compila y publica con Wrangler (la primera vez pide `npx wrangler login`) |

**Contenido:** todo está en `src/data/perfil.ts`. Al cambiar algo del CV, corre `npm run recursos` para que el PDF descargable quede igual a la web.
