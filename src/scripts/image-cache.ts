// Registers the static-asset cache worker in production only. The worker caches
// content-hashed files under /_astro/ (images, fonts, css, js) cache-first, so
// gallery pictures and the avatar load instantly on repeat visits and language
// switches. HTML is never cached, so deployments show up on the next navigation.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  const register = () => {
    const base = import.meta.env.BASE_URL;
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {});
  };
  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}
