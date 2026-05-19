import { css } from '@linaria/core'

const upcoming = [
  { date: 'Jun 15, 2026', venue: 'Venue Name', city: 'City' },
  { date: 'Jul 20, 2026', venue: 'Another Venue', city: 'City' },
]

const past = [
  { date: 'Mar 10, 2026', venue: 'Past Venue', city: 'City' },
]

export default function Shows() {
  return (
    <section className={showsPage}>
      <h1 className={title}>Shows</h1>

      <h2 className={sectionTitle}>Upcoming</h2>
      <ul className={list}>
        {upcoming.map((show) => (
          <li key={`${show.date}-${show.venue}`} className={item}>
            <span className={date}>{show.date}</span>
            <span className={venue}>
              {show.venue}, {show.city}
            </span>
          </li>
        ))}
      </ul>

      <h2 className={sectionTitle}>Past</h2>
      <ul className={list}>
        {past.map((show) => (
          <li key={`${show.date}-${show.venue}`} className={item}>
            <span className={date}>{show.date}</span>
            <span className={venue}>
              {show.venue}, {show.city}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* --- Stylesheet --- */

const showsPage = css`
  padding: 0.5rem 0;
`

const title = css`
  font-size: 2rem;
  margin: 0 0 1.5rem;
  font-weight: 700;
`

const sectionTitle = css`
  font-size: 1.125rem;
  margin: 0 0 0.75rem;
  font-weight: 600;
`

const list = css`
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
`

const item = css`
  padding: 0.75rem 0;
  border-bottom: 1px solid #e5e5e5;

  &:last-child {
    border-bottom: none;
  }
`

const date = css`
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
`

const venue = css`
  font-size: 0.95rem;
  color: #666;
`
