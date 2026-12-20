// SERVICE WORKER - YÊU TRỒNG CÂY (PWA OFFLINE-FIRST)
// An toàn cache: chỉ xử lý same-origin, không cache API cá nhân, tự dọn cache cũ khi nâng version.

const CACHE_VERSION = 'v2';
const SHELL_CACHE = `ytc-shell-${CACHE_VERSION}`;
const RUNTIME_CACHE = `ytc-runtime-${CACHE_VERSION}`;
const MAX_RUNTIME_ENTRIES = 120;

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/logo.jpg',
  '/manifest.json',
];

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      const toDelete = keys.slice(0, keys.length - maxItems);
      await Promise.all(toDelete.map((req) => cache.delete(req)));
    }
  } catch {
    // Ignore storage quota errors
  }
}

// 1. Cài đặt Service Worker và lưu cache nền tảng
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

// 2. Kích hoạt và dọn dẹp toàn bộ cache cũ
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== SHELL_CACHE && name !== RUNTIME_CACHE)
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// 3. Chiến lược fetch an toàn:
// - Bỏ qua cross-origin, non-GET, uploads và các API có dữ liệu riêng tư/mutating
// - /assets/* (có content hash): Cache First
// - Ảnh & file tĩnh khác không có hash: Stale-While-Revalidate (tránh kẹt ảnh cũ mãi mãi)
// - HTML navigation: Network First, fallback SHELL_CACHE
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  // Chỉ can thiệp request cùng origin (không cache GA4, Firebase, R2, fonts ngoài)
  if (url.origin !== self.location.origin) {
    return;
  }

  // Không bao giờ cache API (tránh lộ/cũ dữ liệu cá nhân: garden, admin, swap, clinic, upload)
  if (url.pathname.startsWith('/api/') || url.pathname === '/sw.js') {
    return;
  }

  // Bundled assets có hash trong /assets/: Cache First
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((cache) => {
              cache.put(req, copy).then(() => trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES));
            });
          }
          return res;
        });
      }),
    );
    return;
  }

  // Tài nguyên tĩnh không có hash (ảnh, manifest, icon, i18n JSON): Stale-While-Revalidate
  if (url.pathname.match(/\.(webp|jpg|jpeg|png|svg|woff2|json)$/i)) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              if (res && res.ok && res.type === 'basic') {
                cache.put(req, res.clone()).then(() => trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES));
              }
              return res;
            })
            .catch(() => cached);
          return cached || networkFetch;
        }),
      ),
    );
    return;
  }

  // Điều hướng HTML (SPA): Network First, fallback index.html offline
  if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match('/')),
        ),
    );
  }
});
