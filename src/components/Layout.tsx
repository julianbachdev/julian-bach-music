import { Outlet, Link } from 'react-router-dom'
import { css } from '@linaria/core'
import Nav from './Nav'

export default function Layout() {
  const year = new Date().getFullYear()

  return (
    <div className={page}>
      <header className={header}>
        <Link to="/" className={siteTitle}>
          Julian Bach
        </Link>
        <Nav />
      </header>
      <main className={main}>
        <Outlet />
      </main>
      <footer className={footer}>
        <p className={copyright}>
          &copy; {year} Julian Bach. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

/* --- Stylesheet --- */

const page = css`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const header = css`
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e5e5e5;
`

const siteTitle = css`
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  color: #1a1a1a;

  &:hover {
    color: #333;
  }
`

const main = css`
  flex: 1;
  padding: 2rem;
  max-width: 720px;
  width: 100%;
  margin: 0 auto;
`

const footer = css`
  padding: 1.5rem 2rem;
  border-top: 1px solid #e5e5e5;
  text-align: center;
`

const copyright = css`
  margin: 0;
  font-size: 0.875rem;
  color: #666;
`
