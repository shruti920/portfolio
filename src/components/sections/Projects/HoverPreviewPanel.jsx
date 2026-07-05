"use client";

import AnimatedImageReveal from "./AnimatedImageReveal";
import TechStackAnimation from "./TechStackAnimation";
import { ArrowUpRight } from "lucide-react";

export default function HoverPreviewPanel({ project }) {
  if (!project) return null;

  return (
    <aside className="sticky top-28">

      <div className="overflow-hidden rounded-3xl border-2 border-black bg-white">

        {/* Project Image */}
        <AnimatedImageReveal project={project} />

        {/* Content */}
        <div className="space-y-6 p-8">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
              {project.year}
            </p>

            <h3 className="mt-2 text-4xl font-black uppercase leading-none">
              {project.title}
            </h3>

            <p className="mt-3 text-neutral-600">
              {project.overview}
            </p>

          </div>

          {/* Highlights */}

          <div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-neutral-400">
              Highlights
            </p>

            <ul className="space-y-2">

              {project.highlights.map((item) => (

                <li
                  key={item}
                  className="flex items-center gap-3"
                >

                  <span className="h-2 w-2 rounded-full bg-red" />

                  <span className="text-sm">
                    {item}
                  </span>

                </li>

              ))}

            </ul>

          </div>

          {/* Tech */}

          <TechStackAnimation
  tech={project.tech}
  accent={project.accent}
/>

          {/* Buttons */}

          <div className="flex gap-3 pt-2">

            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:scale-105"
            >
              Live Demo

              <ArrowUpRight size={18} />

            </a>

            {project.github && (

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-black px-5 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
              >
                GitHub
              </a>

            )}

          </div>

        </div>

      </div>

    </aside>
  );
}