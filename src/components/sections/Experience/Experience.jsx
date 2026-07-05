"use client";

import { motion } from "framer-motion";

import experience from "./experienceData";
import ExperienceCard from "./ExperienceCard";
import Metrics from "./Metrics";
import CurrentlyBuilding from "./CurrentlyBuilding";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t-2 border-black bg-paper py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >

          <p className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-red">
            Experience
          </p>

          <h2 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] md:text-7xl">
            Building Software.
            <br />
            Solving Problems.
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-600">
            My journey through full-stack development, AI, and
            production-ready applications. Every experience reflects
            a focus on building software that delivers measurable
            impact and scales effectively.
          </p>

        </motion.div>

        {/* Experience Cards */}

        <div className="space-y-10">

          {experience.map((item, index) => (
            <ExperienceCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}

        </div>

        {/* Metrics */}

        <Metrics />

        {/* Current Focus */}

        <CurrentlyBuilding />

      </div>
    </section>
  );
}