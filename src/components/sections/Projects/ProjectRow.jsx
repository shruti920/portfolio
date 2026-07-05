"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectRow({ project }) {
  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group border-t border-neutral-300 last:border-b"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex items-start gap-6">

          <span className="mt-3 text-sm font-bold text-neutral-400">
            {String(project.id).padStart(2, "0")}
          </span>

          <div>

            <motion.h3
              variants={{
                rest: { x: 0 },
                hover: { x: 18 },
              }}
              transition={{
                duration: 0.35,
              }}
              className="text-4xl font-black uppercase lg:text-6xl"
            >
              {project.title}
            </motion.h3>

            <motion.p
              variants={{
                rest: { x: 0 },
                hover: { x: 18 },
              }}
              transition={{
                duration: 0.35,
                delay: 0.05,
              }}
              className="mt-3 max-w-xl text-neutral-600"
            >
              {project.subtitle}
            </motion.p>

          </div>
        </div>

        <motion.div
          variants={{
            rest: { x: 0 },
            hover: { x: -10 },
          }}
          className="flex items-center gap-4"
        >
          <span className="text-sm uppercase tracking-widest">
            {project.year}
          </span>

          <ArrowUpRight
            className="transition-transform duration-300 group-hover:rotate-45"
            size={24}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}