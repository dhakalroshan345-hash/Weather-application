import { CloudSun } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import ThemePicker from './ThemePicker'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  return (
    <header className="navbar">
      <NavLink className="brand" to="/" aria-label="Weather App home">
        <span className="brand-mark"><CloudSun size={22} strokeWidth={2} /></span>
        <span>Weather App</span>
      </NavLink>
      <div className="nav-tools">
        <ThemePicker />
        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
