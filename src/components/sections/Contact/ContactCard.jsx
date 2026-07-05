"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ContactCard({
  title,
  value,
  href,
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      whileHover={{
        y: -6,
      }}
      className="group flex items-center justify-between rounded-3xl border-2 border-black bg-white p-8 transition-all duration-300 hover:shadow-[8px_8px_0px_#000]"
    >
      <div>
        <p className="mb-2 text-xs font-black uppercase tracking-[0.35em] text-neutral-400">
          {title}
        </p>

        <h3 className="text-2xl font-black">
          {value}
        </h3>
      </div>

      <ArrowUpRight
        size={26}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </motion.a>
  );
}