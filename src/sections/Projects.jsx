import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { site } from '../content/site.js'
import { features } from '../config/features.js'
import Section from '../components/Section.jsx'
import useHashPanel from '../interactions/useHashPanel.js'
import WillTheyBuy from '../interactions/will-they-buy/WillTheyBuy.jsx'
import ProjectCover from './ProjectCover.jsx'
import ProjectPanel from './ProjectPanel.jsx'
import './projects.css'

const ids = site.projects.map((p) => p.id)

function OpenButton({ project, onOpen }) {
  return (
    <button type="button" className="card-open" aria-haspopup="dialog" onClick={() => onOpen(project.id)}>
      <span className="card-open-label">{project.card.open ?? site.labels.openProject}</span>
      <span className="sr-only">: {project.title}</span>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
    </button>
  )
}

// The first project leads the section, with its interaction right on the page.
function LeadProject({ project, onOpen }) {
  const { card } = project
  return (
    <article id={project.id} className="project-lead" aria-labelledby={`${project.id}-title`}>
      <header>
        <p className="label muted">
          {card.tag} · {project.title}
        </p>
        <h3 id={`${project.id}-title`} className="lead-title">
          {card.headline}
        </h3>
        <p className="lead-text">{card.text}</p>
      </header>
      {features.willTheyBuy && project.interaction === 'willTheyBuy' && <WillTheyBuy compact />}
      <OpenButton project={project} onOpen={onOpen} />
    </article>
  )
}

// The whole card is clickable: the button's own area is stretched over it in projects.css.
function ProjectCard({ project, onOpen }) {
  const { card } = project
  return (
    <article id={project.id} className="project-card" aria-labelledby={`${project.id}-title`}>
      <p className="label muted">{card.tag}</p>
      <h3 id={`${project.id}-title`}>{card.headline}</h3>
      <p className="card-result">{card.text}</p>
      <ProjectCover chart={project.chart} />
      <OpenButton project={project} onOpen={onOpen} />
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
    <Section id="projects" title={site.sections.projects} tone="cocoa" quiet>
      <LeadProject project={site.projects[0]} onOpen={open} />
      <div className="project-pair">
        {site.projects.slice(1).map((p) => (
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
