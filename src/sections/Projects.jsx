import { useState } from 'react'
import { site } from '../content/site.js'
import Section from '../components/Section.jsx'
import Tools from '../components/Tools.jsx'
import ExternalLink from '../components/ExternalLink.jsx'

function Project({ project }) {
  const [open, setOpen] = useState(false)
  const { labels } = site
  const storyId = `${project.id}-story`

  return (
    <article className="project" aria-labelledby={`${project.id}-title`}>
      <div className="project-grid">
        <div>
          <p className="project-meta label">
            <span className="category">{project.category}</span>
            {project.context.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </p>
          <h3 id={`${project.id}-title`} className="project-title">
            {project.title}
          </h3>
          <p className="project-question">{project.question}</p>
          {project.figure && (
            <div className="figure">
              <p className="figure-value">{project.figure.value}</p>
              <p className="figure-label label">{project.figure.label}</p>
            </div>
          )}
        </div>

        <div>
          {/* The result is always visible: no click needed. */}
          <div className="project-result">
            <h4 className="label accent">{project.result.heading}</h4>
            {project.result.text && <p>{project.result.text}</p>}
            {project.result.bullets.length > 0 && (
              <ul className="bullets">
                {project.result.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>

          <Tools items={project.tools} label={project.toolsLabel} />

          <div className="project-actions">
            {project.story.length > 0 && (
              <button
                type="button"
                className="disclosure"
                aria-expanded={open}
                aria-controls={storyId}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="disclosure-label">{open ? labels.readLess : labels.readMore}</span>
                <span className="sign" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>
            )}
            {project.link && <ExternalLink href={project.link.url}>{project.link.label}</ExternalLink>}
          </div>

          <div id={storyId} className="story" hidden={!open}>
            {project.story.map((s) => (
              <div key={s.heading}>
                <h4 className="label accent">{s.heading}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title={site.sections.projects} tone="cocoa">
      {site.projects.map((p) => (
        <Project key={p.id} project={p} />
      ))}
    </Section>
  )
}
