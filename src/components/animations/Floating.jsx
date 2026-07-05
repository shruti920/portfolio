"use client";

import { motion } from "framer-motion";

export default function Floating({
  children,
  duration = 5,
}) {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
        rotate: [0, 3, 0],
      }}
      transition={{
        repeat: Infinity,
        duration,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}