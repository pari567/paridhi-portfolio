import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site.js'

// Floating pill nav. On phones it shows the name, Resume (once the link exists) and a Menu button.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const toggleRef = useRef(null)
  const { labels, links } = site

  // Close the menu with Escape or a tap outside it.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointer = (e) => {
      if (!navRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const items = site.nav.map(({ label, target }) => (
    <a key={target} href={`#${target}`} onClick={() => setOpen(false)}>
      {label}
    </a>
  ))

  return (
    <nav className="nav" aria-label="Main" ref={navRef}>
      <div className="nav-bar">
        <a className="nav-name" href="#top">
          {site.name}
        </a>
        <div className="nav-links">{items}</div>
        {links.resume && (
          <a className="nav-resume" href={links.resume} target="_blank" rel="noreferrer">
            Resume<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? labels.close : labels.menu}
        </button>
      </div>
      <div id="nav-menu" className="nav-menu" data-open={open}>
        {items}
      </div>
    </nav>
  )
}
