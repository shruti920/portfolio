"use client";

import { useState } from "react";

import projects from "@/data/projects";

import EditorialProjectList from "./EditorialProjectList";
import HoverPreviewPanel from "./HoverPreviewPanel";
import Reveal from "@/components/animations/Reveal";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <Reveal y={80} duration={1.2}>
    <section
      id="projects"
      className="bg-paper py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-24 px-6 lg:grid-cols-2">

        {/* LEFT */}

        <EditorialProjectList
          projects={projects}
          activeProject={activeProject}
          setActiveProject={setActiveProject}
        />

        {/* RIGHT */}

        <div className="hidden lg:block">
          <HoverPreviewPanel
            project={activeProject}
          />
        </div>

      </div>
    </section>
    </Reveal>
  );
}