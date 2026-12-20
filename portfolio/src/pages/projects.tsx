import { Link } from "react-router";
import { ProjectCover, ProjectMeta, Technologies } from "../components/project-info";
import { projectsData } from "../data/projects-data";

export function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-20">
      <h1 className="mb-10 text-4xl font-bold tracking-tight sm:text-5xl">
        Loyihalarim<span className="text-green-500">.</span>
      </h1>
      {!projectsData.length && <p>Hozircha loyihalar qo‘shilmagan.</p>}
      {projectsData.map((project) => (
        <article key={project.id} className="grid items-center gap-6 border-t border-neutral-800 py-9 md:grid-cols-2 md:gap-10">
          <ProjectCover project={project} />
          <div className="min-w-0 space-y-4 wrap-anywhere">
            <ProjectMeta project={project} />
            <h2 className="text-3xl font-semibold tracking-tight">{project.title}</h2>
            <p className="line-clamp-3 leading-7 text-neutral-400">{project.description}</p>
            <Technologies project={project} />
            <Link
              to={String(project.id)}
              className="inline-block rounded-xl bg-green-500 px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-green-400"
            >
              Batafsil <span className="sr-only">{project.title}</span> →
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
