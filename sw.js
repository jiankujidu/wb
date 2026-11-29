// WB Studio 已改为纯本地计算工具，不再使用 Service Worker 缓存。
// 此脚本仅用于清理历史遗留的旧缓存与注销自身，避免用户看到过期的界面。
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.map((name) => caches.delete(name))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => clients.forEach((client) => client.navigate(client.url)))
  );
});

self.addEventListener("fetch", () => {
  // 不拦截任何请求，全部交给网络，保证始终加载最新版。
});
