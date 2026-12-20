import { Link } from "react-router";

const files = import.meta.glob<string>(
  ["../assets/about.jpg", "../assets/oktam-cv.pdf"],
  { eager: true, query: "?url", import: "default" },
);
const photo = files["../assets/about.jpg"];
const cv = files["../assets/oktam-cv.pdf"];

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
            Salom! Men O‘ktamman. React va TypeScript yordamida telefon va
            kompyuterda ishlatish qulay bo‘lgan veb-saytlar yarataman.
          </p>
          <p className="mt-3">
            Menga dizaynni kodga aylantirish yoqadi. Avval sahifaning asosiy
            qismlarini chizib olaman, keyin ularni qayta ishlatish mumkin
            bo‘lgan komponentlarga ajrataman. Shu portfolioni ham shunday qurdim.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-neutral-300 [&_a:hover]:text-green-400">
            <a href="https://github.com/oktamboy0411">GitHub ↗</a>
            <a href="https://t.me/OkTaM_bOy_0411">Telegram ↗</a>
            <a href="https://www.instagram.com/_oktam_qulsoatov_coder_0411_/">Instagram ↗</a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-medium">
            <Link to="/projects" className="rounded-xl bg-green-500 px-5 py-3 text-black hover:bg-green-400">
              Loyihalarim →
            </Link>
            {cv ? (
              <a href={cv} download="Oktam-Qulsoatov-CV.pdf" className="hover:text-green-400">
                Rezyumeni yuklab olish ↓
              </a>
            ) : (
              <a href="https://t.me/OkTaM_bOy_0411" className="hover:text-green-400">
                Rezyumeni so‘rash ↗
              </a>
            )}
          </div>
        </div>

        {photo ? (
          <img
            src={photo}
            alt="O‘ktam Qulsoatov"
            className="row-start-1 aspect-square w-36 rounded-3xl object-cover md:col-start-2 md:w-full"
          />
        ) : (
          <div
            aria-hidden="true"
            className="relative row-start-1 grid aspect-square w-32 place-items-center overflow-hidden
              rounded-3xl border border-green-400/20 bg-linear-to-br from-green-950 to-neutral-950
              text-5xl font-bold tracking-tighter text-green-400 md:col-start-2 md:w-full md:text-8xl"
          >
            <span className="absolute size-4/5 rounded-full border border-green-400/15" />
            O‘Q
          </div>
        )}
      </header>

      <section className="mt-14 border-t border-neutral-800 py-10">
        <h2>Texnologiyalar</h2>
        <div className="mt-7 space-y-5">
          {[
            { title: "Interfeys", tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Redux", "Tailwind CSS"] },
            { title: "Server tomoni", tools: ["Node.js", "C#"] },
            { title: "Ish vositalari", tools: ["Git", "GitHub", "Figma", "Vite"] },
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
          <div className="mt-6 border-l-2 border-green-500 pl-5">
            <span className="text-sm text-green-400">2026 — hozirgacha</span>
            <h3 className="mt-2 text-lg">Shaxsiy portfolio</h3>
            <p className="mt-2">
              React Router orqali sahifalarni bog‘ladim. Tailwind CSS yordamida
              sahifalarni turli ekran o‘lchamlariga mosladim.
            </p>
          </div>
        </section>
        <section>
          <h2>Ta’lim</h2>
          <div className="mt-6 border-l-2 border-green-500 pl-5">
            <span className="text-sm text-green-400">Mustaqil ta’lim</span>
            <h3 className="mt-2 text-lg">Veb-dasturlash</h3>
            <p className="mt-2">
              JavaScript va TypeScript’ni amaliy loyihalar orqali o‘rganaman.
              Hozir React komponentlari va sahifalar orasidagi navigatsiya
              ustida ishlayapman.
            </p>
          </div>
        </section>
      </div>

      <div className="grid gap-10 py-10 md:grid-cols-2">
        <section>
          <h2>Sertifikatlar</h2>
          <ul className="mt-5 space-y-4">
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
        <section>
          <h2>Tillar</h2>
          <dl className="mt-5 space-y-4 [&_div]:flex [&_div]:justify-between [&_dd]:text-neutral-400">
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
        <Link to="/contact" className="font-medium text-green-400 hover:text-green-300">
          Men bilan bog‘lanish →
        </Link>
      </section>
    </article>
  );
}
