// Entrance animations wait until nothing covers the page: not the first-visit intro,
// and not the curtain between pages. Calls cb once, returns a cancel function.
export function whenReady(cb) {
  if (typeof window === "undefined") return () => {};
  const html = document.documentElement;
  const busy = () => html.hasAttribute("data-intro") || html.hasAttribute("data-route-busy");
  if (!busy()) {
    cb();
    return () => {};
  }
  let done = false;
  const cleanup = () => {
    window.removeEventListener("intro:done", check);
    window.removeEventListener("route:revealed", check);
  };
  function check() {
    if (done || busy()) return;
    done = true;
    cleanup();
    cb();
  }
  window.addEventListener("intro:done", check);
  window.addEventListener("route:revealed", check);
  return () => {
    done = true;
    cleanup();
  };
}

// True when the head script decided motion is on (no reduced-motion preference).
export const motionOn = () =>
  typeof document !== "undefined" && document.documentElement.hasAttribute("data-motion");
