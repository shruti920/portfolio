"use client";

import { useSyncExternalStore } from "react";

// True once the first-visit intro has finished (or straight away when there is no intro).
export default function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("intro:done", cb);
      return () => window.removeEventListener("intro:done", cb);
    },
    () => !document.documentElement.hasAttribute("data-intro"),
    () => false
  );
}
