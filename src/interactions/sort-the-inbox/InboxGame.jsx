import { useEffect, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import StampIcon from '../../components/StampIcon.jsx'
import BigPostmark from './BigPostmark.jsx'
import useReducedMotion from '../useReducedMotion.js'

const PLACE_MS = 470 // land, stamp and slide into the tray
const MAX_TILT = 9 // degrees, while dragging
const LANDED = 0.62 // envelopes shrink to about the width of a tray

function shuffle(list) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const contains = (r, x, y) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom

// A drawn tick or cross. The two picks beside it already say the same thing in words.
function Mark({ right }) {
  return (
    <svg className="inbox-mark" data-right={right} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={right ? 'M4 13l5.5 6L20 5' : 'M5 5l14 14M19 5 5 19'} />
    </svg>
  )
}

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
    const dy = tray.top - 16 - (stack.top + stack.height / 2) // high enough that the tray never hides the postmark
    const size = Math.min(LANDED, (tray.width * 1.04) / stack.width)
    const at = (y = 0, press = 1) => `translate(${dx}px, ${dy + y}px) scale(${size * press})`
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
        { transform: at(), opacity: 1, offset: 0.24 },
        { transform: at(), opacity: 1, offset: 0.38 },
        { transform: at(5, 0.95), opacity: 1, offset: 0.46 }, // the thud
        { transform: at(), opacity: 1, offset: 0.56 },
        { transform: at(), opacity: 1, offset: 0.78, easing: 'ease-in' },
        { transform: at(tray.height * 0.75), opacity: 0 },
      ],
      { duration: PLACE_MS, fill: 'forwards' },
    )
    el.querySelector('.big-postmark').animate(
      [
        { transform: 'rotate(-20deg) scale(1.9)', opacity: 0 },
        { transform: 'rotate(-10deg) scale(.94)', opacity: 1, offset: 0.7 },
        { transform: 'rotate(-10deg) scale(1)', opacity: 1 },
      ],
      { duration: PLACE_MS * 0.28, delay: PLACE_MS * 0.22, fill: 'both', easing: 'ease-in' },
    )
    // The tray gives a little under the thud.
    trayRefs.current[placing].animate(
      [{ transform: 'none' }, { transform: 'translateY(4px)', offset: 0.4 }, { transform: 'none' }],
      { duration: PLACE_MS * 0.3, delay: PLACE_MS * 0.42 },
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
    // Shrink towards tray size over a tray, so it is clear which one it will drop into.
    d.size += ((d.over ? 0.7 : 1.03) - d.size) * 0.25
    const tilt = reduced ? '' : ` rotate(${d.tilt.toFixed(2)}deg) scale(${d.size.toFixed(3)})`
    topRef.current.style.transform = `translate(${d.x - d.startX}px, ${d.y - d.startY}px)${tilt}`
    d.frame = requestAnimationFrame(paint)
  }

  useEffect(() => () => cancelAnimationFrame(drag.current?.frame), [])

  const onPointerDown = (e) => {
    if (placing || drag.current || e.button !== 0 || e.target.closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, lastX: e.clientX, tilt: 0, size: 1, over: null }
    drag.current.frame = requestAnimationFrame(paint)
    setDragging(true)
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    d.x = e.clientX
    d.y = e.clientY
    d.over = trayAt(e.clientX, e.clientY)
    setOver(d.over)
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

  // My answers and the visitor's, as small stamps.
  const tag = (id) => (
    <span className="stamp-label" data-tray={id}>
      <span>{labelOf(id)}</span>
    </span>
  )

  const score = answers.filter((a, i) => a === emails[i].tray).length
  const scoreLine = `${score}/${total}. ${inbox.scores.find((s) => score >= s.min).text}`

  return (
    <div className="inbox-game" data-busy={dragging || placing !== null}>
      <p className="sr-only" role="status">
        {answers.length > 0 && `${inbox.placedIn} ${labelOf(answers[answers.length - 1])}. ${answers.length}/${total}`}
      </p>

      {done ? (
        <div className="inbox-end">
          <p className="inbox-score" ref={scoreRef} tabIndex={-1}>
            <span className="sr-only">{scoreLine}</span>
            <BigPostmark id="score" text={scoreLine} wide />
          </p>
          <h3 className="label muted">{inbox.mySort}</h3>
          <ul className="inbox-reasons">
            {inbox.emails.map((email) => {
              const answer = answers[emails.findIndex((e) => e.id === email.id)]
              return (
                <li key={email.id}>
                  <div>
                    <p className="inbox-quote">{email.text}</p>
                    <p>{email.reason}</p>
                  </div>
                  <dl className="inbox-picks">
                    <div>
                      <dt className="label">{inbox.you}</dt>
                      <dd>
                        {tag(answer)}
                        <Mark right={answer === email.tray} />
                      </dd>
                    </div>
                    <div>
                      <dt className="label">{inbox.me}</dt>
                      <dd>{tag(email.tray)}</dd>
                    </div>
                  </dl>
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
                  <div className="envelope-top">
                    <p className="envelope-from">{inbox.from}</p>
                    <span className="envelope-stamp" aria-hidden="true">
                      <span>
                        <StampIcon name="chat" />
                      </span>
                    </span>
                  </div>
                  <p className="envelope-text">{email.text}</p>
                  <div className="envelope-buttons">
                    {inbox.trays.map((t) => (
                      <button key={t.id} type="button" className="btn secondary" onClick={() => place(t.id)}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                  {top && placing && <BigPostmark id="inbox" text={labelOf(placing)} />}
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
                {/* The top edge of each envelope already inside. */}
                <div className="tray-mail">
                  {answers
                    .filter((a) => a === t.id)
                    .map((_, i) => (
                      <span key={i} data-n={i} />
                    ))}
                </div>
                <div className="tray-front">{tag(t.id)}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
