"use client";

import { useSyncExternalStore } from "react";

// Reads a media query without a setState-in-effect round trip. `server` is the value used during SSR.
export function useMedia(query, server = false) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => server
  );
}

let webgl;
const noop = () => () => {};
export function useWebGL() {
  return useSyncExternalStore(
    noop,
    () => {
      if (webgl === undefined) {
        try {
          const c = document.createElement("canvas");
          webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
        } catch {
          webgl = false;
        }
      }
      return webgl;
    },
    () => false
  );
}
