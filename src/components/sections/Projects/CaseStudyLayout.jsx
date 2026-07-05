"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CaseStudyLayout({
  project,
  previous,
  next,
}) {
  return (
    <main className="bg-paper text-ink">

      {/* ================= HERO ================= */}

      <section className="border-b-2 border-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue">
            {project.year} • Case Study
          </p>

          <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] md:text-7xl lg:text-8xl">
            {project.title}
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-neutral-600">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-4">

            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-black px-6 py-4 font-semibold text-white transition hover:scale-105"
            >
              Live Demo

              <ArrowUpRight size={18} />
            </a>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-black px-6 py-4 font-semibold transition hover:bg-black hover:text-white"
              >
                GitHub
              </a>
            )}

          </div>

        </div>
      </section>

      {/* ================= HERO IMAGE ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[16/9] overflow-hidden rounded-3xl border-2 border-black"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            className="object-cover"
          />
        </motion.div>

      </section>

      {/* ================= OVERVIEW ================= */}

      <section className="mx-auto grid max-w-7xl gap-16 border-t-2 border-black px-6 py-20 lg:grid-cols-3">

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-400">
            Overview
          </p>
        </div>

        <div className="lg:col-span-2">
          <p className="text-xl leading-9">
            {project.overview}
          </p>
        </div>

      </section>

      {/* ================= PROBLEM ================= */}

      <section className="mx-auto grid max-w-7xl gap-16 border-t border-neutral-300 px-6 py-20 lg:grid-cols-3">

        <div>
          <h2 className="text-3xl font-black uppercase">
            Problem
          </h2>
        </div>

        <div className="lg:col-span-2">
          <p className="text-lg leading-9 text-neutral-600">
            {project.problem}
          </p>
        </div>

      </section>

      {/* ================= SOLUTION ================= */}

      <section className="mx-auto grid max-w-7xl gap-16 border-t border-neutral-300 px-6 py-20 lg:grid-cols-3">

        <div>
          <h2 className="text-3xl font-black uppercase">
            Solution
          </h2>
        </div>

        <div className="lg:col-span-2">
          <p className="text-lg leading-9 text-neutral-600">
            {project.solution}
          </p>
        </div>

      </section>

      {/* ================= FEATURES ================= */}

      <section className="mx-auto max-w-7xl border-t border-neutral-300 px-6 py-20">

        <h2 className="mb-10 text-4xl font-black uppercase">
          Key Features
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          {project.features.map((feature, index) => (

            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              className="rounded-2xl border-2 border-black bg-white p-8"
            >

              <p className="mb-3 text-sm font-bold text-red">
                {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="text-xl font-bold">
                {feature}
              </h3>

            </motion.div>

          ))}

        </div>

      </section>

      {/* ================= TECH ================= */}

      <section className="mx-auto max-w-7xl border-t border-neutral-300 px-6 py-20">

        <h2 className="mb-10 text-4xl font-black uppercase">
          Tech Stack
        </h2>

        <div className="flex flex-wrap gap-4">

          {project.tech.map((tech) => (

            <span
              key={tech}
              className="rounded-full border-2 border-black px-5 py-3 font-semibold"
            >
              {tech}
            </span>

          ))}

        </div>

      </section>

      {/* ================= CHALLENGES ================= */}

<section className="mx-auto max-w-7xl border-t border-neutral-300 px-6 py-20">

  <h2 className="mb-10 text-4xl font-black uppercase">
    Challenges
  </h2>

  <div className="space-y-5">

    {project.challenges.map((challenge) => (

      <div
        key={challenge}
        className="rounded-xl border border-neutral-300 bg-white p-6"
      >
        {challenge}
      </div>

    ))}

  </div>

</section>

{/* ================= LEARNINGS ================= */}

<section className="mx-auto max-w-7xl border-t border-neutral-300 px-6 py-20">

  <h2 className="mb-10 text-4xl font-black uppercase">
    Learnings
  </h2>

  <div className="flex flex-wrap gap-4">

    {project.learnings.map((item) => (

      <span
        key={item}
        className="rounded-full bg-blue px-5 py-3 font-semibold text-white"
      >
        {item}
      </span>

    ))}

  </div>

</section>

{/* ================= RESULTS ================= */}

<section className="mx-auto max-w-7xl border-t border-neutral-300 px-6 py-20">

  <h2 className="mb-10 text-4xl font-black uppercase">
    Impact
  </h2>

  <div className="grid gap-6 md:grid-cols-3">

    {project.results.map((item) => (

      <div
        key={item}
        className="rounded-2xl border-2 border-black bg-yellow p-8"
      >
        <p className="font-semibold">
          {item}
        </p>
      </div>

    ))}

  </div>

</section>


{/* ================= NEXT PROJECT ================= */}

<section className="border-t-2 border-black">
  <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-2">

    {previous ? (
      <Link
        href={`/projects/${previous.slug}`}
        className="group rounded-3xl border-2 border-black p-8 transition hover:bg-black hover:text-white"
      >
        <p className="mb-3 text-xs uppercase tracking-[0.3em]">
          Previous Project
        </p>

        <h3 className="text-3xl font-black uppercase">
          {previous.title}
        </h3>

        <p className="mt-4 opacity-70">
          {previous.subtitle}
        </p>
      </Link>
    ) : (
      <div />
    )}

    {next ? (
      <Link
        href={`/projects/${next.slug}`}
        className="group rounded-3xl border-2 border-black p-8 text-right transition hover:bg-black hover:text-white"
      >
        <p className="mb-3 text-xs uppercase tracking-[0.3em]">
          Next Project
        </p>

        <h3 className="text-3xl font-black uppercase">
          {next.title}
        </h3>

        <p className="mt-4 opacity-70">
          {next.subtitle}
        </p>
      </Link>
    ) : (
      <div />
    )}
  </div>
</section>
    </main>
  );
}