import { css } from '@linaria/core'

export default function Contact() {
  return (
    <section className={contactPage}>
      <h1 className={title}>Contact</h1>
      <p className={intro}>
        For bookings, press, and general inquiries:
      </p>
      <ul className={list}>
        <li>
          <a href="mailto:hello@julianbach.com" className={link}>
            hello@julianbach.com
          </a>
        </li>
        <li>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Instagram
          </a>
        </li>
        <li>
          <a
            href="https://spotify.com"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Spotify
          </a>
        </li>
      </ul>
    </section>
  )
}

/* --- Stylesheet --- */

const contactPage = css`
  padding: 0.5rem 0;
`

const title = css`
  font-size: 2rem;
  margin: 0 0 0.5rem;
  font-weight: 700;
`

const intro = css`
  margin: 0 0 1rem;
  color: #666;
`

const list = css`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const link = css`
  color: #1a1a1a;
  text-decoration: underline;

  &:hover {
    color: #444;
  }
`
