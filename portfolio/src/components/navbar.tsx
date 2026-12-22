import { Link, NavLink } from 'react-router'
import { logo } from '../assets'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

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

      <div className="group relative col-start-2 row-start-1 justify-self-end md:col-start-3">
        <svg
          aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
          className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-green-400"
        >
          <circle cx="12" cy="12" r="9.5" />
          <ellipse cx="12" cy="12" rx="4" ry="9.5" />
          <path d="M2.5 12h19" />
        </svg>
        <select
          aria-label="Til tanlash"
          defaultValue="uz"
          className="h-11 w-28 cursor-pointer appearance-none rounded-full border border-neutral-700
            bg-neutral-900 pl-12 pr-8 text-sm font-semibold tracking-wide text-white transition-colors
            hover:border-green-500/70 hover:bg-green-950/40 focus-visible:outline-2
            focus-visible:outline-offset-2 focus-visible:outline-green-400 [color-scheme:dark]"
        >
          <option value="uz">UZ</option>
          <option value="en" disabled>EN</option>
          <option value="ru" disabled>RU</option>
        </select>
        <svg
          aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400
            transition-colors group-hover:text-green-400 group-focus-within:text-green-400"
        >
          <path d="m5 8 5 5 5-5" />
        </svg>
      </div>
    </nav>
  )
}

