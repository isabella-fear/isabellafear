import { experience, profile } from './content/profile'

export default function Page() {
  return (
    <div className="coastal-home">
      <div className="directory">
        <header className="intro">
          <h1>{profile.name}</h1>
          <p>I’m an aspiring lawyer interested in law, constitutionalism, and how knowledge is interpreted and built upon over time.</p>
          <nav className="contact-links" aria-label="Contact">
            <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <span className="contact-icon linkedin-icon" aria-hidden="true" />
            </a>
            <a href={'mailto:' + profile.email} aria-label="Email" title="Email">
              <span className="contact-icon email-icon" aria-hidden="true" />
            </a>
          </nav>
        </header>

        <section aria-labelledby="experience-heading" id="experience">
          <h2 id="experience-heading">Experience</h2>
          <ul className="experience-list">
            {experience.map((entry) => (
              <li key={entry.organization}>
                <span className="experience-organization">{entry.organization}</span>
                <span className="experience-details">{entry.role}{' '}<span className="experience-date"><span aria-hidden="true">·</span>{' '}<time dateTime={entry.year}>{entry.year}</time></span></span>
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
