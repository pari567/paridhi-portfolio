import { useEffect, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import './sort-the-inbox.css'

// "Try it: can you spot the buyer?" Rank five fictional emails, then compare with my ranking.
// All text comes from site.inbox. Nothing is saved or sent.
export default function SortTheInbox() {
  const { inbox } = site
  const [open, setOpen] = useState(false)
  const [order, setOrder] = useState(inbox.emails)
  const [revealed, setRevealed] = useState(false)
  const [message, setMessage] = useState('')
  const rootRef = useRef(null)
  const focusRef = useRef(null) // what to focus once the list has re-rendered

  // Reordering or swapping views can drop focus, so put it back where it belongs.
  useEffect(() => {
    if (!focusRef.current) return
    const el = rootRef.current.querySelector(focusRef.current)
    el?.focus({ preventScroll: true })
    // A new view starts at its heading, so bring that on screen if it's above the window.
    if (el?.tabIndex === -1 && el.getBoundingClientRect().top < 100) el.scrollIntoView({ block: 'start' })
    focusRef.current = null
  }, [order, revealed])

  const move = (i, step) => {
    const to = i + step
    if (to < 0 || to >= order.length) return
    const next = [...order]
    const [email] = next.splice(i, 1)
    next.splice(to, 0, email)
    focusRef.current = `[data-email="${email.id}"][data-step="${step}"]`
    setOrder(next)
    setMessage(`"${email.subject}" ${inbox.movedTo} ${to + 1}`)
  }

  const reveal = () => {
    focusRef.current = '.inbox-heading'
    setMessage('')
    setRevealed(true)
  }

  const reset = () => {
    focusRef.current = '.inbox-instructions'
    setOrder(inbox.emails)
    setRevealed(false)
  }

  const ranked = [...inbox.emails].sort((a, b) => a.rank - b.rank)

  return (
    <div className="inbox" ref={rootRef}>
      <h4>
        <button type="button" className="disclosure" aria-expanded={open} aria-controls="inbox-panel" onClick={() => setOpen((v) => !v)}>
          <span className="sign" aria-hidden="true">
            {open ? '−' : '+'}
          </span>
          {inbox.prompt}
        </button>
      </h4>

      <div id="inbox-panel" hidden={!open}>
        <p className="inbox-disclaimer label muted">{inbox.disclaimer}</p>

        {revealed ? (
          <>
            <p className="inbox-heading" tabIndex={-1}>
              {inbox.revealHeading}
            </p>
            <ol className="inbox-list">
              {ranked.map((email) => (
                <li key={email.id}>
                  <span className="inbox-rank" aria-hidden="true">
                    {email.rank}
                  </span>
                  <div>
                    <p className="inbox-subject">{email.subject}</p>
                    <p>{email.reason}</p>
                    <p className="inbox-yours">
                      {inbox.yourRank} {order.findIndex((e) => e.id === email.id) + 1}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="inbox-closing">{inbox.closing}</p>
            <button type="button" className="btn secondary" onClick={reset}>
              {inbox.reset}
            </button>
          </>
        ) : (
          <>
            <p className="inbox-instructions" tabIndex={-1}>
              {inbox.instructions}
            </p>
            <ol className="inbox-list">
              {order.map((email, i) => (
                <li key={email.id}>
                  <span className="inbox-rank" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <p className="inbox-subject">{email.subject}</p>
                    <p>{email.body}</p>
                  </div>
                  <div className="inbox-moves">
                    {[-1, 1].map((step) => (
                      <button
                        key={step}
                        type="button"
                        className="arrow-btn"
                        data-email={email.id}
                        data-step={step}
                        aria-disabled={step < 0 ? i === 0 : i === order.length - 1}
                        aria-label={`${step < 0 ? inbox.moveUp : inbox.moveDown}: ${email.subject}`}
                        onClick={() => move(i, step)}
                      >
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={step < 0 ? 'M10 16V4m-5 5 5-5 5 5' : 'M10 4v12m-5-5 5 5 5-5'} />
                        </svg>
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <button type="button" className="btn primary" onClick={reveal}>
              {inbox.reveal}
            </button>
          </>
        )}
      </div>
      <p className="sr-only" role="status">
        {message}
      </p>
    </div>
  )
}
