"use client";

import { useEffect, useRef, useState } from "react";

// Keeps the native cursor. Adds a small label ("View", "Drag") that follows it over elements with data-cursor.
export default function Cursor() {
  const ref = useRef(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target.closest?.("[data-cursor]");
      setLabel(t ? t.getAttribute("data-cursor") : "");
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (ref.current) ref.current.style.transform = `translate3d(${cx + 16}px, ${cy + 16}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[80]">
      <span
        className={`block rounded-full bg-yellow px-3 py-1 font-mono text-12 font-medium uppercase tracking-wider text-ink transition-[opacity,scale] duration-200 ${
          label ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        {label || "·"}
      </span>
    </div>
  );
}
