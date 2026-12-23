// SERVICE WORKER - YÊU TRỒNG CÂY (PWA OFFLINE-FIRST)
// An toàn cache: chỉ xử lý same-origin, không cache API cá nhân, tự dọn cache cũ khi nâng version.

const CACHE_VERSION = 'v3';
const SHELL_CACHE = `ytc-shell-${CACHE_VERSION}`;
const RUNTIME_CACHE = `ytc-runtime-${CACHE_VERSION}`;
const MAX_RUNTIME_ENTRIES = 120;

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/logo.jpg',
  '/manifest.json',
];

// Máy chủ có thể trả HTML (trang chủ, trang kiểm tra bot) với mã 200 cho một file JS/CSS/ảnh.
// Lưu nhầm bản đó sẽ làm trang hỏng ở mọi lần mở sau, nên chỉ lưu khi đúng loại nội dung.
function isCacheableAsset(res) {
  if (!res || !res.ok || res.type !== 'basic') return false;
  return !(res.headers.get('content-type') || '').includes('text/html');
}

// Chỉ lưu trang HTML thật của website (có khung ứng dụng), không lưu trang chặn/kiểm tra của máy chủ
async function isAppShell(res) {
  if (!res || !res.ok || res.type !== 'basic') return false;
  if (!(res.headers.get('content-type') || '').includes('text/html')) return false;
  return (await res.clone().text()).includes('id="root"');
}

async function precacheShell(cache) {
  await Promise.all(
    PRECACHE_URLS.map(async (path) => {
      try {
        const res = await fetch(path, { cache: 'no-cache' });
        const isPage = path === '/' || path.endsWith('.html');
        if (isPage ? await isAppShell(res) : isCacheableAsset(res)) await cache.put(path, res);
      } catch {
        // Thiếu một file không được chặn việc cập nhật Service Worker
      }
    }),
  );
}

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
      .then(precacheShell)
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
          if (isCacheableAsset(res)) {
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
              if (isCacheableAsset(res)) {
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
          // Mọi đường dẫn dùng chung một khung ứng dụng nên chỉ cần giữ bản mới nhất tại '/'
          const copy = res.clone();
          event.waitUntil(
            isAppShell(copy).then((ok) =>
              ok ? caches.open(SHELL_CACHE).then((cache) => cache.put('/', copy)) : undefined,
            ).catch(() => undefined),
          );
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match('/')).then((cached) => cached || Response.error()),
        ),
    );
  }
});
