"use client";

import { useState } from "react";

import Reveal from "@/components/animations/Reveal";

import skills from "./skillsData";
import SkillCategory from "./SkillCategory";

export default function Skills() {
  const [openCategory, setOpenCategory] = useState(
    skills[0].category
  );

  return (
    <Reveal>
      <section
        id="skills"
        className="border-t-2 border-black bg-paper py-28"
      >
        <div className="mx-auto max-w-7xl px-6">

          {/* Heading */}

          <div className="mb-20">

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red">
              My Toolkit
            </p>

            <h2 className="max-w-4xl text-5xl font-black uppercase leading-none md:text-7xl">
              Technologies I Build With
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-600">
              I enjoy building full-stack products that combine
              clean design, scalable engineering and intelligent
              AI systems. My toolkit keeps evolving as I explore
              new technologies and solve more complex problems.
            </p>

          </div>

          {/* Categories */}

          {skills.map((category) => (
            <SkillCategory
              key={category.category}
              {...category}
              isOpen={openCategory === category.category}
              onToggle={() =>
                setOpenCategory(
                  openCategory === category.category
                    ? ""
                    : category.category
                )
              }
            />
          ))}

        </div>
      </section>
    </Reveal>
  );
}