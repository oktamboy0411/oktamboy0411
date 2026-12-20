
import { Link } from "react-router";
import { ProjectCard } from "../components/project-info";
import { projectsData } from "../data/projects-data";

const photo = import.meta.glob<string>("../assets/about.jpg", {
  eager: true, query: "?url", import: "default",
})["../assets/about.jpg"];

const featured = projectsData
  .filter((project, index) =>
    project.featured && projectsData.findIndex((item) => item.id === project.id) === index
  )
  .slice(0, 3);

function Portrait() {
  return (
    <div className="relative row-start-1 grid size-28 place-items-center md:col-start-2 md:size-full md:aspect-square md:h-auto">
      <svg aria-hidden="true" viewBox="0 0 320 320" className="absolute inset-0 size-full text-green-400">
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse key={i} cx="160" cy="160" rx="155" ry="113"
            transform={`rotate(${i * 7.5} 160 160)`}
            fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".8" />
        ))}
        <circle cx="268" cy="68" r="5" fill="currentColor" />
      </svg>
      {photo ? (
        <img src={photo} alt="O‘ktam Qulsoatov" className="size-[70%] rounded-full object-cover" />
      ) : (
        <span aria-hidden="true" className="grid size-[70%] place-items-center rounded-full bg-linear-to-br from-green-950 to-neutral-950 text-3xl font-bold tracking-tighter text-green-400 md:text-6xl lg:text-7xl">
          O‘Q
        </span>
      )}
    </div>
  );
}

export function Home() {
  return (
    <div lang="uz" className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
      <section className="home-intro grid items-center gap-6 py-10 md:grid-cols-[1fr_34%] md:gap-10 md:py-20">
        <div>
          <h1 className="text-[clamp(2.25rem,5.6vw,3.75rem)] leading-tight font-bold tracking-tight">
            <span className="mb-1 block text-xl font-normal tracking-normal text-neutral-300">Salom, men</span>
            O‘ktam Qulsoatov<span className="text-green-500">.</span>
          </h1>
          <p className="home-role mt-3 w-fit font-mono text-lg text-green-400">Veb-dasturchi</p>
          <p className="mt-5 max-w-md text-lg leading-8 text-neutral-400">
            React va TypeScript yordamida telefon va kompyuterda ishlatish qulay bo‘lgan veb-ilovalar yarataman.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <Link to="/projects" className="rounded-xl bg-green-500 px-5 py-3 text-black transition-colors hover:bg-green-400">
              Loyihalarim ↗
            </Link>
            <Link to="/contact" className="rounded-xl border border-neutral-700 px-5 py-3 transition-colors hover:border-green-400 hover:text-green-400">
              Bog‘lanish →
            </Link>
          </div>
        </div>
        <Portrait />
      </section>

      {featured.length > 0 && (
        <section className="border-t border-neutral-800 pt-10">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Tanlangan loyihalar<span className="text-green-500">.</span>
            </h2>
            <Link to="/projects" className="text-sm text-green-400 hover:underline">Barchasi →</Link>
          </div>
          {featured.map((project) => (
            <div key={project.id} className="home-project">
              <ProjectCard project={project} heading="h3" />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
