export function getAdjacentProjects(projects, currentSlug) {
  const currentIndex = projects.findIndex(
    (project) => project.slug === currentSlug
  );

  console.log(currentSlug);
  console.log(currentIndex);

  return {
    previous:
      currentIndex > 0
        ? projects[currentIndex - 1]
        : null,

    next:
      currentIndex < projects.length - 1
        ? projects[currentIndex + 1]
        : null,
  };
}