/* Service worker: بيخلي الموقع يفتح من غير نت بعد أول زيارة. */
const CACHE = "bibo-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./js/app.js",
  "./js/data.js",
  "./js/store.js",
  "./js/speech.js",
  "./js/quiz.js",
  "./js/brand.js",
  "./js/bear.js",
  "./js/cups.js",
  "./assets/bear.webp",
  "./assets/bear-head.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* التنقل: الشبكة الأول، ولو مفيش نت نرجع الصفحة المحفوظة */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  if (url.origin === location.origin) {
    const isCode = /\.(js|css|webmanifest)$/.test(url.pathname);

    /* الكود: الشبكة الأول عشان أي تعديل يوصل على طول، والكاش لو مفيش نت */
    if (isCode) {
      event.respondWith(
        fetch(req).then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
          return res;
        }).catch(() => caches.match(req).then(hit => hit || caches.match(new URL(req.url).pathname)))
      );
      return;
    }

    /* الصور والأيقونات: الكاش الأول */
    event.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => hit))
    );
  }
});
