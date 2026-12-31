import { useRef, useState } from 'react'
import './tear-ticket.css'

const TEAR_AT = 36 // px of pull before the stub comes off

// The coffee chat ticket. Pull the stub, tap it or press Enter: it tears off and copies the email.
// Doing it again puts the stub back. With `tearable` off it is a plain ticket.
export default function TearTicket({ ticket, tearable, onCopy }) {
  const [torn, setTorn] = useState(false)
  const [message, setMessage] = useState(ticket.hint)
  const [pull, setPull] = useState(null) // { x, y } while dragging
  const start = useRef(null)
  const dragged = useRef(false)

  const toggle = async () => {
    if (torn) {
      setTorn(false)
      setMessage(ticket.hint)
      return
    }
    setTorn(true)
    setMessage((await onCopy()) ? ticket.done : ticket.failed)
  }

  const down = (e) => {
    dragged.current = false
    if (torn || e.button !== 0) return
    start.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (!start.current) return
    const x = Math.max(-90, Math.min(4, e.clientX - start.current.x))
    const y = Math.max(-50, Math.min(70, e.clientY - start.current.y))
    if (Math.hypot(x, y) > 5) dragged.current = true
    if (dragged.current) setPull({ x, y })
  }
  const up = () => {
    if (!start.current) return
    start.current = null
    setPull(null)
    if (pull && Math.hypot(pull.x, pull.y) > TEAR_AT) toggle()
  }
  const cancel = () => {
    start.current = null
    setPull(null)
  }
  // A drag also ends in a click, which must not count as a second tear.
  const click = () => {
    if (dragged.current) dragged.current = false
    else toggle()
  }

  const main = (
    <span className="ticket-main">
      <span className="ticket-title">{ticket.title}</span>
      <span className="ticket-detail">{ticket.detail}</span>
    </span>
  )

  if (!tearable) {
    return (
      <p className="ticket">
        <span className="ticket-stub">
          <span>{ticket.stub}</span>
        </span>
        {main}
      </p>
    )
  }

  return (
    <div className="ticket-wrap">
      <div className={`ticket ${torn ? 'torn' : ''} ${pull ? 'pulling' : ''}`}>
        <button
          type="button"
          className="ticket-stub"
          aria-label={torn ? ticket.restoreLabel : ticket.tearLabel}
          style={pull ? { transform: `translate(${pull.x}px, ${pull.y}px) rotate(${pull.x / 7}deg)` } : undefined}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={cancel}
          onClick={click}
        >
          <span>{ticket.stub}</span>
        </button>
        {main}
      </div>
      <p className="ticket-hint" role="status">
        {message}
      </p>
    </div>
  )
}
