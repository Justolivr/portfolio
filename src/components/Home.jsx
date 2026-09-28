export default function Home() {
  return (
    <section id="home" className="section hero">
      <span className="hero-role">MEng Software Engineering Student</span>
      <h1 className="hero-name">Oliver Racey</h1>
      <p className="hero-line">
        Hi there! My name is Ollie, and I am currently a 4th year MEng Software Engineering student. 
        I have made this portfolio to show off my work, which includes various projects that interest me.
        I have done things from low-level programming, to creating models on blender, and even using knowledge from 
        courses I have done to create my own standalone projects. All these are helping me to get better at reading, 
        and writing better systems for my future career. 
      </p>
      <div className="hero-actions">
        <button
          className="btn btn-primary"
          onClick={() =>
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          View projects
        </button>
        <a className="btn btn-secondary" href={`${import.meta.env.BASE_URL}Oliver_Racey_CV.pdf`} download>
          Download CV
        </a>
      </div>
      <div className="hero-meta">
        <span>github.com/Justolivr</span>
        <span>Based in Edinburgh</span>
        <span>I am open to internships and placements! Please contact me if you have any information.</span>
      </div>
    </section>
  )
}
