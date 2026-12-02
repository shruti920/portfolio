"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToHash } from "@/components/providers/SmoothScroll";

const STATIONS = [
  { id: "about", label: "What I do", icon: "rounded-full bg-yellow" },
  { id: "work", label: "Work", icon: "rounded-[2px] bg-red" },
  { id: "toolkit", label: "Toolkit", icon: "rotate-45 rounded-[2px] bg-blue" },
  { id: "journey", label: "Journey", icon: "rounded-t-full bg-ink" },
  { id: "contact", label: "Contact", icon: "rounded-full border-2 border-ink bg-paper" },
];

// After the hero world, a small map rides along the bottom of the screen: your face travels
// between the five places as you scroll, and each place is a button that takes you there.
export default function WorldNav() {
  const [show, setShow] = useState(false);
  const [cur, setCur] = useState(0);
  const [moving, setMoving] = useState(false);
  const avatar = useRef(null);

  useEffect(() => {
    const hero = document.getElementById("top");
    let stopTimer;
    let lastY = window.scrollY;
    const update = () => {
      const els = STATIONS.map((s) => document.getElementById(s.id));
      if (!hero || els.some((e) => !e)) return;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setShow(heroBottom < vh * 0.35);

      const probe = vh * 0.45;
      const tops = els.map((e) => e.getBoundingClientRect().top - probe);
      let pos = 0;
      for (let i = 0; i < tops.length; i++) {
        if (tops[i] <= 0) {
          pos = i;
          const next = tops[i + 1];
          // Travel to the next stop during the last half screen of this section.
          if (next !== undefined && next < vh * 0.5) pos = i + Math.min(1, (vh * 0.5 - next) / (vh * 0.5));
        }
      }
      if (avatar.current) avatar.current.style.left = `${(pos / (STATIONS.length - 1)) * 100}%`;
      setCur(Math.round(pos));

      if (Math.abs(y - lastY) > 1) {
        setMoving(true);
        clearTimeout(stopTimer);
        stopTimer = setTimeout(() => setMoving(false), 160);
      }
      lastY = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearTimeout(stopTimer);
    };
  }, []);

  const go = (id) => {
    scrollToHash(`#${id}`);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="Sections"
      className={`fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-50 h-14 w-[min(92vw,440px)] -translate-x-1/2 rounded-full border-2 border-ink bg-paper shadow-[4px_5px_0_var(--color-ink)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
      }`}
    >
      <div className="absolute inset-x-8 top-1/2 h-0 -translate-y-1/2 border-t-2 border-dashed border-ink/25">
        <ul className="contents">
          {STATIONS.map((s, i) => (
            <li key={s.id} className="absolute top-0 -translate-x-1/2 -translate-y-1/2" style={{ left: `${(i / (STATIONS.length - 1)) * 100}%` }}>
              <button
                type="button"
                onClick={() => go(s.id)}
                aria-label={s.label}
                aria-current={cur === i ? "true" : undefined}
                className="flex h-11 w-11 items-center justify-center"
              >
                <span aria-hidden="true" className={`block h-3 w-3 ${s.icon}`} />
              </button>
            </li>
          ))}
        </ul>

        {/* You */}
        <div ref={avatar} aria-hidden="true" className="pointer-events-none absolute top-0 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-300 ease-out" style={{ left: "0%" }}>
          <div className={moving ? "animate-[hop_0.32s_ease-in-out_infinite]" : ""}>
            <span
              className="block h-10 w-10 rounded-full border-2 border-ink bg-yellow bg-no-repeat"
              style={{ backgroundImage: "url(/images/character/pointing.webp)", backgroundSize: "190px auto", backgroundPosition: "-36px -20px" }}
            />
          </div>
          <span className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-paper">
            {STATIONS[cur]?.label}
          </span>
        </div>
      </div>
    </nav>
  );
}
