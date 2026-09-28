export default function Experience() {
  return (
    <section id="experience" className="section">
      <span className="section-label">Experience</span>
      <h2 className="section-heading">Where I've put the time in</h2>
      <p className="section-intro">
        I haven't had a formal software role yet. This is what I've
        been doing instead, and it's what I'd bring to a first one.
      </p>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-period">2023 — Present</div>
          <div className="timeline-title">
            MEng Software Engineering — Heriot-Watt University
          </div>
          <p className="timeline-body">
            [A sentence or two on relevant coursework, modules, or
            group projects — compilers, algorithms, systems, whatever
            is most relevant to the roles you're applying for.]
          </p>
        </div>

        <div className="timeline-item">
          <div className="timeline-period">2026 — Present</div>
          <div className="timeline-title">
            Building a compiler from scratch in Python
          </div>
          <p className="timeline-body">
            Working through a lexer, parser, and interpreter for a
            small language in Java, largely to understand how the
            tools I use every day actually work under the hood.
          </p>
        </div>

        <div className="timeline-item">
          <div className="timeline-period">Ongoing</div>
          <div className="timeline-title">DSA practice for technical interviews</div>
          <p className="timeline-body">
            I am working through NeetCode problems regularly and keeping
            solutions in a public repository as a record of practice for technical interviews.
          </p>
        </div>
      </div>

      <p className="experience-note">
        I am looking for a placement in the tech industry that would last 
        3-6 months, starting from June 2027. I am looking for software development
        roles, but I am also interested in doing environments for graphics.
      </p>
    </section>
  )
}
