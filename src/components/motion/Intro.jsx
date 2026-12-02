"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const NAME = ["SHRUTI", "GUPTA"];
const COLS = 6;

// Once per browser session (or with ?intro): a Bauhaus grid draws itself, the SG mark draws and
// fills, the name flips up, then the camera dives through the red circle. The red that fills the
// screen splits into columns that lift away onto the hero. Click anywhere to jump to the dive.
export default function Intro() {
  const root = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute("data-intro")) return;

    const el = root.current;
    el.setAttribute("data-playing", "");
    const q = gsap.utils.selector(el);
    window.scrollTo(0, 0);

    // Hold Lenis still while the intro plays (it is created in a sibling effect).
    const hold = setInterval(() => {
      if (window.__lenis) {
        window.__lenis.stop();
        clearInterval(hold);
      }
    }, 20);

    const finish = () => {
      clearInterval(hold);
      html.removeAttribute("data-intro");
      try {
        sessionStorage.setItem("sg-intro", "1");
      } catch {}
      window.__lenis?.start();
      window.dispatchEvent(new Event("intro:done"));
    };

    let tl;
    const ctx = gsap.context(() => {
      gsap.set(q(".i-h"), { scaleX: 0 });
      gsap.set(q(".i-v"), { scaleY: 0 });
      gsap.set(q(".i-char"), { yPercent: 120, rotationX: -90, opacity: 0 });
      gsap.set(q(".i-meta"), { opacity: 0, y: 12 });
      gsap.set(q(".i-col"), { autoAlpha: 0 });
      gsap.set(q(".i-dot"), { scale: 0 });

      tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(q(".i-h"), { scaleX: 1, duration: 1.1, stagger: 0.035, ease: "power3.inOut" }, 0)
        .to(q(".i-v"), { scaleY: 1, duration: 1.1, stagger: 0.035, ease: "power3.inOut" }, 0.06)
        .fromTo(q(".i-mark"), { scale: 0.4, rotate: -45 }, { scale: 1, rotate: 0, duration: 1.4, ease: "back.out(1.8)" }, 0.1)
        .fromTo(q("[data-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut", stagger: 0.15 }, 0.15)
        .to(q("[data-fill]"), { fillOpacity: 1, duration: 0.3, ease: "power1.out" }, 0.9)
        .to(q(".i-dot"), { scale: 1, duration: 0.6, stagger: 0.06, ease: "back.out(3)" }, 0.9)
        .to(q(".i-char"), { yPercent: 0, rotationX: 0, opacity: 1, duration: 1, stagger: 0.04 }, 0.95)
        .to(q(".i-meta"), { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 1.25)
        .addLabel("dive", 2.45)
        .add(() => {
          // Dive into the red circle of the mark: scale the whole stage around its centre.
          const c = el.querySelector(".i-mark circle").getBoundingClientRect();
          gsap.set(q(".i-stage"), { transformOrigin: `${c.left + c.width / 2}px ${c.top + c.height / 2}px` });
        }, "dive")
        .to(q(".i-fade"), { opacity: 0, duration: 0.3, ease: "power2.in" }, "dive")
        .to(q(".i-stage"), { scale: 70, duration: 1.05, ease: "expo.in" }, "dive")
        .set(q(".i-col"), { autoAlpha: 1 }, "dive+=1")
        .set(q(".i-stage"), { autoAlpha: 0 }, "dive+=1")
        .set(el, { backgroundColor: "transparent" }, "dive+=1")
        .add(finish, "dive+=1.05")
        .to(q(".i-col"), { yPercent: -100, duration: 0.9, ease: "expo.inOut", stagger: { each: 0.05, from: "center" } }, "dive+=1.05")
        .add(() => el.removeAttribute("data-playing"));
    }, el);

    const skip = () => {
      if (tl && tl.time() < tl.labels.dive) tl.seek("dive");
    };
    el.addEventListener("click", skip);
    return () => {
      clearInterval(hold);
      el.removeEventListener("click", skip);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="intro fixed inset-0 z-[90] overflow-hidden bg-paper text-ink">
      <div className="i-stage absolute inset-0 will-change-transform">
        {/* Grid that draws itself */}
        <div className="i-fade absolute inset-0">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={`h${i}`} className="i-h absolute inset-x-0 h-px origin-left bg-ink/[0.08]" style={{ top: `${(i + 1) * 9.09}%` }} />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={`v${i}`} className="i-v absolute inset-y-0 w-px origin-top bg-ink/[0.08]" style={{ left: `${(i + 1) * 6.67}%` }} />
          ))}
          <p className="i-meta absolute left-6 top-6 font-mono text-12 uppercase tracking-[0.2em] text-mute md:left-8 md:top-8">Portfolio · 2026</p>
          <p className="i-meta absolute right-6 top-6 font-mono text-12 uppercase tracking-[0.2em] text-mute md:right-8 md:top-8">IIT Bhubaneswar</p>
          <p className="i-meta absolute bottom-6 left-6 font-mono text-12 uppercase tracking-[0.2em] text-mute md:bottom-8 md:left-8">Design · Build · Ship</p>
          <p className="i-meta absolute bottom-6 right-6 font-mono text-12 uppercase tracking-[0.2em] text-mute md:bottom-8 md:right-8">Click to skip</p>
          <span className="i-dot absolute left-[14%] top-[22%] h-10 w-10 rounded-full bg-yellow" />
          <span className="i-dot absolute bottom-[20%] right-[16%] h-12 w-12 rotate-12 bg-blue" />
          <span className="i-dot absolute right-[22%] top-[18%] h-0 w-0 border-x-[18px] border-b-[30px] border-x-transparent border-b-red" />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-8">
          <div className="i-mark">
            <IntroMark />
          </div>
          <div className="i-fade flex flex-col items-center gap-2 [perspective:600px]">
            <p className="flex gap-[0.04em] text-48 font-bold leading-none tracking-[-0.02em] md:text-76">
              {NAME.map((w, wi) => (
                <span key={w} className={`flex ${wi ? "ml-[0.3em]" : ""}`}>
                  {Array.from(w).map((c, i) => (
                    <span key={i} className="i-char inline-block origin-bottom">
                      {c}
                    </span>
                  ))}
                </span>
              ))}
            </p>
            <p className="i-meta font-mono text-12 uppercase tracking-[0.3em] text-mute">builds products · gets them used</p>
          </div>
        </div>
      </div>

      {/* The red the dive lands in, split into columns that lift away. */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLS }).map((_, i) => (
          <div key={i} className="i-col h-full flex-1 bg-red" style={{ marginLeft: i ? -1 : 0 }} />
        ))}
      </div>
    </div>
  );
}

function IntroMark() {
  const stroke = { strokeDasharray: 1, strokeDashoffset: 1 };
  return (
    <svg width={132} height={132} viewBox="0 0 32 32" className="overflow-visible">
      <rect data-draw data-fill x="13" y="3" width="16" height="16" rx="1.5" pathLength="1" fill="var(--color-yellow)" fillOpacity={0} stroke="var(--color-ink)" strokeWidth="1" style={stroke} />
      <circle data-draw data-fill cx="12" cy="20" r="9" pathLength="1" fill="var(--color-red)" fillOpacity={0} stroke="var(--color-ink)" strokeWidth="1" style={stroke} />
    </svg>
  );
}

// The SG mark: a red circle overlapping a yellow square (Bauhaus primitives).
export function Mark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="13" y="3" width="16" height="16" rx="1.5" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="1.5" />
      <circle cx="12" cy="20" r="9" fill="var(--color-red)" stroke="var(--color-ink)" strokeWidth="1.5" />
    </svg>
  );
}
