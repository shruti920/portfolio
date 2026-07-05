"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Bot,
  Database,
  Cpu,
  Boxes,
  GitBranch,
} from "lucide-react";

const items = [
  {
    title: "AI Agents",
    icon: Bot,
  },
  {
    title: "RAG Systems",
    icon: Database,
  },
  {
    title: "FastAPI",
    icon: Boxes,
  },
  {
    title: "LLMs",
    icon: Brain,
  },
  {
    title: "Deep Learning",
    icon: Cpu,
  },
  {
    title: "Open Source",
    icon: GitBranch,
  },
];

export default function CurrentlyBuilding() {
  return (
    <section className="border-t-2 border-black py-28">

      <div className="mb-14">

        <p className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-blue">
          Current Focus
        </p>

        <h2 className="text-5xl font-black uppercase md:text-7xl">
          Currently
          <br />
          Building
        </h2>

      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {items.map((item, index) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="group rounded-3xl border-2 border-black bg-white p-8 transition hover:shadow-[8px_8px_0px_#000]"
            >

              <Icon
                size={34}
                className="mb-8 transition group-hover:rotate-6"
              />

              <h3 className="text-2xl font-black uppercase">
                {item.title}
              </h3>

            </motion.div>
          );
        })}

      </div>

    </section>
  );
}