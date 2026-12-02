"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/*+<>";

// Letters resolve left to right like generated tokens (0.3s). A timer always restores the real word.
export function useDecode(text, duration = 300) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const guard = useRef(0);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    clearTimeout(guard.current);
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const fixed = Math.floor(p * text.length);
      let s = text.slice(0, fixed);
      for (let i = fixed; i < text.length; i++) {
        s += text[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    guard.current = setTimeout(() => setOut(text), duration + 120);
  };

  useEffect(() => () => {
    cancelAnimationFrame(raf.current);
    clearTimeout(guard.current);
  }, []);

  return [out, run];
}

export default function DecodeText({ text, className = "" }) {
  const [out, run] = useDecode(text);
  return (
    <span className={className} onMouseEnter={run} onFocus={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
