import { useEffect, useRef, useState } from 'react'
import useReducedMotion from '../useReducedMotion.js'
import './word-swap.css'

// Interaction 1 (docs/INTERACTIONS.md), in the v1 style: the last word of the hero question
// sits on a butter chip and swaps every couple of seconds with a small tilt-and-fade.
// The word is a button: pressing it stops the swapping and shows the reveal line;
// pressing again resumes.
const PAUSE = 2200 // ms each word stays up
const OUT = 220 // ms for the old word to tip away before the new one lands

export default function WordSwap({ before, words, after, reveal }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [visible, setVisible] = useState(true)
  const rootRef = useRef(null)

  // Pause while the hero is off-screen or the tab is hidden.
  useEffect(() => {
    const el = rootRef.current
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(el)
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  // Swap the word.
  useEffect(() => {
    if (revealed || !visible) return
    let inner
    const timer = setTimeout(() => {
      if (reduced) {
        setIndex((i) => (i + 1) % words.length) // reduced motion: instant swap
        return
      }
      setLeaving(true)
      inner = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length)
        setLeaving(false)
      }, OUT)
    }, PAUSE)
    return () => {
      clearTimeout(timer)
      clearTimeout(inner)
    }
  }, [index, revealed, visible, reduced, words.length])

  return (
    <div ref={rootRef} className="word-swap">
      <p className="hero-question">
        {/* Screen readers hear the question once, with the first word. */}
        <span className="sr-only">
          {before} {words[0]}
          {after}
        </span>
        <span aria-hidden="true">{before}</span>{' '}
        <span className="swap-line">
          <button
            type="button"
            className="swap-button"
            aria-label={words[0]}
            aria-expanded={revealed}
            aria-controls="swap-reveal"
            onClick={() => {
              setLeaving(false)
              setRevealed((r) => !r)
            }}
          >
            <span className={`slot${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
              {words[index]}
            </span>
          </button>
          <span aria-hidden="true">{after}</span>
        </span>
      </p>
      <p id="swap-reveal" className="swap-reveal" aria-live="polite">
        {revealed ? reveal : ''}
      </p>
    </div>
  )
}
