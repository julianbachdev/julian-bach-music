import { css } from '@linaria/core'

export default function About() {
  return (
    <section className={aboutPage}>
      <h1 className={title}>About</h1>
      <p className={bio}>
        Julian Bach is a music artist. This is a placeholder bio — add your
        story, influences, and background here.
      </p>
    </section>
  )
}

/* --- Stylesheet --- */

const aboutPage = css`
  padding: 0.5rem 0;
`

const title = css`
  font-size: 2rem;
  margin: 0 0 1rem;
  font-weight: 700;
`

const bio = css`
  margin: 0;
  line-height: 1.7;
  color: #333;
`
