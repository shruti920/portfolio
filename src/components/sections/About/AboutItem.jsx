"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

export default function AboutItem({
  item,
  active,
  setActive,
}) {
  const open = active === item.id;

  return (
    <motion.div
      layout
      className="border-b border-neutral-300 py-8"
    >
      <button
        onClick={() => setActive(open ? null : item.id)}
        className="flex w-full items-center justify-between text-left"
      >
        <h3 className="text-4xl font-black">
          {item.title}
        </h3>

        {open ? <X size={32} /> : <Plus size={32} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            layout
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="overflow-hidden"
          >
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
              {item.content}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-blue/10 px-4 py-2 text-sm font-medium text-blue"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
