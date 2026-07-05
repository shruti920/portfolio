import { notFound } from "next/navigation";

import projects from "@/data/projects";
import CaseStudyLayout from "@/components/sections/Projects/CaseStudyLayout";
import { getAdjacentProjects } from "@/components/sections/Projects/DynamicRoutes";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Shruti Gupta`,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(
    projects,
    slug
  );

  return (
    <CaseStudyLayout
      project={project}
      previous={previous}
      next={next}
    />
  );
}