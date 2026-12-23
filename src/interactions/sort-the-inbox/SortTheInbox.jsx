import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { site } from '../../content/site.js'
import InboxDialog from './InboxDialog.jsx'
import './sort-the-inbox.css'

// "Try it: support or marketing?" The button in The Review Course card that opens the game.
export default function SortTheInbox() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)

  const onClose = () => {
    setOpen(false)
    buttonRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="inbox">
      <button ref={buttonRef} type="button" className="btn secondary inbox-open" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {site.inbox.open}
      </button>
      {open && createPortal(<InboxDialog onClose={onClose} />, document.body)}
    </div>
  )
}
