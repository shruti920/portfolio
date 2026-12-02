"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eyebrow } from "@/components/ui/primitives";
import SplitText from "@/components/motion/SplitText";
import ProjectSlide from "@/components/work/ProjectSlide";
import { featured } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

// Wide screens: the section pins and the projects travel past horizontally, one full screen each,
// with parallax inside every slide. The current slide plays its demo on its own.
// Narrow screens and reduced motion: the same slides, stacked.
export default function Work() {
  const pin = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const [current, setCurrent] = useState(-1);
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setHorizontal(true);
      const t = track.current;
      const distance = () => t.scrollWidth - window.innerWidth;
      const slides = gsap.utils.toArray(t.querySelectorAll("[data-slide]"));

      // Runs on every scrubbed frame, so the label and demo follow what is actually on screen.
      function onFrame() {
        if (bar.current) bar.current.style.transform = `scaleX(${this.progress()})`;
        const x = gsap.getProperty(t, "x");
        const mid = window.innerWidth / 2;
        let best = -1;
        let bestD = Infinity;
        slides.forEach((s, i) => {
          const d = Math.abs(s.offsetLeft + x + s.offsetWidth / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        setCurrent(bestD < window.innerWidth * 0.3 ? best : -1);
      }
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        onUpdate: onFrame,
        scrollTrigger: {
          trigger: pin.current,
          pin: true,
          scrub: 0.8,
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });

      slides.forEach((s) => {
        const ca = { containerAnimation: tween, trigger: s };
        // Big outlined number and the screen drift at their own speeds.
        gsap.fromTo(s.querySelector("[data-num]"), { xPercent: 40 }, { xPercent: -40, ease: "none", scrollTrigger: { ...ca, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(s.querySelector("[data-shot]"), { x: 160 }, { x: -80, ease: "none", scrollTrigger: { ...ca, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(s.querySelector("[data-disc]"), { scale: 0.4, rotate: -40 }, { scale: 1, rotate: 0, ease: "none", scrollTrigger: { ...ca, start: "left right", end: "left 20%", scrub: true } });
        // Text arrives as the slide comes in.
        gsap.fromTo(
          s.querySelectorAll("[data-in]"),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { ...ca, start: "left 65%", toggleActions: "play none none reverse" } }
        );
        gsap.fromTo(
          s.querySelector("[data-frame]"),
          { clipPath: "inset(0% 0% 0% 100% round 16px)" },
          { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.2, ease: "expo.inOut", scrollTrigger: { ...ca, start: "left 75%", toggleActions: "play none none reverse" } }
        );
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        setHorizontal(false);
        setCurrent(-1);
      };
    });

    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(track.current.querySelectorAll("[data-slide]")).forEach((s) => {
        gsap.fromTo(
          s.querySelectorAll("[data-in]"),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: s, start: "top 75%" } }
        );
        gsap.fromTo(
          s.querySelector("[data-frame]"),
          { clipPath: "inset(0% 0% 100% 0% round 16px)" },
          { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.1, ease: "expo.inOut", scrollTrigger: { trigger: s, start: "top 70%" } }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const shown = current >= 0 ? featured[current] : null;

  return (
    <section id="work" data-nav="work" data-theme="dark" className="bg-night text-paper" aria-labelledby="work-title">
      <div ref={pin} className="relative motion-safe:lg:h-svh motion-safe:lg:overflow-hidden">
        <div ref={track} className="flex flex-col motion-safe:lg:h-full motion-safe:lg:w-max motion-safe:lg:flex-row">
          <IntroSlide />
          {featured.map((p, i) => (
            <ProjectSlide key={p.slug} p={p} index={i} total={featured.length} current={horizontal ? current === i : null} />
          ))}
          <OutroSlide />
        </div>

        {/* Progress, only while travelling sideways */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 hidden items-center gap-6 px-8 pb-6 transition-opacity duration-500 lg:flex ${
            horizontal ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="w-40 font-mono text-12 uppercase tracking-[0.18em] text-mute-dark">
            {shown ? `${String(current + 1).padStart(2, "0")} / ${String(featured.length).padStart(2, "0")}` : "Selected work"}
          </span>
          <span className="relative h-px flex-1 bg-line-dark">
            <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-yellow" />
          </span>
          <span className="w-40 truncate text-right font-mono text-12 uppercase tracking-[0.18em] text-paper">{shown?.title ?? ""}</span>
        </div>
      </div>
    </section>
  );
}

function IntroSlide() {
  return (
    <div className="relative flex shrink-0 items-center px-6 pb-8 pt-24 md:px-8 lg:h-full lg:w-[72vw] lg:px-16 lg:pt-16">
      <div className="grid w-full grid-cols-[96px_1fr] items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="relative">
          <div aria-hidden="true" className="absolute left-1/2 top-[8%] aspect-square w-[85%] -translate-x-1/2 rounded-full bg-yellow" />
          <div aria-hidden="true" className="absolute -right-2 bottom-[18%] hidden h-10 w-10 rotate-12 bg-red lg:block" />
          <Image
            src="/images/character/pointing.webp"
            alt="Illustration of Shruti pointing at her work"
            width={804}
            height={1751}
            sizes="(min-width: 1024px) 320px, 96px"
            className="relative mx-auto h-auto w-full max-w-[320px] lg:max-h-[70svh] lg:w-auto"
          />
        </div>
        <div>
          <Eyebrow className="text-mute-dark">Selected work · 2025 – 2026</Eyebrow>
          <SplitText
            id="work-title"
            text={"Things\nI've shipped."}
            className="mt-4 text-48 font-bold leading-[0.95] tracking-[-0.04em] md:text-76 lg:text-[clamp(4rem,7vw,7.5rem)]"
          />
          <p className="measure mt-6 text-16 text-mute-dark md:text-20">
            Four products: two built end to end for clients, one for my institute, one of my own.
          </p>
          <p className="mt-8 hidden items-center gap-3 font-mono text-12 uppercase tracking-[0.18em] text-yellow motion-safe:lg:flex">
            Keep scrolling
            <span aria-hidden="true" className="inline-block animate-[bob_1.4s_ease-in-out_infinite] text-16 [transform:rotate(-90deg)]">↓</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function OutroSlide() {
  return (
    <div className="hidden shrink-0 items-center justify-center motion-safe:lg:flex lg:h-full lg:w-[38vw]">
      <a
        href="https://github.com/shruti920"
        target="_blank"
        rel="noreferrer"
        data-cursor="Open"
        className="group relative flex aspect-square w-[min(26vw,340px)] flex-col items-center justify-center rounded-full bg-red text-center text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
      >
        <span className="font-mono text-12 uppercase tracking-[0.2em] text-paper/80">More on</span>
        <span className="mt-2 text-39 font-bold tracking-[-0.03em]">GitHub ↗</span>
        <span aria-hidden="true" className="absolute -right-3 -top-3 h-14 w-14 rotate-12 bg-yellow transition-transform duration-500 group-hover:rotate-45" />
      </a>
    </div>
  );
}
