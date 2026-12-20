import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { ProjectCover, ProjectMeta, Technologies } from "../components/project-info";
import { projectsData } from "../data/projects-data";

function isProjectLink(url?: string): url is string {
  return !!url && /^https?:\/\//i.test(url) && !url.includes("yourusername");
}

export function ProjectDetails() {
  const { id } = useParams();
  const project = projectsData.find((item) => String(item.id) === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <article className="mx-auto max-w-4xl space-y-7 px-5 py-12 wrap-anywhere sm:px-8 md:py-16">
      <Link to="/projects" className="inline-block text-sm text-neutral-400 hover:text-green-400">
        ← Barcha loyihalar
      </Link>
      {project ? (
        <>
          <header className="space-y-4">
            <ProjectMeta project={project} />
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
          </header>
          <ProjectCover project={project} />
          <h2 className="text-2xl font-semibold">Loyiha haqida</h2>
          <p className="whitespace-pre-line leading-7 text-neutral-300">{project.description}</p>
          <Technologies project={project} />
          <div className="flex flex-wrap gap-4 text-sm font-medium empty:hidden">
            {isProjectLink(project.liveDemoUrl) && (
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer"
                className="rounded-xl bg-green-500 px-5 py-3 text-black hover:bg-green-400">
                Saytni ko‘rish ↗
              </a>
            )}
            {isProjectLink(project.githubUrl) && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="rounded-xl border border-neutral-700 px-5 py-3 hover:border-green-400">
                GitHub’da ko‘rish ↗
              </a>
            )}
          </div>
        </>
      ) : (
        <h1 className="text-3xl font-bold">Loyiha topilmadi</h1>
      )}
    </article>
  );
}
