
import { Link } from "react-router";
import { ProjectCard } from "../components/project-info";
import { projectsData } from "../data/projects-data";

import { homePageImage } from "../assets";

const featured = projectsData
  .filter((project, index) =>
    project.featured && projectsData.findIndex((item) => item.id === project.id) === index
  )
  .slice(0, 3);

function ButtonArrow() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Home() {
  return (
    <div lang="uz" className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
      <section className="home-intro grid items-center gap-9 py-10 md:grid-cols-[1fr_16rem] md:gap-16 md:py-20">
        <div>
          <h1 className="text-[clamp(2.25rem,5.6vw,3.75rem)] leading-tight font-bold tracking-tight">
            <span className="mb-1 block text-xl font-normal tracking-normal text-neutral-300">Salom, men</span>
            O‘ktam Qulsoatov<span className="text-green-500">.</span>
          </h1>
          <p className="home-role mt-3 w-fit font-mono text-lg text-green-400">Veb-dasturchi</p>
          <p className="mt-5 max-w-md text-lg leading-8 text-neutral-400">
            Biznesingizga mos veb-sayt yarataman. Saytga kirgan mijoz nimani taklif
            qilishingizni, nega aynan sizni tanlash kerakligini va qanday buyurtma
            berishni bir qarashda tushunadi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-3 text-black transition-colors hover:bg-green-400 sm:px-5">
              Loyihalarim <ButtonArrow />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 px-4 py-3 transition-colors hover:border-green-400 hover:text-green-400 sm:px-5">
              Bog‘lanish <ButtonArrow />
            </Link>
          </div>
        </div>
        <div className="row-start-1 aspect-square w-52 justify-self-center overflow-hidden rounded-full
          ring-2 ring-green-400/60 ring-offset-4 ring-offset-neutral-950 md:col-start-2 md:w-full">
          <img
            src={homePageImage}
            alt="O‘ktam Qulsoatov"
            className="size-full origin-top translate-y-[-6.5%] scale-[2.4] object-cover object-[30%_top]"
          />
        </div>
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
