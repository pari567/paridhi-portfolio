import { useRef, useState } from 'react'
import { site } from '../../content/site.js'
import useModalDialog from '../useModalDialog.js'
import InboxGame from './InboxGame.jsx'

// The popup. The native <dialog> makes the page behind it inert and closes on Esc.
export default function InboxDialog({ onClose }) {
  const { inbox } = site
  const dialogRef = useRef(null)
  const [round, setRound] = useState(0) // a new round is a fresh, reshuffled game

  const onKeyDown = useModalDialog(dialogRef)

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
