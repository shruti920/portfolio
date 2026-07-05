"use client";

import { motion } from "framer-motion";
import { skillIcons } from "./skillIcons";

export default function SkillCard({ skill }) {
  const Icon = skillIcons[skill];

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
        scale: 1.06,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
      }}
      className="group flex cursor-pointer items-center gap-3 rounded-xl border-2 border-black bg-white px-5 py-4 transition-all duration-300 hover:bg-black hover:text-white"
    >
      {Icon && <Icon className="text-xl" />}

      <span className="font-semibold">
        {skill}
      </span>
    </motion.div>
  );
}