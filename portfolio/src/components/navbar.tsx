import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { logo } from '../assets'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

const languages = [
  { code: 'UZ', label: 'O‘zbekcha' },
  { code: 'EN', label: 'English' },
  { code: 'RU', label: 'Русский' },
]

function LanguagePicker() {
  const menu = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      const panel = menu.current
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) {
        panel.open = false
      }
    }

    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  function closeMenu() {
    if (menu.current) {
      menu.current.open = false
      menu.current.querySelector('summary')?.focus()
    }
  }

  return (
    <details
      ref={menu}
      className="group relative z-20 col-start-2 row-start-1 justify-self-end md:col-start-3"
      onKeyDown={(event) => {
        if (event.key === 'Escape') closeMenu()
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
    >
      <summary
        aria-label="Til tanlash, hozirgi til O‘zbekcha"
        className="flex h-11 w-28 cursor-pointer list-none items-center justify-between rounded-full
          border border-neutral-700 bg-neutral-900 px-3.5 text-sm font-semibold tracking-wide
          transition-colors hover:border-green-500/70 hover:bg-green-950/40 group-open:border-green-500/70
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400
          [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-5 text-green-400">
          <circle cx="12" cy="12" r="9.5" />
          <ellipse cx="12" cy="12" rx="4" ry="9.5" />
          <path d="M2.5 12h19" />
        </svg>
        UZ
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className="size-4 text-neutral-400 group-open:rotate-180 group-open:text-green-400 motion-safe:transition-transform">
          <path d="m5 8 5 5 5-5" />
        </svg>
      </summary>
      <ul className="absolute right-0 top-full mt-2 w-52 space-y-1 rounded-2xl border border-neutral-700/80 bg-neutral-900 p-1.5 shadow-xl shadow-black/50">
        {languages.map(({ code, label }) => {
          const current = code === 'UZ'
          return (
            <li key={code}>
              <button
                type="button"
                disabled={!current}
                aria-current={current}
                onClick={closeMenu}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium
                  text-neutral-400 enabled:cursor-pointer enabled:hover:bg-green-500/15
                  aria-current:bg-green-500/10 aria-current:text-green-400 focus-visible:outline-green-400"
              >
                <span className="rounded-md border border-current/25 px-1.5 py-1 font-mono text-xs">{code}</span>
                {label}
                {current && (
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-auto size-4">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </details>
  )
}

export function Navbar() {
  return (
    <nav aria-label="Asosiy menyu" className="mx-auto grid w-full max-w-5xl grid-cols-2 items-center gap-y-4 px-5 py-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
      <Link to="/" className="justify-self-start">
        <img src={logo} alt="O‘ktam Qulsoatov — bosh sahifa" className="w-32 md:w-36" />
      </Link>

      <div className="col-span-2 row-start-2 flex justify-between text-sm sm:justify-center sm:gap-6 sm:text-base md:col-span-1 md:col-start-2 md:row-start-1">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? 'text-green-500' : 'text-gray-400 transition-colors hover:text-white'
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <LanguagePicker />
    </nav>
  )
}

