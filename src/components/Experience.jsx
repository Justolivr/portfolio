export default function Experience() {
  return (
    <section id="experience" className="section">
      <span className="section-label">Experience</span>
      <h2 className="section-heading">What I'm accomplishing:</h2>
      <p className="section-intro">
        As I haven't had a formal software internship yet, this is what I've
        been doing instead, and I would bring these skills to the next step in my career.
      </p>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-period">2023 — Present</div>
          <div className="timeline-title">
            MEng Software Engineering — Heriot-Watt University
          </div>
          <div className="timeline-body">
            <p>Received 2 Deputy Awards for achieving 6 or more A's (2024, 2026)</p>
            <p>
              Relevant modules include Data Structures and Algorithms, Software
              Development, Software Engineering, Hardware-Software Interfaces,
              Databases and Database Management.
            </p>
            <p>
              Currently undertaking 4th year courses in Graphics, Games
              Programming, Intelligent Robotics, Distributed and Parallel
              Systems, and Rigorous Methods for Software Engineering.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-period">2026 — Present</div>
          <div className="timeline-title">
            Building a compiler from scratch in Haskell
          </div>
          <p className="timeline-body">
            Working through a lexer, parser, and interpreter for a
            small language in Haskell, largely to understand how the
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
        <b>I am currently looking for placements and internships in the tech industry, preferably
        3-6 months starting from June 2027 - December 2027. Whilst I am mainly looking for software 
        development roles, I would also be interested in many other outlets, including AI, Games Development 
        and Web Devlopment. Please feel free to reach out if you have any opportunities!</b>
      </p>
    </section>
  )
}
