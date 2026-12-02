"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Container, Eyebrow } from "@/components/ui/primitives";
import Halftone from "@/components/motion/Halftone";
import site from "@/data/site";
import SplitText from "@/components/motion/SplitText";

// Shapes that tumble onto the ledge when the section comes into view.
// Positions are measured from the top of the ledge (45% up from the bottom).
const PILE = [
  { cls: "h-16 w-16 rounded-full bg-red", left: "60%", lift: 0, r: 0, d: 0 },
  { cls: "h-12 w-12 rounded-[4px] bg-paper", left: "76%", lift: 0, r: 14, d: 0.12 },
  { cls: "h-8 w-16 rounded-t-full bg-red", left: "60%", lift: 64, r: -6, d: 0.28 },
  { cls: "h-8 w-8 rounded-full bg-paper", left: "88%", lift: 0, r: 0, d: 0.36 },
];

export default function Contact() {
  const reduce = useReducedMotion();
  const stage = useRef(null);
  const inView = useInView(stage, { once: true, amount: 0.4 });
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const rows = [
    { k: "Email", v: site.contact.email, href: `mailto:${site.contact.email}` },
    { k: "Phone", v: site.contact.phone, href: site.contact.phoneHref },
    { k: "LinkedIn", v: "in/shrutigupta2005", href: site.links.linkedin, ext: true },
    { k: "GitHub", v: "shruti920", href: site.links.github, ext: true },
    { k: "Resume", v: "PDF", href: site.links.resume, ext: true },
  ];

  return (
    <section id="contact" data-nav="contact" data-theme="dark" className="bg-night text-paper" aria-labelledby="contact-title">
      <Halftone from="paper" to="night" />
      <Container className="grid grid-cols-1 gap-12 py-24 md:grid-cols-12 md:gap-8 md:py-32">
        <div className="md:col-span-5">
          <Eyebrow className="text-mute-dark">Contact</Eyebrow>
          <SplitText
            id="contact-title"
            text="Let's build something people use."
            className="mt-4 text-48 font-bold leading-[1] tracking-[-0.035em] md:text-76"
          />
          <p className="measure mt-4 text-16 text-mute-dark md:text-20">
            Open to internships in SDE, growth, marketing and AI.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${site.contact.email}`}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-red px-6 text-16 font-semibold text-white transition-colors hover:bg-red-deep"
            >
              Email me
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-12 items-center rounded-full border border-line-dark px-4 font-mono text-12 uppercase tracking-wider text-mute-dark transition-colors hover:border-paper hover:text-paper"
            >
              <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
            </button>
          </div>

          <dl className="mt-12 border-t border-line-dark">
            {rows.map((r) => (
              <div key={r.k} className="flex items-center justify-between gap-4 border-b border-line-dark">
                <dt className="font-mono text-12 uppercase tracking-wider text-mute-dark">{r.k}</dt>
                <dd>
                  <a
                    href={r.href}
                    {...(r.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex h-12 items-center text-16 underline decoration-line-dark underline-offset-4 transition-colors hover:decoration-yellow"
                  >
                    {r.v}
                    {r.ext && <span aria-hidden="true">&nbsp;↗</span>}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* She sits on a yellow ledge; shapes tumble down beside her. */}
        <div ref={stage} className="relative min-h-[520px] md:col-span-7 md:min-h-[640px]">
          <div aria-hidden="true" className="absolute inset-x-[6%] bottom-0 top-[55%] rounded-t-[24px] bg-yellow" />
          <div className="absolute bottom-0 left-[8%] h-[92%]">
            <Image
              src="/images/character/sitting.webp"
              alt="Illustration of Shruti sitting on a ledge and waving"
              width={770}
              height={1511}
              sizes="(min-width: 768px) 340px, 60vw"
              className="relative h-full w-auto"
            />
          </div>
          {PILE.map((s, i) => (
            <motion.div
              key={i}
              aria-hidden="true"
              className={`absolute ${s.cls}`}
              style={{ left: s.left, bottom: `calc(45% + ${s.lift}px)` }}
              initial={reduce ? false : { y: -480, rotate: s.r - 90, opacity: 0 }}
              animate={inView || reduce ? { y: 0, rotate: s.r, opacity: 1 } : {}}
              transition={{ type: "spring", stiffness: 140, damping: 11, delay: s.d }}
            />
          ))}
        </div>
      </Container>
      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line-dark">
      <Container className="flex flex-col gap-4 pb-28 pt-8 font-mono md:pb-24 text-12 text-mute-dark md:flex-row md:items-center md:justify-between">
        <p>© 2026 Shruti Gupta</p>
        <p>
          Plain-text versions for AI agents:{" "}
          <a href="/llms.txt" className="underline underline-offset-4 hover:text-paper">/llms.txt</a>
          {" · "}
          <a href="/resume.md" className="underline underline-offset-4 hover:text-paper">/resume.md</a>
        </p>
        <a href="#top" className="inline-flex h-8 items-center underline underline-offset-4 hover:text-paper">
          Back to top ↑
        </a>
      </Container>
    </footer>
  );
}
