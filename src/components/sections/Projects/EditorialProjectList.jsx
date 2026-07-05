"use client";

import ProjectRow from "./ProjectRow";

export default function EditorialProjectList({
  projects,
  activeProject,
  setActiveProject,
}) {
  return (
    <div>
      {/* Section Heading */}

      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-blue">
        Selected Work
      </p>

      <h2 className="mb-16 text-5xl font-black uppercase leading-none lg:text-7xl">
        Featured
        <br />
        Projects
      </h2>

      {/* Project List */}

      <div className="border-b border-neutral-300">
        {projects.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            activeProject={activeProject}
            setActiveProject={setActiveProject}
          />
        ))}
      </div>
    </div>
  );
}