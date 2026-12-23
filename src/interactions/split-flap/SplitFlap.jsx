import { useEffect, useRef, useState } from 'react'
import useReducedMotion from '../useReducedMotion.js'
import './split-flap.css'

// Interaction 1 (docs/INTERACTIONS.md): the last word of the hero question flips like a
// split-flap departure board. The word is a button: pressing it stops the cycling and shows
// the reveal line; pressing again resumes.
const PAUSE = 2500 // ms each word stays up
const FLIP = 300 // ms for one tile to fold over
const STAGGER = 25 // ms between neighbouring tiles (11 tiles: 250 + 300 = 550ms, under 0.6s)

export default function SplitFlap({ before, words, after, reveal }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(null) // the word being flipped away from, during a flip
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

  // Cycle through the words.
  useEffect(() => {
    if (revealed || !visible) return
    const timer = setTimeout(() => {
      const next = (index + 1) % words.length
      if (reduced) {
        setIndex(next) // reduced motion: swap instantly, no flipping
        return
      }
      setPrev(words[index])
      setIndex(next)
    }, PAUSE)
    return () => clearTimeout(timer)
  }, [index, revealed, visible, reduced, words])

  // End the flip once the last tile has landed.
  useEffect(() => {
    if (prev === null) return
    const len = Math.max(prev.length, words[index].length)
    const timer = setTimeout(() => setPrev(null), FLIP + STAGGER * len + 20)
    return () => clearTimeout(timer)
  }, [prev, index, words])

  const word = words[index]
  const from = prev ?? word
  const length = prev === null ? word.length : Math.max(from.length, word.length)
  const tiles = Array.from({ length }, (_, i) => ({ old: from[i] ?? ' ', next: word[i] ?? ' ' }))

  return (
    <div ref={rootRef} className="split-flap">
      <p className="hero-question">
        {/* Screen readers hear the question once, with the first word. */}
        <span className="sr-only">
          {before} {words[0]}
          {after}
        </span>
        <span aria-hidden="true">{before}</span>{' '}
        <span className="flap-line">
          <button
            type="button"
            className="flap-button"
            aria-label={words[0]}
            aria-expanded={revealed}
            aria-controls="flap-reveal"
            onClick={() => setRevealed((r) => !r)}
          >
            <span className="flap-word" aria-hidden="true">
              {tiles.map((t, i) => {
                const flipping = prev !== null && t.old !== t.next
                const blank = !flipping && t.next === ' '
                return (
                  <span
                    key={i}
                    className={`flap-tile${flipping ? ' is-flipping' : ''}${blank ? ' is-blank' : ''}`}
                    style={{ '--delay': `${i * STAGGER}ms`, '--flip': `${FLIP}ms` }}
                  >
                    <span className="flap-face flap-old">{t.old}</span>
                    <span className="flap-face flap-new">{t.next}</span>
                  </span>
                )
              })}
            </span>
          </button>
          <span aria-hidden="true">{after}</span>
        </span>
      </p>
      <p id="flap-reveal" className="flap-reveal" aria-live="polite">
        {revealed ? reveal : ''}
      </p>
    </div>
  )
}
