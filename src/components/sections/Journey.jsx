"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container, Eyebrow } from "@/components/ui/primitives";
import journey from "@/data/journey";
import SplitText from "@/components/motion/SplitText";

const STRAPS = ["bg-red", "bg-yellow", "bg-ink", "bg-yellow"];

export default function Journey() {
  const reduce = useReducedMotion();

  return (
    <section id="journey" data-nav="journey" data-theme="light" className="bg-paper" aria-labelledby="journey-title">
      <Container className="pb-24 md:pb-32">
        <div className="border-t border-line pt-16 md:pt-24">
          <Eyebrow className="text-mute">Journey</Eyebrow>
          <SplitText
            id="journey-title"
            text="Leading, selling, studying."
            className="mt-4 text-39 font-bold tracking-[-0.03em] md:text-61"
          />
        </div>

        <div className="relative mt-12">
          {/* The rail the badges hang from */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-1 rounded-full bg-ink lg:block" />
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {journey.map((j, i) => (
              <motion.li
                key={j.role}
                initial={reduce ? false : { y: -48, opacity: 0, rotate: i % 2 ? 6 : -6 }}
                whileInView={{ y: 0, opacity: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 120, damping: 9, delay: i * 0.1 }}
                whileHover={reduce ? undefined : { rotate: [0, 5, -4, 2.5, -1.5, 0], transition: { duration: 1.2 } }}
                style={{ transformOrigin: "50% 0%" }}
                className="flex flex-col items-center"
              >
                {/* Strap and clip */}
                <div aria-hidden="true" className={`h-12 w-4 ${STRAPS[i]} rounded-b-[2px]`} />
                <div aria-hidden="true" className="-mt-1 h-4 w-8 rounded-[4px] border-2 border-ink bg-paper" />
                {/* Badge */}
                <div className="mt-1 w-full rounded-[16px] border border-line bg-white p-6 shadow-[0_16px_32px_-20px_rgba(18,18,17,0.35)]">
                  <div aria-hidden="true" className="mx-auto mb-6 h-2 w-12 rounded-full bg-[#e8e3d8]" />
                  <p className="font-mono text-12 uppercase tracking-wider text-mute">{j.org}</p>
                  <h3 className="mt-2 text-20 font-semibold leading-snug">{j.role}</h3>
                  <p className="mt-1 font-mono text-12 text-mute">{j.dates}</p>
                  <p className="mt-4 text-14">{j.line}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
