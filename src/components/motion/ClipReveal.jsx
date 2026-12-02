"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motionOn, whenReady } from "./ready";

// The box wipes open from the bottom while its content settles from a slight zoom.
export default function ClipReveal({ className = "", children, delay = 0.3 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!motionOn()) return;
    const el = ref.current;
    const inner = el.firstElementChild;
    gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(inner, { scale: 1.2 });
    return whenReady(() => {
      gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", delay });
      gsap.to(inner, { scale: 1, duration: 1.8, ease: "expo.out", delay });
    });
  }, [delay]);
  return (
    <div ref={ref} className={className}>
      <div className="origin-bottom">{children}</div>
    </div>
  );
}
