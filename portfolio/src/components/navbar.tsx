import { NavLink } from 'react-router'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

export function Navbar() {
  return (
    <nav className="flex justify-center gap-6 py-5">
      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }: { isActive: boolean }) =>
            isActive
              ? 'text-green-500'
              : 'text-gray-400 hover:text-white transition-colors'
          }
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  )
}

