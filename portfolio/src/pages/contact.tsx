import { useState } from "react";
import { contacts, locationLabel, noticeLabel } from "../data/contact-data";

export function Contact() {
  const [copyMessage, setCopyMessage] = useState("");

  async function copyAddress(name: string, address: string) {
    try {
      await navigator.clipboard.writeText(address);
      setCopyMessage(`${name} manzili nusxalandi.`);
    } catch {
      setCopyMessage(`Manzilni qo‘lda nusxalang: ${address}`);
    }
  }

  return (
    <section lang="uz" className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Bog‘lanish<span className="text-green-500">.</span>
      </h1>
      <p className="mt-5 max-w-lg leading-7 text-neutral-400">
        Loyihangizni muhokama qilmoqchimisiz yoki ish taklifingiz bormi?
        Menga o‘zingizga qulay platformada yozing.
      </p>

      <ul className="mt-10 divide-y divide-neutral-800 border-y border-neutral-800">
        {contacts.map(({ name, address, href, icon }) => (
          <li key={name} className="flex items-center gap-2 sm:gap-5">
            <a
              href={href}
              target={href.startsWith("https:") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-1 items-center gap-3 py-6 transition-colors hover:text-green-400 focus-visible:text-green-400 sm:gap-5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-neutral-900 ring-1 ring-neutral-800 group-hover:ring-green-500/50 sm:size-13">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-medium">{name}</span>
                <span className="block text-sm wrap-anywhere text-neutral-400">{address}</span>
              </span>
              <span aria-hidden="true" className="text-2xl motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <button
              type="button"
              aria-label={`${name} manzilini nusxalash`}
              title="Manzilni nusxalash"
              onClick={() => copyAddress(name, address)}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-green-400"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="8" y="8" width="13" height="13" rx="3" />
                <path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm text-neutral-400">
        <span className="flex items-center gap-2">
          <svg aria-hidden="true" className="size-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {locationLabel}
        </span>
        <span className="flex items-center gap-2 text-green-400">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-green-400 ring-4 ring-green-400/10 motion-safe:animate-pulse"
          />
          {noticeLabel}
        </span>
      </div>
      <p role="status" className="mt-3 text-sm wrap-anywhere text-neutral-300">{copyMessage}</p>
    </section>
  );
}
