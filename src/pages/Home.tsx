import { Link } from 'react-router-dom'
import { css } from '@linaria/core'

export default function Home() {
  return (
    <section className={homePage}>
      <h1 className={title}>Julian Bach</h1>
      <p className={tagline}>Music artist</p>
      <p className={intro}>
        Welcome to julianbach.com — music, shows, and more.
      </p>
      <Link to="/music" className={cta}>
        Listen to music
      </Link>
    </section>
  )
}

/* --- Stylesheet --- */

const homePage = css`
  padding: 0.5rem 0;
`

const title = css`
  font-size: 2.5rem;
  margin: 0 0 0.5rem;
  font-weight: 700;
`

const tagline = css`
  font-size: 1.125rem;
  color: #666;
  margin: 0 0 1.5rem;
`

const intro = css`
  margin: 0 0 1.5rem;
  line-height: 1.6;
`

const cta = css`
  display: inline-block;
  text-decoration: none;
  color: #1a1a1a;
  border: 1px solid #1a1a1a;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.95rem;

  &:hover {
    background: #1a1a1a;
    color: #fff;
  }
`
