"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrimaryButton, QuietLink } from "@/components/ui/primitives";
import SplitText from "@/components/motion/SplitText";
import { motionOn, whenReady } from "@/components/motion/ready";
import { Mailbox, Studio, Toolshed, Tower, Workshop } from "@/components/world/Buildings";
import site from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

// The five stops of the world. Each building stands for a section of the page.
const STOPS = [
  { id: "about", place: "The Studio", title: "What I do", line: "Design it. Build it. Get it used.", B: Studio },
  { id: "work", place: "The Workshop", title: "Work", line: "Four products shipped: two client platforms, an institute portal and an AI agent.", B: Workshop },
  { id: "toolkit", place: "The Toolshed", title: "Toolkit", line: "Only the tools I've shipped real code with.", B: Toolshed },
  { id: "journey", place: "The Tower", title: "Journey", line: "Leading, selling, studying: the floors so far.", B: Tower },
  { id: "contact", place: "The Mailbox", title: "Contact", line: "Open to internships. Drop me a line.", B: Mailbox },
];

// Scenery is laid out on a fixed rhythm, not at random.
const HILLS = Array.from({ length: 18 }, (_, i) => ({ left: i * 24 - 6, h: 12 + ((i * 7) % 4) * 3, tone: i % 2 }));
const TREES = Array.from({ length: 30 }, (_, i) => ({ left: 8 + i * 21, h: 9 + ((i * 5) % 3) * 2, kind: i % 3 }));
const STARS = Array.from({ length: 36 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 23) % 52, r: 1 + (i % 3) }));

/*
  Your own world, entered by scroll:
  1. A red door in a paper wall. You stand next to it. Scroll and the door swings open.
  2. The camera dives through the doorway into a side-scrolling Bauhaus landscape.
  3. You hop along the road past five buildings, one per section of the site. At each one you
     stop and point at its sign. The sun sets as you go, so the walk ends at night, which is
     where the dark sections below begin.
*/
export default function Hero() {
  const section = useRef(null);
  const stage = useRef(null);
  const text = useRef(null);
  const hint = useRef(null);
  const wall = useRef(null);
  const wallFill = useRef(null);
  const wallGrid = useRef(null);
  const wallSvg = useRef(null);
  const door = useRef(null);
  const panel = useRef(null);
  const sun = useRef(null);
  const gateSun = useRef(null);
  const far = useRef(null);
  const mid = useRef(null);
  const night = useRef(null);
  const stars = useRef(null);
  const world = useRef(null);
  const char = useRef(null);
  const hop = useRef(null);
  const flip = useRef(null);
  const shadow = useRef(null);
  const [active, setActive] = useState(-1);

  // The wall is a paper sheet with an arch-shaped hole exactly where the door is.
  useEffect(() => {
    const draw = () => {
      const W = stage.current.clientWidth;
      const H = stage.current.clientHeight;
      const d = door.current;
      const x = d.offsetLeft;
      const y = d.offsetTop;
      const w = d.offsetWidth;
      const h = d.offsetHeight;
      const r = w / 2;
      const path = `M0 0H${W}V${H}H0Z M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
      wallSvg.current.setAttribute("viewBox", `0 0 ${W} ${H}`);
      wallFill.current.setAttribute("d", path);
      wallGrid.current.setAttribute("d", path);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);

  // Entrance, once the intro or page curtain has lifted.
  useEffect(() => {
    if (!motionOn()) return;
    const rises = text.current.querySelectorAll("[data-rise]");
    gsap.set(rises, { y: 28, opacity: 0 });
    gsap.set(door.current, { scaleY: 0.2, opacity: 0, transformOrigin: "50% 100%" });
    gsap.set(gateSun.current, { scale: 0 });
    gsap.set(char.current, { y: 60, opacity: 0 });
    gsap.set(hint.current, { opacity: 0 });
    return whenReady(() => {
      gsap.to(rises, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.07, delay: 0.35 });
      gsap.to(door.current, { scaleY: 1, opacity: 1, duration: 1.1, ease: "back.out(1.6)", delay: 0.1 });
      gsap.to(gateSun.current, { scale: 1, duration: 1.4, ease: "back.out(1.5)", delay: 0.3 });
      gsap.to(char.current, { y: 0, opacity: 1, duration: 1, ease: "back.out(1.8)", delay: 0.5 });
      gsap.to(hint.current, { opacity: 1, duration: 0.6, delay: 1.3 });
    });
  }, []);

  // The scroll story.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const sec = section.current;
      const st = stage.current;
      const d = door.current;
      const c = char.current;
      const w = world.current;
      const stops = Array.from(w.querySelectorAll("[data-stop]"));
      const gap = () => Math.max(14, st.clientWidth * 0.025);
      const reach = (i) => () => -(stops[i].offsetLeft - (c.offsetLeft + c.offsetWidth + gap()));

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to(text.current, { y: -90, opacity: 0, duration: 0.5 }, 0)
        .to(panel.current, { rotationY: -112, duration: 0.9, ease: "power2.inOut" }, 0.1)
        .addLabel("dive", 1)
        .fromTo(
          wall.current,
          { scale: 1, transformOrigin: () => `${d.offsetLeft + d.offsetWidth / 2}px ${d.offsetTop + d.offsetHeight * 0.62}px` },
          { scale: () => Math.max(st.clientWidth / d.offsetWidth, st.clientHeight / d.offsetHeight) * 2.8, duration: 1, ease: "power3.in" },
          "dive"
        )
        .to(wall.current, { autoAlpha: 0, duration: 0.12 }, "dive+=0.88")
        .addLabel("travel", 2);
      STOPS.forEach((_, i) => {
        tl.to(w, { x: reach(i), duration: i === 0 ? 1 : 1.4, ease: "power1.inOut" });
        tl.to({}, { duration: 0.9 });
      });

      // Every frame: parallax, sunset, the hop, which stop she is at.
      const setFar = gsap.quickSetter(far.current, "x", "px");
      const setMid = gsap.quickSetter(mid.current, "x", "px");
      let lastX = 0;
      let lastT = 0;
      let phase = 0;
      let amp = 0;
      let facing = 1;
      let current = -1;
      const tick = (_, dtMs) => {
        const x = gsap.getProperty(w, "x");
        setFar(x * 0.16);
        setMid(x * 0.5);

        const p = tl.progress();
        const dusk = Math.min(1, Math.max(0, (p - 0.72) / 0.24));
        night.current.style.opacity = String(dusk * 0.96);
        stars.current.style.opacity = String(dusk);
        sun.current.style.transform = `translate3d(${-p * 34}vw, ${dusk * 46}svh, 0)`;
        const theme = dusk > 0.5 ? "dark" : "light";
        if (sec.dataset.theme !== theme) {
          sec.dataset.theme = theme;
          window.dispatchEvent(new Event("theme:change"));
        }

        const dx = x - lastX;
        lastX = x;
        const t = tl.time();
        const dT = t - lastT;
        lastT = t;
        hint.current.style.visibility = t > 0.04 ? "hidden" : "";
        const opening = t > 0.15 && t < tl.labels.travel && Math.abs(dT) > 0.0004;
        const moving = Math.abs(dx) > 0.35 || opening;
        amp += ((moving ? 1 : 0) - amp) * 0.14;
        if (amp > 0.03) phase += dtMs * 0.0105;
        else phase = 0;
        const lift = Math.abs(Math.sin(phase)) * amp;
        const H = c.offsetHeight;
        hop.current.style.transform = `translate3d(0, ${(-lift * H * 0.085).toFixed(2)}px, 0) rotate(${(Math.sin(phase * 2) * 2.2 * amp).toFixed(2)}deg)`;
        shadow.current.style.transform = `translateX(-50%) scale(${(1 - lift * 0.45).toFixed(3)})`;
        if (dx < -0.35) facing = 1;
        else if (dx > 0.35) facing = -1;
        flip.current.style.transform = `scaleX(${facing})`;

        let idx = -1;
        if (t >= tl.labels.travel - 0.05) {
          const target = c.offsetLeft + c.offsetWidth + gap();
          stops.forEach((s, i) => {
            if (Math.abs(s.offsetLeft + x - target) < st.clientWidth * 0.07 + 24) idx = i;
          });
        }
        if (idx !== current) {
          current = idx;
          setActive(idx);
        }
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        sec.dataset.theme = "light";
        setActive(-1);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="top" data-theme="light" className="relative bg-paper motion-safe:h-[780svh]">
      <div
        ref={stage}
        className="relative h-svh overflow-hidden motion-safe:sticky motion-safe:top-0"
        style={{ "--s": "clamp(330px, 66vw, 780px)" }}
      >
        {/* ───────────── The world (behind the wall) ───────────── */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#f3ecdc]">
          <div ref={sun} className="absolute left-[64vw] top-[12svh] will-change-transform">
            <div className="h-[20svh] w-[20svh] rounded-full bg-yellow shadow-[0_0_0_18px_rgba(246,194,28,0.18)]" />
          </div>
          <div ref={far} className="absolute bottom-[14svh] left-0 h-[30svh] w-[440vw] will-change-transform">
            {HILLS.map((h, i) => (
              <span
                key={i}
                className={`absolute bottom-0 rounded-t-full ${h.tone ? "bg-[#e6dcc6]" : "bg-[#ddd1b6]"}`}
                style={{ left: `${h.left}vw`, height: `${h.h}svh`, width: `${h.h * 2.4}svh` }}
              />
            ))}
          </div>
          <div ref={night} className="absolute inset-0 bg-night opacity-0" />
          <div ref={stars} className="absolute inset-0 opacity-0">
            {STARS.map((s, i) => (
              <span key={i} className="absolute rounded-full bg-paper" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2 }} />
            ))}
            <span className="absolute right-[14%] top-[12%] h-[9svh] w-[9svh] rounded-full shadow-[inset_-2.2svh_-0.6svh_0_0_var(--color-paper)]" />
          </div>
          <div ref={mid} className="absolute bottom-[14svh] left-0 h-[30svh] w-[640vw] will-change-transform">
            {TREES.map((t, i) => (
              <Tree key={i} {...t} />
            ))}
          </div>

          <div ref={world} className="absolute inset-y-0 left-0 will-change-transform" style={{ width: "calc(200vw + 5 * var(--s))" }}>
            {/* Ground and road */}
            <div className="absolute inset-x-0 bottom-0 h-[14svh] border-t-[3px] border-ink bg-ink">
              <div className="absolute inset-x-0 top-[38%] h-[5px] bg-[repeating-linear-gradient(90deg,var(--color-paper)_0_28px,transparent_28px_56px)] opacity-60" />
            </div>
            {STOPS.map((s, i) => (
              <Stop key={s.id} stop={s} index={i} on={active === i} />
            ))}
          </div>
        </div>

        {/* ───────────── The wall with the door ───────────── */}
        <div ref={wall} className="absolute inset-0 z-20 will-change-transform">
          <svg ref={wallSvg} aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <defs>
              <pattern id="wall-grid" width="88" height="88" patternUnits="userSpaceOnUse">
                <path d="M88 0H0V88" fill="none" stroke="rgba(18,18,17,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <path ref={wallFill} fill="var(--color-paper)" fillRule="evenodd" />
            <path ref={wallGrid} fill="url(#wall-grid)" fillRule="evenodd" />
          </svg>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[14svh] bg-ink" />

          <div
            ref={door}
            aria-hidden="true"
            className="absolute bottom-[14svh] left-[47vw] aspect-[0.6] h-[34svh] [perspective:1100px] md:left-[58vw] md:h-[50svh]"
          >
            <div ref={gateSun} className="absolute left-[55%] top-[-46%] aspect-square w-[90%] rounded-full bg-yellow" />
            <div className="absolute -inset-x-[7px] -top-[7px] bottom-0 rounded-t-full border-[6px] border-b-0 border-ink" />
            <div
              ref={panel}
              className="absolute inset-0 origin-left overflow-hidden rounded-t-full border-2 border-ink bg-red [backface-visibility:hidden]"
            >
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_22%,rgba(0,0,0,0.12)_22%_calc(22%+2px))]" />
              <div className="absolute left-1/2 top-[22%] -translate-x-1/2">
                <MiniMark />
              </div>
              <span className="absolute right-[12%] top-[56%] h-[5%] w-[9%] rounded-full border-2 border-ink bg-yellow" />
            </div>
            {/* doormat */}
            <div className="absolute left-1/2 top-full mt-[1.2svh] flex h-[3.4svh] w-[112%] -translate-x-1/2 items-center justify-center rounded-[4px] border-2 border-ink bg-yellow font-mono text-[clamp(9px,1.4svh,12px)] font-medium uppercase tracking-[0.3em] text-ink">
              Welcome
            </div>
          </div>
        </div>

        {/* ───────────── You ───────────── */}
        <div
          ref={char}
          className="absolute bottom-[8.5svh] left-[7vw] z-30 aspect-[616/1746] h-[clamp(190px,31svh,360px)] md:left-[41vw] md:h-[40svh]"
        >
          <span ref={shadow} aria-hidden="true" className="absolute -bottom-[0.6svh] left-1/2 h-[1.6svh] w-[95%] -translate-x-1/2 rounded-[50%] bg-ink/30" />
          <div ref={hop} className="relative h-full origin-bottom">
            <div ref={flip} className="relative h-full origin-[50%_100%]">
              <Image
                src="/images/character/standing.webp"
                alt="Illustration of Shruti Gupta"
                width={616}
                height={1746}
                priority
                sizes="(min-width: 768px) 160px, 120px"
                className={`h-full w-auto transition-opacity duration-150 ${active >= 0 ? "opacity-0" : "opacity-100"}`}
              />
              <Image
                src="/images/character/pointing.webp"
                alt=""
                aria-hidden="true"
                width={804}
                height={1751}
                sizes="(min-width: 768px) 210px, 160px"
                className={`absolute -left-[16%] bottom-0 h-full w-auto max-w-none transition-opacity duration-150 ${active >= 0 ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          </div>
        </div>

        {/* ───────────── The gate's words ───────────── */}
        <div
          ref={text}
          className="absolute inset-x-0 top-0 z-40 px-6 pt-[88px] md:inset-y-0 md:right-[60vw] md:flex md:items-center md:pl-[max(2rem,calc(50vw-568px))] md:pr-8 md:pt-0"
        >
          <div>
            <p data-rise className="flex items-center gap-2 font-mono text-12 uppercase tracking-[0.18em] text-mute">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
              </span>
              Open to internships · 2026
            </p>
            <SplitText
              as="h1"
              trigger="ready"
              text={"Shruti\nGupta"}
              stagger={0.045}
              className="mt-3 text-[clamp(3.4rem,6.6vw,7rem)] font-bold leading-[0.88] tracking-[-0.045em]"
            />
            <p data-rise className="mt-4 text-20 font-medium tracking-tight md:mt-6 md:text-25">
              I build the product. Then I{" "}
              <span className="bg-[linear-gradient(transparent_55%,var(--color-yellow)_55%)] px-1">get it used.</span>
            </p>
            <p data-rise className="measure mt-4 hidden text-16 text-mute md:block">
              {site.intro}
            </p>
            <div data-rise className="mt-5 flex flex-wrap items-center gap-5 md:mt-8 md:gap-6">
              <PrimaryButton href="#work">See my work</PrimaryButton>
              <QuietLink href={site.links.resume}>Resume</QuietLink>
            </div>
          </div>
        </div>

        <p
          ref={hint}
          aria-hidden="true"
          className="absolute bottom-[4.5svh] left-6 z-40 flex items-center gap-3 font-mono text-12 uppercase tracking-[0.2em] text-paper/80 motion-reduce:hidden md:left-[max(2rem,calc(50vw-568px))]"
        >
          <span className="inline-block animate-[bob_1.4s_ease-in-out_infinite]">↓</span>
          Scroll to open the door
        </p>
      </div>
    </section>
  );
}

function MiniMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-[clamp(22px,4.5svh,44px)] w-[clamp(22px,4.5svh,44px)]">
      <rect x="13" y="3" width="16" height="16" rx="1.5" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="2" />
      <circle cx="12" cy="20" r="9" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2" />
    </svg>
  );
}

function Tree({ left, h, kind }) {
  return (
    <span className="absolute bottom-0 flex flex-col items-center" style={{ left: `${left}vw`, height: `${h}svh` }}>
      {kind === 0 && <span className="aspect-square h-[55%] rounded-full bg-[#cfc3a6]" />}
      {kind === 1 && <span className="h-0 w-0 border-x-[2.6svh] border-b-[6svh] border-x-transparent border-b-[#c7ba9b]" />}
      {kind === 2 && <span className="aspect-[0.7] h-[50%] rounded-t-full bg-[#d6cbb1]" />}
      <span className="w-[0.5svh] flex-1 bg-[#b5a888]" />
    </span>
  );
}

function Stop({ stop, index, on }) {
  const { B } = stop;
  return (
    <div
      data-stop
      className="absolute bottom-[14svh] h-[clamp(160px,28svh,330px)] md:h-[34svh]"
      style={{ left: `calc(100vw + ${index} * var(--s))` }}
    >
      <B />
      {/* Sign */}
      <div
        className={`absolute bottom-[calc(100%+12px)] left-0 w-[min(260px,58vw)] origin-bottom-left rounded-[14px] border-2 border-ink bg-paper p-3 shadow-[4px_5px_0_var(--color-ink)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:p-4 ${
          on ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0"
        }`}
      >
        <p className="font-mono text-12 uppercase tracking-[0.16em] text-mute">
          {String(index + 1).padStart(2, "0")} · {stop.place}
        </p>
        <p className="mt-1 text-25 font-bold leading-tight tracking-[-0.02em] text-ink">{stop.title}</p>
        <p className="mt-1 text-14 leading-snug text-mute">{stop.line}</p>
        <a
          href={`#${stop.id}`}
          tabIndex={on ? 0 : -1}
          className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 font-mono text-12 uppercase tracking-wider text-paper transition-colors hover:bg-red"
        >
          Visit <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
