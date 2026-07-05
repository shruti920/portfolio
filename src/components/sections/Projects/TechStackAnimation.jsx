"use client";

import { motion } from "framer-motion";

const accentColors = {
  red: "bg-red text-white",
  blue: "bg-blue text-white",
  yellow: "bg-yellow text-black",
};

export default function TechStackAnimation({ tech, accent = "red" }) {
  return (
    <div>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-neutral-400">
        Tech Stack
      </p>

      <div className="flex flex-wrap gap-3">
        {tech.map((item, index) => (
          <motion.span
            key={item}
            initial={{
              opacity: 0,
              y: 15,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              delay: index * 0.08,
              duration: 0.35,
            }}
            whileHover={{
              y: -4,
              scale: 1.06,
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold border border-black transition-all ${
              accentColors[accent]
            }`}
          >
            {item}
          </motion.span>
        ))}
      </div>
    </div>
  );
}