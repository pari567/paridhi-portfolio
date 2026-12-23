import { useEffect, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import Postmark from '../../components/Postmark.jsx'
import useReducedMotion from '../useReducedMotion.js'

const PLACE_MS = 460 // land, stamp and slide into the tray
const MAX_TILT = 9 // degrees, while dragging
const IN_TRAY = 'scale(.5)' // envelopes shrink to fit over a tray

function shuffle(list) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const contains = (r, x, y) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom

export default function InboxGame({ onReplay, onClose }) {
  const { inbox } = site
  const [emails] = useState(() => shuffle(inbox.emails))
  const [answers, setAnswers] = useState([]) // tray ids, in the order of `emails`
  const [placing, setPlacing] = useState(null) // tray id while an envelope is landing
  const [over, setOver] = useState(null) // tray id under the dragged envelope
  const [dragging, setDragging] = useState(false)
  const reduced = useReducedMotion()

  const topRef = useRef(null) // the top envelope
  const trayRefs = useRef({})
  const scoreRef = useRef(null)
  const drag = useRef(null)

  const total = emails.length
  const done = answers.length === total
  const labelOf = (id) => inbox.trays.find((t) => t.id === id).label

  // Each new envelope, and then the score, takes focus so keyboard and screen readers follow along.
  useEffect(() => {
    if (done) scoreRef.current.focus()
    else topRef.current.focus({ preventScroll: true })
  }, [answers.length, done])

  // An envelope has been given to a tray: land, stamp, slide in, then move on to the next one.
  useEffect(() => {
    if (!placing) return
    const el = topRef.current
    const stack = el.parentElement.getBoundingClientRect()
    const tray = trayRefs.current[placing].getBoundingClientRect()
    const dx = tray.left + tray.width / 2 - (stack.left + stack.width / 2)
    const dy = tray.top - 14 - (stack.top + stack.height / 2) // high enough that the tray never hides the postmark
    const at = (y = 0, scale = IN_TRAY) => `translate(${dx}px, ${dy + y}px) ${scale}`
    const finish = () => {
      setAnswers((a) => [...a, placing])
      setPlacing(null)
    }

    if (reduced) {
      el.style.transform = at()
      const timer = setTimeout(finish, PLACE_MS)
      return () => clearTimeout(timer)
    }

    const from = el.style.transform || 'none'
    const slide = el.animate(
      [
        { transform: from, opacity: 1, easing: 'cubic-bezier(.2,.8,.2,1)' },
        { transform: at(), opacity: 1, offset: 0.3 },
        { transform: at(4, 'scale(.48)'), opacity: 1, offset: 0.42 },
        { transform: at(), opacity: 1, offset: 0.52 },
        { transform: at(), opacity: 1, offset: 0.68, easing: 'ease-in' },
        { transform: at(tray.height * 0.8), opacity: 0 },
      ],
      { duration: PLACE_MS, fill: 'forwards' },
    )
    el.querySelector('.postmark').animate(
      [
        { transform: 'rotate(-20deg) scale(1.4)', opacity: 0 },
        { transform: 'rotate(-14deg) scale(.95)', opacity: 1, offset: 0.7 },
        { transform: 'rotate(-14deg) scale(1)', opacity: 0.95 },
      ],
      { duration: 120, delay: PLACE_MS * 0.26, fill: 'both' },
    )
    slide.onfinish = finish
    return () => {
      slide.onfinish = null
      slide.cancel()
    }
  }, [placing, reduced])

  const place = (trayId) => {
    if (!placing && !drag.current) setPlacing(trayId)
  }

  // ---- Dragging (mouse, touch and pen) ----
  const trayAt = (x, y) => {
    const box = topRef.current.getBoundingClientRect()
    const points = [
      [x, y],
      [box.left + box.width / 2, box.top + box.height / 2],
    ]
    for (const [px, py] of points) {
      const hit = inbox.trays.find((t) => contains(trayRefs.current[t.id].getBoundingClientRect(), px, py))
      if (hit) return hit.id
    }
    return null
  }

  const paint = () => {
    const d = drag.current
    if (!d) return
    // Lean into the movement, and straighten up when it stops.
    const wanted = Math.max(-MAX_TILT, Math.min(MAX_TILT, (d.x - d.lastX) * 0.7))
    d.tilt += (wanted - d.tilt) * 0.2
    d.lastX = d.x
    const tilt = reduced ? '' : ` rotate(${d.tilt.toFixed(2)}deg)`
    topRef.current.style.transform = `translate(${d.x - d.startX}px, ${d.y - d.startY}px)${tilt}`
    d.frame = requestAnimationFrame(paint)
  }

  useEffect(() => () => cancelAnimationFrame(drag.current?.frame), [])

  const onPointerDown = (e) => {
    if (placing || drag.current || e.button !== 0 || e.target.closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, lastX: e.clientX, tilt: 0 }
    drag.current.frame = requestAnimationFrame(paint)
    setDragging(true)
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    d.x = e.clientX
    d.y = e.clientY
    setOver(trayAt(e.clientX, e.clientY))
  }

  const endDrag = (e, dropped) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const el = topRef.current
    cancelAnimationFrame(d.frame)
    const target = dropped ? trayAt(e.clientX, e.clientY) : null
    drag.current = null
    setDragging(false)
    setOver(null)
    if (target) {
      setPlacing(target)
      return
    }
    // Not over a tray: back to the stack.
    const from = el.style.transform
    el.style.transform = ''
    if (!reduced && from) el.animate([{ transform: from }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }

  const onEnvelopeKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.repeat) return
    const tray = { ArrowLeft: inbox.trays[0], ArrowRight: inbox.trays[1] }[e.key]
    if (!tray) return
    e.preventDefault()
    place(tray.id)
  }

  const score = answers.filter((a, i) => a === emails[i].tray).length

  return (
    <div className="inbox-game" data-busy={dragging || placing !== null}>
      <p className="sr-only" role="status">
        {answers.length > 0 && `${inbox.placedIn} ${labelOf(answers[answers.length - 1])}. ${answers.length}/${total}`}
      </p>

      {done ? (
        <div className="inbox-end">
          <p className="inbox-score" ref={scoreRef} tabIndex={-1}>
            {score}/{total}. {inbox.scores.find((s) => score >= s.min).text}
          </p>
          <h3 className="label muted">{inbox.mySort}</h3>
          <ul className="inbox-reasons">
            {inbox.emails.map((email) => {
              const answer = answers[emails.findIndex((e) => e.id === email.id)]
              return (
                <li key={email.id}>
                  <span className="inbox-tag label" data-tray={email.tray}>
                    {labelOf(email.tray)}
                  </span>
                  <div>
                    <p className="inbox-quote">{email.text}</p>
                    <p>{email.reason}</p>
                    {answer !== email.tray && (
                      <p className="inbox-yours">
                        {inbox.youSaid} {labelOf(answer)}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="inbox-closing">{inbox.closing}</p>
          <div className="btn-row">
            <button type="button" className="btn primary" onClick={onReplay}>
              {inbox.playAgain}
            </button>
            <button type="button" className="btn secondary" onClick={onClose}>
              {inbox.close}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="inbox-bar">
            <p>
              {inbox.instructions} <span className="inbox-hint">{inbox.keyboardHint}</span>
            </p>
            <p className="inbox-count label" aria-label={`${inbox.sorted} ${answers.length}/${total}`}>
              {answers.length}/{total}
            </p>
          </div>

          <div className="inbox-stack">
            {emails.slice(answers.length).map((email, depth) => {
              const top = depth === 0
              return (
                <div
                  key={email.id}
                  ref={top ? topRef : undefined}
                  className="envelope"
                  data-depth={depth}
                  data-dragging={top && dragging}
                  inert={!top}
                  {...(top && {
                    role: 'group',
                    tabIndex: 0,
                    'aria-label': `${inbox.email} ${answers.length + 1}/${total}: ${email.text} ${inbox.keyboardHint}`,
                    onKeyDown: onEnvelopeKey,
                    onPointerDown,
                    onPointerMove,
                    onPointerUp: (e) => endDrag(e, true),
                    onPointerCancel: (e) => endDrag(e, false),
                  })}
                >
                  <svg className="envelope-flap" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 0 50 19 100 0" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <p className="envelope-text">{email.text}</p>
                  <div className="envelope-buttons">
                    {inbox.trays.map((t) => (
                      <button key={t.id} type="button" className="btn secondary" onClick={() => place(t.id)}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                  {top && placing && <Postmark id="inbox" place={labelOf(placing)} center={labelOf(placing).toUpperCase()} />}
                </div>
              )
            })}
          </div>

          <div className="inbox-trays" aria-hidden="true">
            {inbox.trays.map((t) => (
              <div
                key={t.id}
                ref={(el) => {
                  trayRefs.current[t.id] = el
                }}
                className="tray"
                data-tray={t.id}
                data-over={over === t.id}
              >
                {/* One paper edge for each envelope already inside. */}
                <div className="tray-mail">
                  {answers.map((a, i) => a === t.id && <span key={i} />)}
                </div>
                <div className="tray-front">{t.label}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
