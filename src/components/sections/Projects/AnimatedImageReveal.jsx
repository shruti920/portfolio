"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function AnimatedImageReveal({ project }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
      <AnimatePresence mode="wait">
        <motion.div
          key={project.slug}
          initial={{
            opacity: 0,
            scale: 1.08,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
            y: -30,
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

      {/* Project Number */}
      <div className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/40 px-3 py-1 backdrop-blur">
        <span className="text-xs font-semibold tracking-[0.3em] text-white">
          {String(project.id).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}