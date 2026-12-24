import { useId, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import './two-formats.css'

function Article({ story }) {
  return (
    <article className="tf-article">
      <h5>{story.headline}</h5>
      {story.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </article>
  )
}

function Infographic({ info }) {
  const most = Math.max(...info.visits.bars.map((b) => b.value))
  return (
    <div className="tf-info">
      <h5>{info.headline}</h5>
      <div className="tf-hours">
        <p className="label">{info.hours.label}</p>
        <p className="tf-big">{info.hours.value}</p>
        <p>{info.hours.note}</p>
      </div>
      <div className="tf-visits">
        <p className="label">{info.visits.label}</p>
        <ul>
          {info.visits.bars.map((b) => (
            <li key={b.label}>
              <span>{b.label}</span>
              <span className="tf-bar" aria-hidden="true" style={{ '--share': b.value / most }} />
              <b>{b.value}</b>
            </li>
          ))}
        </ul>
        <p>{info.visits.note}</p>
      </div>
      <ul className="tf-facts">
        {info.facts.map((f) => (
          <li key={f.label}>
            <b>{f.value}</b>
            {f.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

// "Same story, two formats": one short made-up story, as an article and as an infographic.
// The study result appears after the first switch, or straight away with the button.
export default function TwoFormats() {
  const copy = site.heartstrings.twoFormats
  const [format, setFormat] = useState('article')
  const [revealed, setRevealed] = useState(false)
  const name = useId()
  const resultRef = useRef(null)

  const choose = (next) => {
    setFormat(next)
    setRevealed(true)
  }

  // The button goes away once pressed, so keyboard focus moves to the result.
  const reveal = () => {
    setRevealed(true)
    resultRef.current.focus({ preventScroll: true })
  }

  return (
    <div className="project-extra tf">
      <h4 className="extra-title">{copy.title}</h4>
      <p className="extra-label">{copy.label} {copy.realStudy}</p>
      <div className="tf-body">
        <div>
          <fieldset className="tf-switch">
            <legend className="sr-only">{copy.legend}</legend>
            {copy.formats.map((f) => (
              <label key={f.id}>
                <input type="radio" name={name} value={f.id} checked={format === f.id} onChange={() => choose(f.id)} />
                <span>{f.label}</span>
              </label>
            ))}
          </fieldset>
          <div className="tf-paper">
            {format === 'article' ? <Article story={copy.article} /> : <Infographic info={copy.infographic} />}
          </div>
        </div>

        <div className="tf-side">
          <p className="tf-prompt">{copy.prompt}</p>
          {!revealed && (
            <button type="button" className="btn secondary" onClick={reveal}>
              {copy.reveal}
            </button>
          )}
          <div ref={resultRef} className="tf-result" tabIndex={-1} aria-live="polite">
            {revealed && (
              <>
                <p className="label accent">{copy.result.heading}</p>
                <p className="tf-numbers">{copy.result.numbers}</p>
                <p>{copy.result.text}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
