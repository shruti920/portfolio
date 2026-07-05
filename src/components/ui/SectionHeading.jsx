"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  accent = "text-red",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
      }}
      className="mb-24"
    >
      <p
        className={`mb-4 text-sm font-black uppercase tracking-[0.35em] ${accent}`}
      >
        {eyebrow}
      </p>

      <h2 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] md:text-7xl">
        {title}
      </h2>

      {description && (
        <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-600">
          {description}
        </p>
      )}
    </motion.div>
  );
}