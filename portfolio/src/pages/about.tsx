import { Link } from "react-router";
import { aboutImage, resume } from "../assets";
import { ButtonArrow } from "../components";

export function About() {
  return (
    <article
      lang="uz"
      className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-20
        [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight
        [&_h3]:font-medium [&_p]:leading-7 [&_p]:text-neutral-400
        [&_a]:transition-colors"
    >
      <header className="grid items-center gap-9 md:grid-cols-[1fr_16rem] md:gap-16">
        <div>
          <div className="mb-5 flex items-center gap-3 text-sm font-medium text-green-400">
            <span className="h-px w-8 bg-green-500" />
            Men haqimda
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            O‘ktam Qulsoatov<span className="text-green-500">.</span>
          </h1>
          <div className="mt-3 text-lg text-neutral-300">
            Veb-dasturchi · O‘zbekiston
          </div>
          <p className="mt-6">
            Siz ishingiz bilan band bo‘lganingizda ham mijozlar xizmatlaringiz
            bilan tanishib, buyurtma qoldira oladigan sayt yarataman.
          </p>
          <p className="mt-3">
            Eng yaxshi ishlaringizni, narxlaringizni va mijozlaringiz fikrlarini
            bir joyga jamlayman. Shunda har safar surat va narxlarni alohida
            yuborishingizga hojat qolmaydi. Bitta havola kifoya.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-base/5 font-medium
            [&_a]:inline-flex [&_a]:items-center [&_a]:justify-center [&_a]:gap-2
            [&_a]:rounded-xl [&_a]:px-4 [&_a]:py-3">
            <a href={resume} download="Oktam-Qulsoatov-Rezyume.pdf"
              className="bg-green-500 text-black hover:bg-green-400">
              Rezyumeni yuklab olish <ButtonArrow down />
            </a>
            <Link to="/contact" className="border border-neutral-700 hover:border-green-400 hover:text-green-400">
              Bog‘lanish <ButtonArrow />
            </Link>
            <Link to="/projects" className="border border-neutral-700 hover:border-green-400 hover:text-green-400">
              Loyihalarim <ButtonArrow />
            </Link>
          </div>
        </div>

        <div className="row-start-1 aspect-[4/5] w-52 justify-self-center overflow-hidden rounded-3xl
          ring-2 ring-green-400/60 ring-offset-4 ring-offset-neutral-950 md:col-start-2 md:w-full">
          <img
            src={aboutImage}
            alt="O‘ktam Qulsoatov sun’iy intellekt xakatonida"
            className="size-full -translate-x-[6%] scale-[1.16] object-cover object-[center_17%]"
          />
        </div>
      </header>

      <section className="mt-14 border-t border-neutral-800 py-10">
        <h2>Texnologiyalar</h2>
        <div className="mt-7 space-y-5">
          {[
            { title: "Dasturlash tillari", tools: ["JavaScript", "TypeScript"] },
            { title: "Interfeys", tools: ["React", "Next.js", "React Router", "Tailwind CSS"] },
            { title: "Holat va API", tools: ["Redux Toolkit", "RTK Query", "REST API"] },
            { title: "Server tomoni", tools: ["Node.js", "Express.js", "NestJS"] },
            { title: "Ish vositalari", tools: ["Vite", "Git", "GitHub", "Figma", "Oxlint", "Vercel"] },
          ].map(({ title, tools }) => (
            <div key={title} className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <h3 className="text-neutral-400">{title}</h3>
              <ul className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li key={tool} className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-sm">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-10 border-y border-neutral-800 py-10 md:grid-cols-2">
        <section>
          <h2>Ish tajribasi</h2>
          <ol className="mt-6 space-y-6">
            <li className="border-l-2 border-green-500 pl-5">
              <span className="text-sm text-green-400">2024-yil oktabr — 2025-yil fevral</span>
              <h3 className="mt-2 text-lg">O‘qituvchi · TenX</h3>
              <p className="mt-2">
                Mavzularni sodda misollar bilan tushuntirdim va o‘quvchilarga
                topshiriqlarni mustaqil bajarishni o‘rgatdim.
              </p>
            </li>
            <li className="border-l-2 border-green-500 pl-5">
              <span className="text-sm text-green-400">2025-yil sentabr — 2026-yil avgust</span>
              <h3 className="mt-2 text-lg">Dasturchi · Record Mir</h3>
              <p className="mt-2">
                5 dan ortiq loyihada qatnashdim va bu loyihalarning asosiy
                funksiyalarini ishlab chiqdim. Shu jarayonda backend dasturlashni
                hamda frontend va backendni o‘zaro bog‘lashni o‘rgandim.
              </p>
            </li>
            <li className="border-l-2 border-green-500 pl-5">
              <span className="text-sm text-green-400">2026-yil noyabr · 1 oy mobaynida</span>
              <h3 className="mt-2 text-lg">O‘qituvchi · Record Mir</h3>
              <p className="mt-2">
                Amaliy mashg‘ulotlarda o‘quvchilar bilan birga topshiriqlarni
                tahlil qildim va xatolarni qanday tuzatishni ko‘rsatdim.
              </p>
            </li>
          </ol>
        </section>
        <section>
          <h2>Ta’lim</h2>
          <ol className="mt-6 space-y-6">
            <li className="border-l-2 border-green-500 pl-5">
              <span className="text-sm text-green-400">2011–2022-yillar</span>
              <h3 className="mt-2 text-lg">O‘rta ta’lim</h3>
              <p className="mt-2">Umumta’lim maktabini tamomladim.</p>
            </li>
            <li className="border-l-2 border-green-500 pl-5">
              <span className="text-sm text-green-400">2022–2026-yillar</span>
              <h3 className="mt-2 text-lg">Termiz davlat universiteti</h3>
              <p className="mt-2">
                Axborot texnologiyalari fakultetida «Kompyuter ilmlari va dasturlash texnologiyalari»
                yo‘nalishida tahsil oldim.
              </p>
            </li>
            <li className="border-l-2 border-green-500 pl-5">
              <span className="text-sm text-green-400">2023–2024-yillar · 1 yil</span>
              <h3 className="mt-2 text-lg">Frontend dasturlash · TenX</h3>
              <p className="mt-2">
                Universitetda o‘qish bilan birga TenX’da frontend dasturlash
                kursida tahsil oldim.
              </p>
            </li>
          </ol>
        </section>
      </div>

      <div className="grid gap-8 pt-10 pb-5">
        <section>
          <h2>Sertifikatlar</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 md:gap-10">
            <li>
              <h3>Frontend dasturlash asoslari</h3>
              <p className="text-sm">Namuna · O‘quv markazi, 2025</p>
            </li>
            <li>
              <h3>JavaScript asoslari</h3>
              <p className="text-sm">Namuna · Onlayn kurs, 2024</p>
            </li>
          </ul>
        </section>
        <section className="grid gap-3 border-t border-neutral-800 pt-5 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-8">
          <h2 className="flex items-center gap-2">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 text-green-400"
              fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9.5" />
              <ellipse cx="12" cy="12" rx="4" ry="9.5" />
              <path d="M2.5 12h19" />
            </svg>
            Tillar
          </h2>
          <dl className="grid grid-cols-3 divide-x divide-neutral-800 rounded-xl border border-neutral-800 bg-neutral-900/60 py-3
            text-center text-sm [&_div]:flex [&_div]:flex-col [&_div]:items-center [&_div]:gap-1
            md:[&_div]:flex-row md:[&_div]:justify-center md:[&_div]:gap-2
            [&_dt]:font-medium [&_dd]:text-xs [&_dd]:text-green-400
            md:[&_dd]:rounded-full md:[&_dd]:bg-green-400/10 md:[&_dd]:px-2 md:[&_dd]:py-1">
            <div><dt>O‘zbek tili</dt><dd>Ona tilim</dd></div>
            <div><dt>Ingliz tili</dt><dd>O‘rta daraja</dd></div>
            <div><dt>Rus tili</dt><dd>Boshlang‘ich daraja</dd></div>
          </dl>
        </section>
      </div>

      <section className="border-t border-neutral-800 py-10">
        <h2>Qiziqishlarim</h2>
        <p className="mt-4 max-w-2xl">
          Bo‘sh vaqtimda ochiq kodli loyihalarni o‘rganaman, Figma’da yangi
          dizaynlarni sinab ko‘raman va sun’iy intellekt haqida o‘qiyman.
        </p>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-neutral-900 p-6 sm:p-8">
        <h2>Birga loyiha qilamizmi?</h2>
        <Link to="/contact" className="inline-flex items-center gap-2 text-base/5 font-medium text-green-400 hover:text-green-300">
          Men bilan bog‘lanish <ButtonArrow />
        </Link>
      </section>
    </article>
  );
}
