"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

const metrics = [
  {
    value: 6,
    suffix: "+",
    label: "Institute Hostels",
  },
  {
    value: 3,
    suffix: "",
    label: "Production Projects",
  },
  {
    value: 25,
    suffix: "+",
    label: "Technologies",
  },
  {
    value: 1000,
    suffix: "+",
    label: "Hours of Coding",
  },
];

export default function Metrics() {
  return (
    <section className="py-24">

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        {metrics.map((metric, index) => (

          <motion.div
            key={metric.label}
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
              delay: index * 0.12,
            }}
            whileHover={{
              y: -8,
            }}
            className="rounded-3xl border-2 border-black bg-white p-8 transition hover:shadow-[8px_8px_0px_#000]"
          >

            <h3 className="text-6xl font-black uppercase">

              <CountUp
                end={metric.value}
                duration={2}
              />

              {metric.suffix}

            </h3>

            <p className="mt-4 text-sm font-bold uppercase tracking-[0.25em] text-neutral-500">
              {metric.label}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}