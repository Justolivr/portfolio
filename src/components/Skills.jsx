import skillGroups from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <span className="section-label">Skills</span>
      <h2 className="section-heading">Languages, Frameworks, and Tools I have worked with:</h2>
      <p className="section-intro">
        Python and Java are the languages where I am most proficient. Everything else here
        I've used for coursework, personal projects, or to get
        specific tasks completed.
      </p>

      <div className="skills-grid">
        {skillGroups.map((g) => (
          <div className="skill-group" key={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
