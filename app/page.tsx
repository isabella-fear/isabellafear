import { experience, profile } from './content/profile'

export default function Page() {
  return (
    <div className="coastal-home">
      <div className="directory">
        <header className="intro" id="about">
          <h1>{profile.name}</h1>
          <p>I’m an aspiring lawyer interested in law, constitutionalism, and how knowledge is interpreted and built upon over time.</p>
        </header>

        <section aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <ul className="directory-links">
            <li><a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={'mailto:' + profile.email}>Email</a></li>
          </ul>
        </section>

        <section aria-labelledby="experience-heading" id="experience">
          <h2 id="experience-heading">Experience</h2>
          <ul className="experience-list">
            {experience.map((entry) => (
              <li key={entry.organization}>
                <span className="experience-organization">{entry.organization}</span>
                <time className="experience-year" dateTime={entry.year}>{entry.year}</time>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-heading" id="projects">
          <h2 id="projects-heading">Projects</h2>
          <ul className="directory-links">
            <li>Photography</li>
          </ul>
        </section>
      </div>
      <picture className="coastal-art">
        <source media="(max-width: 700px)" srcSet="/studies/coast-mobile.webp" width={710} height={887} />
        <img src="/studies/coast-desktop.webp" width={1774} height={887} alt="A sage-green ink illustration of surfers among breaking waves beneath a distant mountain." fetchPriority="high" />
      </picture>
    </div>
  )
}
