import { useEffect, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import useReducedMotion from '../useReducedMotion.js'
import './blush.css'

const mouths = {
  neutral: 'M58 62q8 6 16 0',
  okay: 'M58 62q8 6 16 0',
  happy: 'M53 59q13 17 26 0',
  sad: 'M56 68q10 -10 20 0',
  angry: 'M56 65h20',
  anxious: 'M52 65q5 -6 9 0t9 0t9 0',
}
const brows = { angry: 'M44 33l11 5M88 33l-11 5', anxious: 'M44 37l11 -5M88 37l-11 -5', sad: 'M44 38l11 -4M88 38l-11 -4' }

// A small, working version of Blush's check-in. The eyes follow the pointer while it is over the
// Blush tile. Nothing is stored or sent.
export default function BlushPopup() {
  const { prompt, note, moods } = site.blushPopup
  const [mood, setMood] = useState('neutral')
  const ref = useRef(null)
  const eyes = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const tile = ref.current.closest('.tile')
    if (reduced || !tile) return undefined
    const look = (e) => {
      const box = eyes.current.ownerSVGElement.getBoundingClientRect()
      const dx = e.clientX - (box.left + box.width / 2)
      const dy = e.clientY - (box.top + box.height / 2)
      const far = Math.hypot(dx, dy) || 1
      const reach = Math.min(5, far / 20)
      eyes.current.style.transform = `translate(${(dx / far) * reach}px, ${(dy / far) * reach}px)`
    }
    tile.addEventListener('pointermove', look)
    return () => tile.removeEventListener('pointermove', look)
  }, [reduced])

  return (
    <div ref={ref} className="blush-popup">
      <p className="blush-prompt">{prompt}</p>
      <svg key={mood} className="blob" data-mood={mood} viewBox="0 0 124 112" aria-hidden="true">
        <path className="blob-body" d="M10 78C6 50 22 34 40 24 62 11 96 14 108 42c8 19 10 40-2 52-10 9-26 8-46 8S13 100 10 78Z" />
        <g ref={eyes} className="blob-eyes">
          <circle cx="53" cy="46" r="4.5" />
          <circle cx="79" cy="46" r="4.5" />
        </g>
        <path className="blob-line" d={mouths[mood]} />
        {brows[mood] && <path className="blob-line" d={brows[mood]} />}
      </svg>
      <div className="blush-moods" role="group" aria-label={prompt}>
        {moods.map((m) => (
          <button key={m.id} type="button" aria-pressed={mood === m.id} onClick={() => setMood(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      <p className="blush-note">{note}</p>
    </div>
  )
}
