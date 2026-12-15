// Pós-processa o export web do Expo para virar PWA instalável (iPhone/Safari e Android/Chrome).
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2] || 'dist-web';
const indexPath = join(out, 'index.html');
if (!existsSync(indexPath)) { console.error(`index.html não encontrado em ${out}`); process.exit(1); }

mkdirSync(join(out, 'icons'), { recursive: true });
copyFileSync('assets/favicon.png', join(out, 'icons/icon-512.png'));
copyFileSync('assets/icon.png', join(out, 'icons/icon-1024.png'));
copyFileSync('assets/icon.png', join(out, 'icons/apple-touch-icon.png'));
copyFileSync('public/manifest.json', join(out, 'manifest.json'));

writeFileSync(join(out, 'sw.js'), `
const CACHE = 'anilivre-v2-scroll';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './manifest.json', './icons/icon-512.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./'))));
});
`);

let html = readFileSync(indexPath, 'utf8');
const head = `
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="description" content="Descubra animes, favorite e veja onde assistir legalmente." />
<meta name="theme-color" content="#090914" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta name="apple-mobile-web-app-title" content="AniLivre" />

<style id="anilivre-scroll-fix">
  html, body { height: 100%; height: 100dvh; margin: 0; }
  body { overflow: hidden; overscroll-behavior-y: none; touch-action: pan-y; -webkit-text-size-adjust: 100%; }
  #root { display: flex; flex: 1; height: 100%; height: 100dvh; min-height: 0; overflow: hidden; }
  /* RN Web ScrollView containers: allow vertical touch scrolling with momentum on iOS/Android */
  #root * { -webkit-overflow-scrolling: touch; }
</style>
<link rel="manifest" href="./manifest.json" />
<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />
<script>if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){});});}</script>
`;
if (!html.includes('apple-mobile-web-app-capable')) {
  html = html.replace(/<meta name="viewport"[^>]*>/, '').replace('</head>', `${head}</head>`);
  html = html.replace(/<html[^>]*>/, '<html lang="pt-BR">');
  if (!/<title>/.test(html)) html = html.replace('</head>', '<title>AniLivre</title></head>');
  writeFileSync(indexPath, html);
}
copyFileSync(indexPath, join(out, '404.html')); // SPA fallback no GitHub Pages
console.log(`PWA pronta em ${out}: manifest, ícones Apple, service worker e meta tags injetados.`);
