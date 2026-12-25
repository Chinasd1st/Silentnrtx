import Lenis from "lenis";
import "lenis/dist/lenis.css";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

// One instance for the lifetime of the tab: Astro's ClientRouter swaps the page
// without reloading, so the RAF loop and listeners keep running across routes.
if (!window.__lenis) {
  const lenis = new Lenis({
    autoRaf: true, // the only driver of lenis.raf
    duration: 1.1,
    // Md3 emphasized-decelerate: quick take-off, long soft landing.
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothKeyboard: true,
    syncTouch: false, // touch devices keep native momentum scrolling
    anchors: true,
    stopInertiaOnNavigate: true,
    respectReducedMotion: true,
  });
  window.__lenis = lenis;

  // ClientRouter sets the scroll position synchronously inside updateDOM, then
  // fires astro:after-swap in the same task. Reset right there so an in-flight
  // glide can't drag the freshly loaded page back, then measure the new page.
  document.addEventListener("astro:after-swap", () => {
    lenis.reset();
    lenis.resize();
  });

  // Back / forward: the router restores the saved position in the popstate task.
  window.addEventListener("popstate", () => {
    lenis.reset();
  });
}
