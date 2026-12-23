import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import useReducedMotion from '../useReducedMotion.js'

// Drives a horizontal scroll-snap row that shows one card at a time.
// The browser does the scrolling (swipe, trackpad); this only reports which card is in view,
// moves to a card on request, and fits a clipping window around the row to that card's height.
// (The height goes on the window, not the row: resizing the row itself makes browsers re-snap and
// cancel a scroll that is under way.)
// It never listens to or blocks vertical scrolling.

const SETTLE_MS = 140 // no scroll events for this long means the row has stopped
const FALLBACK_MS = 1000 // after a jump that never produced a scroll, check where the row really is

const offsetOf = (row, i) => row.children[i].offsetLeft - row.children[0].offsetLeft

function nearestCard(row) {
  let best = 0
  for (let i = 1; i < row.children.length; i++) {
    if (Math.abs(offsetOf(row, i) - row.scrollLeft) < Math.abs(offsetOf(row, best) - row.scrollLeft)) best = i
  }
  return best
}

function fit(row, i, onlyGrow = false) {
  const { paddingTop, paddingBottom } = getComputedStyle(row)
  const wanted = row.children[i].offsetHeight + parseFloat(paddingTop) + parseFloat(paddingBottom)
  const frame = row.parentElement
  if (!onlyGrow || wanted > frame.offsetHeight) frame.style.height = `${wanted}px`
}

export default function useSwipeRow() {
  const rowRef = useRef(null)
  const targetRef = useRef(null) // the card a stamp, button or key is heading to
  const settleInRef = useRef(null) // (ms) => check where the row ended up, that much later
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()

  const goTo = useCallback(
    (i) => {
      const row = rowRef.current
      if (!row || i < 0 || i >= row.children.length) return
      const left = offsetOf(row, i)
      if (Math.abs(row.scrollLeft - left) > 2) targetRef.current = i
      setActive(i)
      row.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' })
      settleInRef.current?.(FALLBACK_MS)
    },
    [reduced],
  )

  useEffect(() => {
    const row = rowRef.current
    let timer = null
    let lastSettled = nearestCard(row)

    const settle = () => {
      timer = null
      targetRef.current = null
      const i = nearestCard(row)
      setActive(i)
      fit(row, i)
      // Moving from low down in a long card to a short one could leave nothing of it on screen.
      if (i !== lastSettled && row.parentElement.getBoundingClientRect().bottom < 120) {
        row.scrollIntoView({ block: 'start', behavior: 'auto' })
      }
      lastSettled = i
    }
    const settleIn = (ms) => {
      clearTimeout(timer)
      timer = setTimeout(settle, ms)
    }
    settleInRef.current = settleIn
    const onScroll = () => {
      // While gliding to a chosen card, the cards passed on the way don't count.
      if (targetRef.current === null) setActive(nearestCard(row))
      settleIn(SETTLE_MS)
    }
    const onTakeOver = () => {
      targetRef.current = null
    }

    // Cards change height when text wraps differently or the inbox strip opens.
    const observer = new ResizeObserver(() => {
      if (timer === null) fit(row, nearestCard(row))
    })
    for (const card of row.children) observer.observe(card)

    row.addEventListener('scroll', onScroll, { passive: true })
    row.addEventListener('pointerdown', onTakeOver, { passive: true })
    row.addEventListener('wheel', onTakeOver, { passive: true })
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      row.removeEventListener('scroll', onScroll)
      row.removeEventListener('pointerdown', onTakeOver)
      row.removeEventListener('wheel', onTakeOver)
    }
  }, [])

  // Grow straight away when a taller card arrives. Shrinking waits until the row has settled.
  useLayoutEffect(() => {
    fit(rowRef.current, active, true)
  }, [active])

  return { rowRef, active, goTo }
}
