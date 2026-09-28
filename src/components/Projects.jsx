import projects from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <span className="section-label">Projects</span>
      <h2 className="section-heading">I have been working on a range of projects to enhance my proficiency:</h2>
      <p className="section-intro">
        Underneath is a mix of finished work and projects still in progress. I'm
        showing projects that are currently being built as it shows I am actually doing small contributions
        to them rather then waiting for a finished product.
      </p>

      <div className="project-list">
        {projects.map((p) => (
          <article className="project" key={p.title}>
            <div>
              <div className="project-title-row">
                <h3 className="project-title">{p.title}</h3>
                <span
                  className={`project-status ${
                    p.status === 'shipped' ? 'is-shipped' : 'is-progress'
                  }`}
                >
                  {p.status === 'shipped' ? 'shipped' : 'in progress'}
                </span>
              </div>
              <div className="project-period">{p.period}</div>
            </div>

            <div>
              <p className="project-desc">{p.description}</p>
              <ul className="project-stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={p.repo} target="_blank" rel="noreferrer">
                  Source
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    Live demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
