import Nav from './components/Nav.jsx'
import Home from './components/Home.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  return (
    <>
      <Nav sections={SECTIONS} />
      <main>
        <Home />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer>
        Built by Oliver Racey , last updated  {new Date().getFullYear()}
      </footer>
    </>
  )
}
