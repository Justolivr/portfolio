import { useEffect, useRef, useState } from 'react'

export default function Nav({ sections }) {
  const [active, setActive] = useState(sections[0].id)
  const [open, setOpen] = useState(false)
  const observer = useRef(null)

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)

    observer.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    elements.forEach((el) => observer.current.observe(el))
    return () => observer.current && observer.current.disconnect()
  }, [sections])

  const goTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="nav">
      <div className="nav-inner">
        <button className="nav-mark" onClick={() => goTo('home')}>
          Oliver Racey
        </button>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {sections.map((s) => (
            <li key={s.id}>
              <button
                aria-current={active === s.id}
                onClick={() => goTo(s.id)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
