import { useState } from "react";
import type { projectsData } from "../data/projects-data";

type Props = { project: (typeof projectsData)[number] };

const statuses = {
  completed: "Yakunlangan",
  "in-progress": "Jarayonda",
  planned: "Rejada",
};

export function ProjectCover({ project }: Props) {
  const [failedUrl, setFailedUrl] = useState("");

  return (
    <div className="grid aspect-video place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-green-950 via-emerald-950 to-neutral-950">
      {project.imageUrl && failedUrl !== project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.title + " — loyiha ko‘rinishi"}
          onError={() => setFailedUrl(project.imageUrl)}
          className="size-full object-cover"
        />
      ) : (
        <div aria-hidden="true" className="w-3/4 -rotate-3 rounded-xl border border-white/15 bg-neutral-950/85 shadow-2xl">
          <div className="flex gap-1.5 border-b border-white/10 p-3">
            <span className="size-2 rounded-full bg-green-400" />
            <span className="size-2 rounded-full bg-white/30" />
            <span className="size-2 rounded-full bg-white/15" />
          </div>
          <div className="flex items-center gap-4 p-[9%]">
            <span className="font-mono text-3xl font-bold text-green-400 sm:text-5xl">&lt;/&gt;</span>
            <div className="flex-1 space-y-2">
              <div className="h-1.5 rounded bg-green-300/60" />
              <div className="h-1.5 w-2/3 rounded bg-white/25" />
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectMeta({ project }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-400">
      {project.featured && <span className="text-green-400">★ Tanlangan</span>}
      {project.status && <span>{statuses[project.status]}</span>}
      {project.year && <span>{project.year}</span>}
    </div>
  );
}

export function Technologies({ project }: Props) {
  if (!project.technologies?.length) return null;
  return (
    <ul aria-label="Texnologiyalar" className="flex flex-wrap gap-2">
      {project.technologies.map((name) => (
        <li key={name} className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-sm text-neutral-300">
          {name}
        </li>
      ))}
    </ul>
  );
}
