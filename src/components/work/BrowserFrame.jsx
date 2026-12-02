"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

// A browser window that tilts toward the cursor. When active and a full-page capture exists,
// the page scrolls inside the frame.
export default function BrowserFrame({ url, image, full, fullHeight, title, active, onActive }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * 10);
    rx.set(-y * 7);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    onActive?.(false);
  };

  // Frame is 16:10; the full capture is 1200 wide, so the visible share of it is (1200 * 10/16) / fullHeight.
  const travel = full ? (1 - (1200 * 0.625) / fullHeight) * 100 : 0;
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div style={{ perspective: 1400 }} onPointerMove={onMove} onPointerEnter={() => onActive?.(true)} onPointerLeave={onLeave}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="overflow-hidden rounded-[16px] border border-line-dark bg-[#1f1f1d] shadow-[0_32px_64px_-24px_rgba(0,0,0,0.6)]"
      >
        <div className="flex h-8 items-center gap-2 border-b border-line-dark px-4">
          <span className="h-2 w-2 rounded-full bg-[#3a3936]" />
          <span className="h-2 w-2 rounded-full bg-[#3a3936]" />
          <span className="h-2 w-2 rounded-full bg-[#3a3936]" />
          <span className="ml-2 truncate font-mono text-12 text-mute-dark">{host}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
          {full ? (
            <Image
              src={full}
              alt={`${title} home page`}
              width={1200}
              height={fullHeight}
              sizes="(min-width: 768px) 700px, 100vw"
              className="absolute inset-x-0 top-0 h-auto w-full will-change-transform"
              style={{
                transform: active && !reduce ? `translateY(-${travel}%)` : "translateY(0)",
                transition: `transform ${active ? 7 : 1.2}s cubic-bezier(0.45, 0, 0.25, 1)`,
              }}
            />
          ) : (
            <Image
              src={image}
              alt={`${title} home page`}
              fill
              sizes="(min-width: 768px) 700px, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: active && !reduce ? "scale(1.04)" : "scale(1)" }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
