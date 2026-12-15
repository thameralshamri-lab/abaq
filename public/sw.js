// عامل الخدمة لموقع عبير الشرق: يجعل الموقع قابلاً للتثبيت ويعرض الصفحات المحفوظة عند انقطاع الإنترنت.
// غيّر رقم الإصدار عند تعديل هذا الملف ليُحدَّث عند الزوار.
const VERSION = "v5";
const CACHE = `aroma-${VERSION}`;
const PRECACHE = ["/", "/products/", "/offline/", "/manifest.webmanifest", "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  // نتعامل فقط مع طلبات GET من موقعنا. روابط المتاجر الخارجية تمر كما هي.
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  // الصفحات: من الشبكة أولاً لتبقى المنتجات والروابط محدّثة، ثم المحفوظ، ثم صفحة «لا يوجد اتصال».
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match("/offline/"))),
    );
    return;
  }

  // الملفات الثابتة (الخطوط والأنماط والأيقونات): من المحفوظ أولاً لأنها لا تتغير.
  if (url.pathname.startsWith("/_astro/") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/fonts/") || url.pathname.startsWith("/images/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
            return res;
          }),
      ),
    );
  }
});
