import { useRef, useState } from 'react'
import { site } from '../content/site.js'
import Section from '../components/Section.jsx'
import Tools from '../components/Tools.jsx'
import StampIcon from '../components/StampIcon.jsx'
import Postmark from '../components/Postmark.jsx'

// Stamps work as tabs: click, tap, or use the arrow keys. The first job is selected on load.
// Stage 3 adds the postmark "thud" animation behind features.postmarkStamps.
export default function Experience() {
  const { jobs, labels } = site
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const job = jobs[active]

  const select = (i) => {
    setActive(i)
    tabRefs.current[i]?.focus()
  }

  const onKeyDown = (e) => {
    const last = jobs.length - 1
    const moves = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last }
    if (!(e.key in moves)) return
    e.preventDefault()
    let next = moves[e.key]
    if (next > last) next = 0
    if (next < 0) next = last
    select(next)
  }

  return (
    <Section id="experience" title={site.sections.experience} tone="paper">
      <div className="stamps" role="tablist" aria-label={labels.roles} onKeyDown={onKeyDown}>
        {jobs.map((j, i) => {
          const selected = i === active
          return (
            <button
              key={j.id}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`tab-${j.id}`}
              aria-selected={selected}
              aria-controls="role-panel"
              tabIndex={selected ? 0 : -1}
              className="stamp-btn"
              onClick={() => setActive(i)}
            >
              {selected && <Postmark id={j.id} place={j.stamp.place} />}
              <span className="perf">
                <span className="stamp-face" data-color={j.stamp.color}>
                  <span>
                    <span className="stamp-number">{j.stamp.number}</span>
                    <span className="stamp-number-label">{j.stamp.numberLabel}</span>
                  </span>
                  <StampIcon name={j.stamp.icon} />
                  <span>
                    <span className="stamp-org">{j.shortName}</span>
                    <span className="stamp-year">{j.stamp.year}</span>
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div id="role-panel" className="role-panel role-card" role="tabpanel" aria-labelledby={`tab-${job.id}`} tabIndex={0}>
        <div>
          <p className="role-meta label">
            <span>{job.dates}</span>
            <span>{job.location}</span>
          </p>
          <h3 className="role-title">{job.title}</h3>
          <p className="role-org">{job.org}</p>
          <p className="role-about">{job.about}</p>
          <ul className="bullets">
            {job.bullets.map((b) => (
              <li key={b.text}>
                {b.label && <b>{b.label}: </b>}
                {b.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="role-side">
          <div className="takeaway-note">
            <h4 className="label">{labels.takeaway}</h4>
            <p className="takeaway-quote">{job.takeaway}</p>
          </div>
          {job.tools.length > 0 && (
            <div>
              <h4 className="label muted">{labels.tools}</h4>
              <Tools items={job.tools} label={labels.tools} variant="chips" />
            </div>
          )}
        </div>
      </div>

      {/* A plain list of every role, so nobody has to click to see the history. */}
      <div className="role-list">
        <h3 className="label muted">{labels.allRoles}</h3>
        <ol>
          {jobs.map((j) => (
            <li key={j.id}>
              <span className="r-title">{j.title}</span>
              <span className="r-org">{j.org}</span>
              <span className="r-dates">{j.dates}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
