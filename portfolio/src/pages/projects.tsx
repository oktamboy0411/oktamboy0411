import { ProjectCard } from "../components/project-info";
import { projectsData } from "../data/projects-data";

export function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-20">
      <h1 className="mb-10 text-4xl font-bold tracking-tight sm:text-5xl">
        Loyihalarim<span className="text-green-500">.</span>
      </h1>
      {!projectsData.length && <p>Hozircha loyihalar qo‘shilmagan.</p>}
      {projectsData.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
