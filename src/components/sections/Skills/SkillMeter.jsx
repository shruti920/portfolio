"use client";

import { motion } from "framer-motion";

export default function SkillMeter({ level }) {
  const levels = {
    Beginner: 30,
    Intermediate: 55,
    Proficient: 75,
    Advanced: 90,
    Expert: 100,
  };

  const width = levels[level] || 80;

  return (
    <div className="mt-6">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
          {level}
        </span>

        <span className="text-xs font-bold">
          {width}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-neutral-200">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${width}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="h-full rounded-full bg-gradient-to-r from-red via-yellow to-blue"
        />
      </div>
    </div>
  );
}