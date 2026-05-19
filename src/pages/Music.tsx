import { css } from '@linaria/core'

const releases = [
  { title: 'Single One', year: '2025', type: 'Single' },
  { title: 'EP Title', year: '2024', type: 'EP' },
  { title: 'Album Name', year: '2023', type: 'Album' },
]

export default function Music() {
  return (
    <section className={musicPage}>
      <h1 className={title}>Music</h1>
      <p className={intro}>Releases and tracks — placeholders for now.</p>
      <ul className={list}>
        {releases.map((release) => (
          <li key={release.title} className={item}>
            <span className={releaseTitle}>{release.title}</span>
            <span className={meta}>
              {release.type} &middot; {release.year}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* --- Stylesheet --- */

const musicPage = css`
  padding: 0.5rem 0;
`

const title = css`
  font-size: 2rem;
  margin: 0 0 0.5rem;
  font-weight: 700;
`

const intro = css`
  margin: 0 0 1.5rem;
  color: #666;
`

const list = css`
  list-style: none;
  margin: 0;
  padding: 0;
`

const item = css`
  padding: 1rem 0;
  border-bottom: 1px solid #e5e5e5;

  &:last-child {
    border-bottom: none;
  }
`

const releaseTitle = css`
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
`

const meta = css`
  font-size: 0.875rem;
  color: #666;
`
