// UX Guidelines service worker: keeps pages readable without a connection.
// Every page opened is saved; Settings can save the rest (uxOffline in tokens.js,
// which writes to the same two caches). With a connection, pages always come from
// the server, so an edit shows at once.
const PAGES = 'ux-pages', FILES = 'ux-files';
const LIVE = /(^|\.)ux-guidelines\.com$/.test(self.location.hostname);
const WAIT = 4000;   // on a dying connection, fall back to the saved page after this

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// /index.html and / are one page, and nothing after ? changes a page
const pageKey = url => url.origin + url.pathname.replace(/\/index\.html$/, '/');
// /fr/tokens.css is /tokens.css, as .htaccess has it
const fileKey = url => url.origin + url.pathname.replace(/^\/(fr|de|sv|es|ja|zh|ko)\//, '/') + url.search;
const keep = (name, key, res) => caches.open(name).then(c => c.put(key, res)).catch(() => {});

const SORRY = {
  en: ['You are offline', 'This page has not been saved on this device. Pages you have opened before still work.', 'Home'],
  fr: ['Vous êtes hors ligne', 'Cette page n’a pas été enregistrée sur cet appareil. Les pages que vous avez déjà ouvertes restent lisibles.', 'Accueil'],
  de: ['Sie sind offline', 'Diese Seite wurde auf diesem Gerät nicht gespeichert. Bereits geöffnete Seiten können Sie weiterhin lesen.', 'Startseite'],
  sv: ['Du är offline', 'Den här sidan har inte sparats på enheten. Sidor som du har öppnat tidigare går fortfarande att läsa.', 'Start'],
  es: ['No tienes conexión', 'Esta página no se ha guardado en este dispositivo. Las páginas que ya has abierto siguen disponibles.', 'Inicio'],
  ja: ['オフラインです', 'このページは端末に保存されていません。以前に開いたページは引き続き読めます。', 'ホーム'],
  zh: ['您已离线', '此页面尚未保存到本设备。您以前打开过的页面仍可阅读。', '首页'],
  ko: ['오프라인 상태입니다', '이 페이지는 이 기기에 저장되어 있지 않습니다. 전에 열어 본 페이지는 계속 읽을 수 있습니다.', '홈']
};
const sorry = url => {
  const lang = (url.pathname.match(/^\/(fr|de|sv|es|ja|zh|ko)(?:\/|$)/) || [0, 'en'])[1];
  const [title, text, home] = SORRY[lang];
  const html = '<!DOCTYPE html><html lang="' + (lang === 'zh' ? 'zh-Hans' : lang) + '"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' + title + '</title>' +
    '<style>:root{color-scheme:light dark}body{font:17px/1.6 "Helvetica Neue",Helvetica,Arial,sans-serif;max-width:34em;margin:18vh auto 0;padding:0 24px}h1{font-size:32px;line-height:1.2;margin:0 0 12px}a{color:inherit}</style>' +
    '<main><h1>' + title + '</h1><p>' + text + '</p><p><a href="' + (lang === 'en' ? '/' : '/' + lang + '/') + '">' + home + '</a></p></main></html>';
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};

const openPage = async (e, url) => {
  const key = pageKey(url);
  const net = fetch(e.request).then(res => {
    if (res.ok && res.type === 'basic' && /text\/html/.test(res.headers.get('Content-Type') || '')) e.waitUntil(keep(PAGES, key, res.clone()));
    return res;
  });
  const saved = await caches.match(key, { cacheName: PAGES });
  if (!saved) return net.catch(() => sorry(url));
  net.catch(() => {});
  return Promise.race([net.catch(() => saved), new Promise(done => setTimeout(done, WAIT, saved))]);
};

const openFile = async (e, url) => {
  const key = fileKey(url), cache = await caches.open(FILES);
  const versioned = /[?&]v=\d/.test(url.search), picture = /\.(png|jpe?g|webp|svg)$/.test(url.pathname);
  // A versioned address never changes. A picture hardly does, so the saved one is
  // shown at once and a fresh copy is saved for next time.
  const hit = LIVE && (versioned || picture) ? await cache.match(key) : null;
  if (hit && versioned) return hit;
  if (hit) { e.waitUntil(fetch(e.request).then(r => (r.ok ? cache.put(key, r) : null)).catch(() => {})); return hit; }
  try {
    const res = await fetch(e.request);
    if (res.ok && res.type === 'basic') {
      const copy = res.clone();
      e.waitUntil((async () => {
        await cache.put(key, copy);
        if (!versioned) return;
        const old = (await cache.keys(key, { ignoreSearch: true })).filter(r => r.url !== key);
        await Promise.all(old.map(r => cache.delete(r)));
      })().catch(() => {}));
    }
    return res;
  } catch (err) {
    // a page saved before the last release may ask for the version before
    const saved = await cache.match(key, { ignoreSearch: true });
    if (saved) return saved;
    throw err;
  }
};

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || /^\/admin(\/|$)/.test(url.pathname)) return;
  if (e.request.mode === 'navigate') { if (/(\/|\.html)$/.test(url.pathname)) e.respondWith(openPage(e, url)); return; }
  if (/\/(tokens\.(css|js)|i18n\.js|search-index\.json|citations\.json|favicon\.svg|manifest\.webmanifest|images\/[^/]+)$/.test(url.pathname)) e.respondWith(openFile(e, url));
});
