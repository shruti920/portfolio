"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

import SkillCard from "./SkillCard";
import SkillMeter from "./SkillMeter";

export default function SkillCategory({
  category,
  level,
  description,
  items,
  isOpen,
  onToggle,
}) {
  return (
    <div className="border-b-2 border-black py-8">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between"
      >
        <div className="text-left">
          <h3 className="text-3xl font-black uppercase">
            {category}
          </h3>

          <p className="mt-2 max-w-2xl text-neutral-600">
            {description}
          </p>
        </div>

        <motion.div
          animate={{
            rotate: isOpen ? 180 : 0,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <SkillMeter level={level} />

            <div className="mt-8 flex flex-wrap gap-4">
              {items.map((skill) => (
                <SkillCard
                  key={skill}
                  skill={skill}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}