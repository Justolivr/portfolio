export default function Contact() {
  return (
    <section id="contact" className="section">
      <span className="section-label">Contact</span>
      <h2 className="section-heading">Get in touch with me!</h2>

      <div className="contact-grid">
        <div className="contact-row">
          <span className="contact-label">Email</span>
          <a className="contact-value placeholder" href="mailto:your.email@example.com">
            oliver.racey@gmail.com
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-label">GitHub</span>
          <a
            className="contact-value placeholder"
            href="https://github.com/Justolivr"
            target="_blank"
            rel="noreferrer"
          >
            github.com/Justolivr
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-label">LinkedIn</span>
          <a
            className="contact-value placeholder"
            href="https://linkedin.com/in/your-profile"
            target="_blank"
            rel="noreferrer"
          >
            https://www.linkedin.com/in/oliver-racey/
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-label">Location</span>
          <span className="contact-value placeholder">Edinburgh</span>
        </div>
      </div>
    </section>
  )
}
