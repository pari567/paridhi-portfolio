import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { site } from '../content/site.js'
import Section from '../components/Section.jsx'
import useHashPanel from '../interactions/useHashPanel.js'
import ProjectCover from './ProjectCover.jsx'
import ProjectPanel from './ProjectPanel.jsx'
import './projects.css'

const ids = site.projects.map((p) => p.id)

// The whole card is clickable: the button's own area is stretched over it in projects.css.
function ProjectCard({ project, onOpen }) {
  return (
    <article id={project.id} className="project-card" aria-labelledby={`${project.id}-title`}>
      <ProjectCover chart={project.chart} />
      <div className="card-text">
        <p className="label accent">{project.card.tag}</p>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p className="card-result">{project.card.result}</p>
        <button type="button" className="card-open" aria-haspopup="dialog" onClick={() => onOpen(project.id)}>
          <span className="card-open-label">{site.labels.openProject}</span>
          <span className="sr-only">: {project.title}</span>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  const [openId, open, close] = useHashPanel(ids)
  // The panel on screen. It outlives `openId` for a moment, while the closing move plays.
  const [shown, setShown] = useState(openId)
  if (openId && openId !== shown) setShown(openId)

  // Arriving from a link such as /#heartstrings: the page wasn't built yet when the browser looked
  // for the card, so bring it into view behind the panel.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (ids.includes(id)) document.getElementById(id).scrollIntoView({ behavior: 'instant' })
  }, [])

  const getCard = useCallback(() => document.getElementById(shown), [shown])
  const onClosed = useCallback(() => setShown(null), [])

  // Runs once the panel is off the page: only then can the card behind it take the focus back.
  useEffect(() => {
    if (!shown) return undefined
    return () => document.querySelector(`#${shown} .card-open`)?.focus({ preventScroll: true })
  }, [shown])

  const project = site.projects.find((p) => p.id === shown)

  return (
    <Section id="projects" title={site.sections.projects} tone="cocoa">
      <div className="project-spread">
        {site.projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={open} />
        ))}
      </div>
      {project &&
        createPortal(
          <ProjectPanel
            key={shown}
            project={project}
            closing={openId !== shown}
            getCard={getCard}
            onClose={close}
            onClosed={onClosed}
          />,
          document.body,
        )}
    </Section>
  )
}
