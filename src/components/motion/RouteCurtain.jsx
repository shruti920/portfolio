"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mark } from "./Intro";
import { featured } from "@/data/projects";

const COLS = 5;
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function labelFor(url) {
  const m = url.pathname.match(/^\/projects\/([^/]+)/);
  if (m) return featured.find((p) => p.slug === m[1])?.title ?? "Project";
  if (url.hash) return url.hash.slice(1).replace(/^\w/, (c) => c.toUpperCase());
  return "Home";
}

// Between pages: red columns sweep up, ink columns follow, the destination's name rises in the
// middle. After the new page mounts, everything lifts away and entrance animations start.
export default function RouteCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef(null);
  const busy = useRef(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (/\.(pdf|txt|md)$/.test(url.pathname)) return;

      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      document.documentElement.setAttribute("data-route-busy", "");

      const dest = url.pathname + url.search + url.hash;
      setLabel(labelFor(url));
      router.prefetch(dest);

      const el = root.current;
      const q = gsap.utils.selector(el);
      gsap.set(el, { autoAlpha: 1 });
      gsap.set(q(".rc-red, .rc-ink"), { yPercent: 100 });
      gsap.set(q(".rc-label"), { yPercent: 130 });
      window.__lenis?.stop();
      gsap
        .timeline({
          onComplete: () => {
            router.push(dest, { scroll: !url.hash });
            // Never leave the screen covered if navigation stalls.
            setTimeout(() => busy.current && reveal(), 4000);
          },
        })
        .to(q(".rc-red"), { yPercent: 0, duration: 0.6, ease: "expo.inOut", stagger: 0.05 })
        .to(q(".rc-ink"), { yPercent: 0, duration: 0.6, ease: "expo.inOut", stagger: 0.05 }, 0.1)
        .to(q(".rc-label"), { yPercent: 0, duration: 0.6, ease: "expo.out" }, 0.45);
    };

    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  function reveal() {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;
    window.__lenis?.start();
    if (window.__lenis) window.__lenis.scrollTo(target || 0, { immediate: true, force: true });
    else if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();

    gsap
      .timeline({
        delay: 0.1,
        onComplete: () => {
          busy.current = false;
          gsap.set(el, { autoAlpha: 0 });
        },
      })
      .to(q(".rc-label"), { yPercent: -130, duration: 0.45, ease: "expo.in" })
      .add(() => {
        document.documentElement.removeAttribute("data-route-busy");
        window.dispatchEvent(new Event("route:revealed"));
      }, 0.35)
      .to(q(".rc-ink"), { yPercent: -100, duration: 0.8, ease: "expo.inOut", stagger: 0.05 }, 0.3)
      .to(q(".rc-red"), { yPercent: -100, duration: 0.8, ease: "expo.inOut", stagger: 0.05 }, 0.4);
  }

  // The new page has mounted: lift the curtain.
  useIso(() => {
    if (!busy.current) return;
    // Let the new page lay out (and its ScrollTriggers register) first.
    const id = requestAnimationFrame(() => requestAnimationFrame(reveal));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[95]">
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLS }).map((_, i) => (
          <div key={i} className="relative h-full flex-1" style={{ marginLeft: i ? -1 : 0 }}>
            <div className="rc-red absolute inset-0 bg-red" />
            <div className="rc-ink absolute inset-0 bg-night" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden px-6">
        <div className="rc-label flex items-center gap-4 text-paper md:gap-6">
          <Mark size={56} />
          <span className="text-48 font-bold tracking-[-0.03em] md:text-95">{label}</span>
        </div>
      </div>
    </div>
  );
}
