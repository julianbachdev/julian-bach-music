import { NavLink } from 'react-router-dom'
import { css } from '@linaria/core'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/music', label: 'Music', end: false },
  { to: '/shows', label: 'Shows', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const

export default function Nav() {
  return (
    <nav className={nav}>
      <ul className={list}>
        {links.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? activeLink : link)}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/* --- Stylesheet --- */

const nav = css`
  margin-top: 0.5rem;
`

const list = css`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
`

const link = css`
  text-decoration: none;
  color: #444;
  font-size: 0.95rem;

  &:hover {
    color: #000;
  }
`

const activeLink = css`
  text-decoration: none;
  color: #000;
  font-size: 0.95rem;
  font-weight: 600;
`
