"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react";

import { skillIcons } from "../Skills/skillIcons";

export default function ExperienceCard({ item, index }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative overflow-hidden rounded-3xl border-2 border-black bg-white transition-all duration-300 hover:shadow-[10px_10px_0px_#000]"
    >
      {/* Giant Background Year */}

      <div className="pointer-events-none absolute right-8 top-4 text-[120px] font-black leading-none text-black/5 md:text-[180px]">
        {item.year}
      </div>

      {/* Accent Strip */}

      <div className={`h-3 w-full ${item.accent}`} />

      <button
        onClick={() => setOpen(!open)}
        className="w-full p-10 text-left"
      >
        <div className="flex flex-col justify-between gap-10 lg:flex-row">

          <div className="max-w-3xl">

            <div className="mb-6 flex flex-wrap items-center gap-3">

              <span
                className={`${item.accent} rounded-full border-2 border-black px-4 py-2 text-xs font-black uppercase`}
              >
                {item.type}
              </span>

              <span className="rounded-full border border-neutral-300 px-4 py-2 text-xs font-semibold">
                {item.status}
              </span>

            </div>

            <h2 className="text-4xl font-black uppercase md:text-5xl">
              {item.title}
            </h2>

            <div className="mt-6 flex flex-wrap gap-6 text-neutral-600">

              <div className="flex items-center gap-2">
                <Building2 size={18} />
                {item.company}
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={18} />
                {item.duration}
              </div>

            </div>

          </div>

          <motion.div
            animate={{
              rotate: open ? 180 : 0,
            }}
          >
            <ChevronDown size={34} />
          </motion.div>

        </div>
      </button>

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="overflow-hidden border-t border-neutral-300"
          >
            <div className="space-y-12 p-10">

              {/* Description */}

              <p className="max-w-4xl text-lg leading-9 text-neutral-700">
                {item.description}
              </p>

              {/* Achievements */}

              <div>

                <h3 className="mb-6 flex items-center gap-2 text-sm font-black uppercase tracking-[0.35em]">
                  <Sparkles size={16} />
                  Key Achievements
                </h3>

                <div className="grid gap-4 md:grid-cols-2">

                  {item.achievements.map((achievement, i) => (

                    <motion.div
                      key={achievement}
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: i * 0.08,
                      }}
                      className="rounded-xl border border-neutral-200 bg-paper p-5"
                    >
                      ✓ {achievement}
                    </motion.div>

                  ))}

                </div>

              </div>

              {/* Tech */}

              <div>

                <h3 className="mb-6 text-sm font-black uppercase tracking-[0.35em]">
                  Tech Stack
                </h3>

                <div className="flex flex-wrap gap-4">

                  {item.technologies.map((tech) => {

                    const Icon = skillIcons[tech];

                    return (
                      <motion.div
                        key={tech}
                        whileHover={{
                          scale: 1.05,
                        }}
                        className="flex items-center gap-3 rounded-full border-2 border-black bg-white px-5 py-3 font-semibold"
                      >
                        {Icon && <Icon size={18} />}

                        {tech}
                      </motion.div>
                    );

                  })}

                </div>

              </div>

            </div>
          </motion.div>

        )}

      </AnimatePresence>

    </motion.article>
  );
}