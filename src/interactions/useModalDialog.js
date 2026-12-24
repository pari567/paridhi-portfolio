import { useLayoutEffect } from 'react'

const STOPS = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex="0"]'

// Everything Tab stops at, in page order. A group of radio buttons is one stop: the chosen one.
const tabStops = (dialog) =>
  [...dialog.querySelectorAll(STOPS)].filter(
    (el) => !el.closest('[inert]') && el.getClientRects().length > 0 && !(el.type === 'radio' && !el.checked),
  )

// Opens a native <dialog> as a popup (the page behind it can't be reached), holds the page still, and
// returns a keydown handler that keeps Tab inside: from the last stop back to the first, and the
// other way with Shift. Without it, Tab would wander off to the browser's own buttons.
export default function useModalDialog(dialogRef) {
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
  }, [dialogRef])

  return (e) => {
    // Popups sit inside a section in React, so their keys must not reach that section's own shortcuts.
    e.stopPropagation()
    if (e.key !== 'Tab') return
    const stops = tabStops(dialogRef.current)
    const here = document.activeElement
    // Focus can also be on something that isn't a stop (a result that was just revealed), so this
    // asks whether any stop comes after (or before) it, not whether it is the last one.
    const direction = e.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING
    const more = stops.some((el) => el !== here && here.compareDocumentPosition(el) & direction && !el.contains(here))
    if (!more && stops.length) {
      e.preventDefault()
      ;(e.shiftKey ? stops[stops.length - 1] : stops[0]).focus()
    }
  }
}
