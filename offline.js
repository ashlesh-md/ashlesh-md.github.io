// Newest version first; the last seen copy when the internet is slow or gone. Films and videos are never stored.
const STORE = "pages-1", basics = ["/", "/404.html", "/style.css", "/script.js", "/assets/Rubik-Bold.ttf"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(STORE).then(store => Promise.all(basics.map(page => store.add(page).catch(() => {}))))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(name => name !== STORE).map(name => caches.delete(name)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url); if (e.request.method !== "GET" || url.origin !== location.origin || /\/film\/(?!lite\/\w+_(000|058|089))|\.mp4$|old-flutter-app/.test(url.pathname)) return;
  e.respondWith((async () => {
    const store = await caches.open(STORE), fresh = fetch(e.request).then(answer => { if (answer.status === 200) { const copy = answer.clone(); e.waitUntil(store.put(e.request, copy).catch(() => {})); } return answer; }), old = await store.match(e.request, { ignoreSearch: true });
    if (!old) return fresh.catch(async () => e.request.mode === "navigate" ? await store.match("/") : Response.error());
    return Promise.race([fresh.catch(() => old), new Promise(go => setTimeout(() => go(old), 3500))]);
  })());
});
