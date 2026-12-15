// Genera desde dist/, con Edge o Chrome en modo headless:
//  - los PDF del CV (public/harwing-martinez-cv*.pdf)
//  - la imagen para compartir en redes (public/og.png, 1200×630)
// Uso: npm run recursos  (compila, genera y vuelve a compilar para incluirlos).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { extname, join, resolve } from 'node:path';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';

const dist = resolve('dist');
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };

const navegadores = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const navegador = navegadores.find((n) => existsSync(n));
if (!navegador) throw new Error('No encontré Edge ni Chrome. Indica la ruta con CHROME_PATH.');
if (!existsSync(join(dist, 'cv/index.html'))) throw new Error('Falta dist/. Ejecuta primero: npm run build');

const servidor = createServer(async (req, res) => {
  let ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (ruta.endsWith('/')) ruta += 'index.html';
  try {
    const datos = await readFile(join(dist, ruta));
    res.writeHead(200, { 'content-type': tipos[extname(ruta)] ?? 'application/octet-stream' });
    res.end(datos);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => servidor.listen(0, ok));
const puerto = servidor.address().port;

// Perfil temporal: si el navegador ya está abierto, headless no se queda esperando.
const perfil = mkdtempSync(join(tmpdir(), 'cv-pdf-'));
for (const [pagina, archivo] of [
  ['/cv/', 'public/harwing-martinez-cv.pdf'],
  ['/en/cv/', 'public/harwing-martinez-cv-en.pdf'],
]) {
  // Asíncrono: así el servidor de arriba puede responder mientras el navegador imprime.
  await promisify(execFile)(navegador, [
    '--headless=new',
    '--disable-gpu',
    `--user-data-dir=${perfil}`,
    '--no-first-run',
    '--no-pdf-header-footer',
    '--virtual-time-budget=4000',
    `--print-to-pdf=${resolve(archivo)}`,
    `http://localhost:${puerto}${pagina}`,
  ], { timeout: 60_000 });
  console.log(`✓ ${archivo}`);
}
await promisify(execFile)(navegador, [
  '--headless=new',
  '--disable-gpu',
  `--user-data-dir=${perfil}`,
  '--no-first-run',
  '--hide-scrollbars',
  '--window-size=1200,630',
  '--virtual-time-budget=4000',
  `--screenshot=${resolve('public/og.png')}`,
  `http://localhost:${puerto}/og/`,
], { timeout: 60_000 });
console.log('✓ public/og.png');
servidor.close();
rmSync(perfil, { recursive: true, force: true });
