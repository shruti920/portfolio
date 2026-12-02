"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BrowserFrame from "./BrowserFrame";
import Vignette from "./Vignettes";
import { PrimaryButton, QuietLink } from "@/components/ui/primitives";

// One Bauhaus shape per project sits behind its screen.
const ACCENT = {
  "quest-to-crown": { shape: "rounded-full bg-red", dot: "bg-red" },
  "hostel-grievance-portal": { shape: "rounded-[40px] rotate-6 bg-yellow", dot: "bg-yellow" },
  collegeyaari: { shape: "rounded-full bg-blue", dot: "bg-blue" },
  sieve: { shape: "rounded-t-full bg-paper", dot: "bg-paper" },
};

export default function ProjectSlide({ p, index, total, current }) {
  const [hover, setHover] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const ref = useRef(null);

  // Touch screens have no hover: play the demo while the slide is in view.
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([e]) => setTouchActive(e.isIntersecting), { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const active = hover || touchActive || current === true;
  const n = String(index + 1).padStart(2, "0");
  const accent = ACCENT[p.slug] ?? ACCENT.sieve;

  return (
    <article
      ref={ref}
      data-slide
      aria-labelledby={`p-${p.slug}`}
      className="relative flex shrink-0 items-center overflow-hidden border-t border-line-dark px-6 py-16 md:px-8 md:py-24 motion-safe:lg:h-full motion-safe:lg:w-screen motion-safe:lg:border-l motion-safe:lg:border-t-0 motion-safe:lg:px-16 motion-safe:lg:pb-20 motion-safe:lg:pt-24"
    >
      {/* Huge outlined index */}
      <span
        data-num
        aria-hidden="true"
        className="text-outline-paper pointer-events-none absolute -bottom-[0.18em] -left-[0.04em] select-none text-[40vw] font-bold leading-none tracking-[-0.06em] lg:text-[46vh]"
      >
        {n}
      </span>

      <div className="relative grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          <div data-in className="flex flex-wrap items-center gap-3 font-mono text-12 uppercase tracking-[0.16em] text-mute-dark">
            <span className="text-paper">
              {n} <span className="text-mute-dark">/ {String(total).padStart(2, "0")}</span>
            </span>
            <span className="h-px w-8 bg-line-dark" />
            <span>{p.kind}</span>
            <span>·</span>
            <span>{p.year}</span>
            <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-line-dark px-3 py-1 text-paper">
              <span className={`h-1.5 w-1.5 rounded-full ${p.status === "Live" ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]" : "bg-yellow"}`} />
              {p.status}
            </span>
          </div>

          <h3
            data-in
            id={`p-${p.slug}`}
            className="mt-6 text-48 font-bold leading-[0.95] tracking-[-0.04em] lg:text-[clamp(3rem,5vw,5.25rem)]"
          >
            {p.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="whitespace-nowrap">
              {p.title.split(" ").slice(-1)}
              <span aria-hidden="true" className={`ml-[0.06em] inline-block h-[0.16em] w-[0.16em] rounded-full ${accent.dot}`} />
            </span>
          </h3>
          <p data-in className="measure mt-4 text-20 text-paper/85">
            {p.oneLiner}
          </p>

          <ul className="mt-6 flex flex-col gap-3 border-t border-line-dark pt-6">
            {p.highlights.map((h, i) => (
              <li data-in key={h} className={`flex gap-3 text-14 text-mute-dark lg:text-16 ${i === 2 ? "[@media(max-height:780px)]:lg:hidden" : ""}`}>
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-yellow" />
                {h}
              </li>
            ))}
          </ul>

          <p data-in className="mt-6 font-mono text-12 uppercase tracking-[0.12em] text-mute-dark">
            {p.stack.join("  ·  ")}
          </p>

          <div data-in className="mt-8 flex flex-wrap items-center gap-6">
            <PrimaryButton href={`/projects/${p.slug}`}>Case study</PrimaryButton>
            {p.live && <QuietLink href={p.live}>Live site</QuietLink>}
            {p.code && <QuietLink href={p.code}>Code</QuietLink>}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div
            data-disc
            aria-hidden="true"
            className={`absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 ${accent.shape}`}
          />
          <div data-shot className="relative">
            <div data-frame>
              <Link href={`/projects/${p.slug}`} data-cursor="Open" aria-label={`${p.title} case study`} className="block">
                <BrowserFrame
                  url={p.live || p.code}
                  image={p.image}
                  full={p.full}
                  fullHeight={p.fullHeight}
                  title={p.title}
                  active={active}
                  onActive={setHover}
                />
              </Link>
            </div>
            <div className="absolute -bottom-10 left-4 z-10 lg:-left-12 lg:bottom-8">
              <Vignette kind={p.vignette} active={active} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
