import { Link, NavLink } from 'react-router'
import logo from '../assets/logo.png'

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

      <select
        aria-label="Til tanlash"
        defaultValue="uz"
        className="col-start-2 row-start-1 cursor-pointer justify-self-end rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:border-green-500 focus-visible:outline-green-500 md:col-start-3"
      >
        <option value="uz">UZ</option>
        <option value="en" disabled>EN</option>
        <option value="ru" disabled>RU</option>
      </select>
    </nav>
  )
}

