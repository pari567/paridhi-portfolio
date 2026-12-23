import { useLayoutEffect, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import InboxGame from './InboxGame.jsx'

// The popup. The native <dialog> makes the page behind it inert and closes on Esc.
export default function InboxDialog({ onClose }) {
  const { inbox } = site
  const dialogRef = useRef(null)
  const [round, setRound] = useState(0) // a new round is a fresh, reshuffled game

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()

    // Hold the page still behind the popup, without a jump where the scrollbar was.
    const root = document.documentElement
    const { overflow, paddingRight } = root.style
    const scrollbar = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`
    return () => {
      root.style.overflow = overflow
      root.style.paddingRight = paddingRight
    }
  }, [])

  const onKeyDown = (e) => {
    // The popup sits inside the Experience section in React, so its keys must not move the roles.
    e.stopPropagation()
    if (e.key !== 'Tab') return
    const stops = [...dialogRef.current.querySelectorAll('button, [tabindex="0"]')].filter((el) => !el.closest('[inert]'))
    const first = stops[0]
    const last = stops[stops.length - 1]
    const inside = stops.includes(document.activeElement)
    if (e.shiftKey ? document.activeElement === first || !inside : document.activeElement === last) {
      e.preventDefault()
      ;(e.shiftKey ? last : first).focus()
    }
  }

  const close = () => dialogRef.current.close()

  return (
    <dialog ref={dialogRef} className="inbox-dialog" aria-labelledby="inbox-title" onClose={onClose} onKeyDown={onKeyDown}>
      <div className="inbox-head">
        <h2 id="inbox-title">{inbox.title}</h2>
        <button type="button" className="arrow-btn" aria-label={inbox.close} onClick={close}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l10 10M15 5 5 15" />
          </svg>
        </button>
      </div>
      <p className="inbox-disclaimer label muted">{inbox.disclaimer}</p>
      <InboxGame key={round} onReplay={() => setRound((r) => r + 1)} onClose={close} />
    </dialog>
  )
}
