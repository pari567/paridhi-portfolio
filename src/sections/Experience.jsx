import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site.js'
import { features } from '../config/features.js'
import Section from '../components/Section.jsx'
import Tools from '../components/Tools.jsx'
import StampIcon from '../components/StampIcon.jsx'
import Postmark from '../components/Postmark.jsx'
import useSwipeRow from '../interactions/swipe-row/useSwipeRow.js'
import useReducedMotion from '../interactions/useReducedMotion.js'
import SortTheInbox from '../interactions/sort-the-inbox/SortTheInbox.jsx'

// The stamps are the index: each one is a link to its role card.
function Stamps({ jobs, active, moved, goTo }) {
  const listRef = useRef(null)
  const [more, setMore] = useState(true)
  const reduced = useReducedMotion()

  // Keep the current stamp in view on narrow screens (sideways only, never the page).
  useEffect(() => {
    const list = listRef.current
    const stamp = list.children[active]
    list.scrollTo({
      left: stamp.offsetLeft - (list.clientWidth - stamp.offsetWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [active, reduced])

  const onScroll = (e) => {
    const { scrollLeft, clientWidth, scrollWidth } = e.currentTarget
    setMore(scrollLeft + clientWidth < scrollWidth - 8)
  }

  return (
    <ul className="stamps" ref={listRef} data-more={more} onScroll={onScroll} aria-label={site.labels.roles}>
      {jobs.map((j, i) => {
        const current = i === active
        return (
          <li key={j.id}>
            <a
              href={`#role-${j.id}`}
              className={`stamp-link${current && moved && features.postmarkStamps ? ' thud' : ''}`}
              aria-current={current ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault()
                goTo(i)
              }}
            >
              {current && <Postmark id={j.id} place={j.stamp.place} />}
              <span className="perf">
                <span className="stamp-face" data-color={j.stamp.color}>
                  <StampIcon name={j.stamp.icon} />
                  <span>
                    <span className="stamp-org">{j.shortName}</span>
                    <span className="stamp-year">{j.stamp.year}</span>
                  </span>
                </span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function ArrowButton({ label, direction, disabled, onClick }) {
  return (
    <button type="button" className="arrow-btn" aria-label={label} aria-disabled={disabled} onClick={onClick}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direction === 'left' ? 'M16 10H4m5-5-5 5 5 5' : 'M4 10h12m-5-5 5 5-5 5'} />
      </svg>
    </button>
  )
}

function RoleCard({ job }) {
  const { labels } = site
  return (
    <article id={`role-${job.id}`} className="role-card" aria-labelledby={`role-title-${job.id}`}>
      <div className="role-head">
        <p className="role-meta label">
          <span>{job.dates}</span>
          <span>{job.location}</span>
        </p>
        <h3 id={`role-title-${job.id}`} className="role-title">
          {job.title}
        </h3>
        <p className="role-org">{job.org}</p>
        <p className="role-about">{job.about}</p>
      </div>
      {job.stats.length > 0 && (
        <dl className="role-stats" aria-label={labels.keyNumbers}>
          {job.stats.map((s) => (
            <div key={s.label}>
              <dt className="label">{s.label}</dt>
              <dd>{s.number}</dd>
            </div>
          ))}
        </dl>
      )}
      <ul className="bullets">
        {job.bullets.map((b) => (
          <li key={b.text}>
            {b.label && <b>{b.label}: </b>}
            {b.text}
          </li>
        ))}
      </ul>
      <div className="role-side">
        {job.takeaway && (
          <div className="takeaway-note">
            <h4 className="label">{labels.takeaway}</h4>
            <p className="takeaway-quote">{job.takeaway}</p>
          </div>
        )}
        {job.tools.length > 0 && (
          <div>
            <h4 className="label muted">{labels.tools}</h4>
            <Tools items={job.tools} label={labels.tools} variant="chips" />
          </div>
        )}
      </div>
      {job.interaction === 'sortTheInbox' && features.sortTheInbox && <SortTheInbox />}
    </article>
  )
}

// One role card in view at a time. Swipe, scroll sideways, use the buttons, the left and right
// arrow keys, or a stamp. Every role is in the page, so nothing depends on JavaScript to be read.
export default function Experience() {
  const { jobs, labels } = site
  const { rowRef, active, goTo } = useSwipeRow()
  const areaRef = useRef(null)
  const [moved, setMoved] = useState(false) // no thud for the stamp that's marked on load
  if (active !== 0 && !moved) setMoved(true)

  const onKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = active + step
    if (next < 0 || next >= jobs.length) return
    goTo(next)
    // From the stamps, focus follows to the next stamp. From inside a card, it moves to the row.
    if (e.target.closest('.stamps')) {
      areaRef.current.querySelectorAll('.stamp-link')[next].focus({ preventScroll: true })
    } else if (e.target.closest('.role-card')) {
      rowRef.current.focus({ preventScroll: true })
    }
  }

  return (
    <Section id="experience" title={site.sections.experience} tone="paper">
      <div ref={areaRef} onKeyDown={onKeyDown}>
        <Stamps jobs={jobs} active={active} moved={moved} goTo={goTo} />

        <div className="role-controls">
          <p className="role-count label" aria-hidden="true">
            {active + 1} / {jobs.length}
          </p>
          <ArrowButton label={labels.previousRole} direction="left" disabled={active === 0} onClick={() => goTo(active - 1)} />
          <ArrowButton label={labels.nextRole} direction="right" disabled={active === jobs.length - 1} onClick={() => goTo(active + 1)} />
        </div>
        <p className="sr-only" role="status">
          {moved && `${jobs[active].title}, ${jobs[active].org}, ${active + 1} / ${jobs.length}`}
        </p>

        <div className="role-window">
          <div ref={rowRef} className="role-row" role="region" aria-label={labels.roles} tabIndex={0}>
            {jobs.map((job) => (
              <RoleCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
