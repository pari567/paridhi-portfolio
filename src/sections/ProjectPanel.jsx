import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site.js'
import Tools from '../components/Tools.jsx'
import ExternalLink from '../components/ExternalLink.jsx'
import { features } from '../config/features.js'
import BankDashboards from '../interactions/bank-dashboards/BankDashboards.jsx'
import HeartstringsChart from '../interactions/two-formats/HeartstringsChart.jsx'
import TwoFormats from '../interactions/two-formats/TwoFormats.jsx'
import useModalDialog from '../interactions/useModalDialog.js'
import useReducedMotion from '../interactions/useReducedMotion.js'
import ShoppersChart from '../interactions/will-they-buy/ShoppersChart.jsx'
import WillTheyBuy from '../interactions/will-they-buy/WillTheyBuy.jsx'

// `chart` and `interaction` in site.js name one of these. Interactions follow their flag.
// The bank project's charts are its interaction, so it has no separate chart here.
const charts = { shoppers: ShoppersChart, heartstrings: HeartstringsChart }
const interactions = { willTheyBuy: WillTheyBuy, twoFormats: TwoFormats, bankEmbeds: BankDashboards }

const OPEN_MS = 400
const CLOSE_MS = 260
const EASE = 'cubic-bezier(.2, .8, .2, 1)'

// Plays the move between the card and the panel: a plain sheet scales while the content fades.
// Returns the running animations.
function play(dialog, card, opening) {
  const sheet = dialog.querySelector('.panel-sheet')
  const content = dialog.querySelector('.panel-content')
  const to = dialog.getBoundingClientRect()
  const from = card.getBoundingClientRect()
  const small = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`
  const frames = (hidden, shown) => (opening ? [hidden, shown] : [shown, hidden])
  const timing = { duration: opening ? OPEN_MS : CLOSE_MS, easing: EASE, fill: opening ? 'backwards' : 'forwards' }
  const fade = opening ? { ...timing, duration: OPEN_MS * 0.6, delay: OPEN_MS * 0.4 } : { ...timing, duration: CLOSE_MS * 0.5 }
  return [
    sheet.animate(frames({ transform: small }, { transform: 'none' }), timing),
    content.animate(frames({ opacity: 0 }, { opacity: 1 }), fade),
    dialog.animate(frames({ opacity: 0 }, { opacity: 1 }), { ...timing, pseudoElement: '::backdrop' }),
  ]
}

function Row({ label, children }) {
  return (
    <div className="panel-row">
      <h3 className="label accent">{label}</h3>
      <div>{children}</div>
    </div>
  )
}

const storyRow = (s) => (
  <Row key={s.heading} label={s.heading}>
    <p>{s.text}</p>
  </Row>
)

// The opened project. `closing` plays the way back; `onClose` asks to close, `onClosed` says it is done.
export default function ProjectPanel({ project, closing, getCard, onClose, onClosed }) {
  const dialogRef = useRef(null)
  const onKeyDown = useModalDialog(dialogRef)
  const animate = !useReducedMotion() && features.smallTouches
  // The interactive part waits until the panel has opened, so loading it can't make the move stutter.
  const [settled, setSettled] = useState(false)
  const { labels } = site
  const { result } = project
  const Chart = charts[project.chart]
  const Interaction = features[project.interaction] && interactions[project.interaction]

  useEffect(() => {
    let cancelled = false
    const done = () => {
      if (cancelled) return
      if (closing) onClosed()
      else setSettled(true)
    }
    const running = animate ? play(dialogRef.current, getCard(), !closing) : []
    Promise.all(running.map((a) => a.finished)).then(done, () => {})
    return () => {
      cancelled = true
      running.forEach((a) => a.cancel())
    }
  }, [animate, closing, getCard, onClosed])

  return (
    <dialog
      ref={dialogRef}
      className="project-panel on-dark"
      aria-labelledby="panel-title"
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        // Esc: play the closing move instead of vanishing.
        e.preventDefault()
        onClose()
      }}
      onClose={() => {
        // The browser may close it by itself on a repeated Esc.
        if (!closing) onClose()
        onClosed()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
    >
      <div className="panel-sheet" />
      <div className="panel-content">
        <div className="panel-bar">
          <p className="label accent">{project.card.tag}</p>
          <button type="button" className="arrow-btn" aria-label={labels.close} onClick={onClose}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>

        <div className="panel-scroll">
          <header className="panel-head">
            <p className="panel-meta label muted">
              {project.context.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </p>
            <h2 id="panel-title">{project.title}</h2>
            <p className="panel-question">{project.question}</p>
            {project.figure && (
              <p className="panel-figure">
                <b>{project.figure.value}</b> <span className="label muted">{project.figure.label}</span>
              </p>
            )}
          </header>

          <div className="panel-rows">
            {project.story.filter((s) => s.first).map(storyRow)}
            <Row label={result.heading}>
              {result.key && <p className="key-finding">{result.key}</p>}
              {result.text && <p>{result.text}</p>}
              {result.bullets.length > 0 && (
                <ul className="bullets">
                  {result.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </Row>
            {project.story.filter((s) => !s.first).map(storyRow)}
          </div>

          {Chart && <Chart />}
          {settled && Interaction && <Interaction />}

          <footer className="panel-foot">
            <Tools items={project.tools} label={project.toolsLabel} />
            {project.link && <ExternalLink href={project.link.url}>{project.link.label}</ExternalLink>}
          </footer>
        </div>
      </div>
    </dialog>
  )
}
