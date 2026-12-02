"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const Shape = ({ i }) => {
  const k = i % 3;
  if (k === 0) return <span className="inline-block h-[0.55em] w-[0.55em] rounded-full bg-current" />;
  if (k === 1) return <span className="inline-block h-[0.5em] w-[0.5em] rotate-12 bg-current" />;
  return (
    <span className="inline-block h-0 w-0 border-x-[0.3em] border-b-[0.52em] border-x-transparent border-b-current" />
  );
};

function Row({ items, reverse, className }) {
  const track = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = track.current;
    let x = 0;
    let dir = reverse ? 1 : -1;
    let last = window.scrollY;
    let boost = 0;
    const tick = (_, dt) => {
      const y = window.scrollY;
      const v = y - last;
      last = y;
      if (v !== 0) dir = (v > 0 ? -1 : 1) * (reverse ? -1 : 1);
      boost += (Math.min(Math.abs(v), 60) * 0.35 - boost) * 0.1;
      const half = el.scrollWidth / 2;
      x += dir * (1.1 + boost) * (dt / 16.67);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0) skewX(${(-dir * boost * 0.6).toFixed(2)}deg)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [reverse]);

  const content = (
    <span className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-[0.45em]">{t}</span>
          <Shape i={i} />
        </span>
      ))}
    </span>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {content}
        {content}
      </div>
    </div>
  );
}

// Two crossed tapes that run against each other and speed up with your scroll.
export default function Marquee() {
  const a = ["Design it", "Build it", "Ship it", "Get it used", "Design it", "Build it", "Ship it", "Get it used"];
  const b = ["Next.js", "Supabase", "Firebase", "FastAPI", "Postgres", "Razorpay", "Gemini", "Cloudflare"];
  return (
    <div aria-hidden="true" className="relative overflow-hidden bg-night py-16 md:py-24">
      <Row
        items={b}
        reverse
        className="relative z-0 -mx-8 rotate-[3deg] bg-yellow py-3 font-mono text-20 font-medium uppercase text-ink md:text-25"
      />
      <Row
        items={a}
        className="relative z-10 -mx-8 -mt-10 -rotate-[2.5deg] bg-red py-4 text-39 font-bold uppercase tracking-[-0.02em] text-paper shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] md:-mt-12 md:text-61"
      />
    </div>
  );
}
