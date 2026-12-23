import { useRef } from 'react'
import { site } from '../content/site.js'
import { features } from '../config/features.js'
import Button from '../components/Button.jsx'
import PhotoStamp from '../components/PhotoStamp.jsx'
import WordSwap from '../interactions/word-swap/WordSwap.jsx'
import usePhotoTilt from '../interactions/photo-tilt/usePhotoTilt.js'

// Splits "A & B" so a line can only break right after the "&".
function RoleLine({ text }) {
  const i = text.indexOf('& ')
  if (i < 0) return text
  return (
    <>
      <span className="nowrap">{text.slice(0, i + 1)}</span>{' '}
      <span className="nowrap">{text.slice(i + 2)}</span>
    </>
  )
}

export default function Hero() {
  const { hero } = site
  const { before, words, after } = hero.question
  const heroRef = useRef(null)
  const stampRef = useRef(null)
  usePhotoTilt(heroRef, stampRef, features.smallTouches)

  return (
    <header id="top" ref={heroRef} className={`hero on-dark${features.smallTouches ? ' small-touches' : ''}`}>
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-text">
            <h1 className="hero-name" aria-label={hero.name.join(' ')}>
              <span className="hero-greeting" aria-hidden="true">
                {hero.greeting}
              </span>
              {hero.name.map((part) => (
                <span key={part} className="line" aria-hidden="true">
                  {part}
                </span>
              ))}
            </h1>
            <p className="hero-role">
              <RoleLine text={hero.role} />
            </p>
            <p className="hero-location label">
              {hero.location.split(' · ').map((part) => (
                <span key={part}>{part}</span>
              ))}
            </p>

            {features.splitFlapHero ? (
              <WordSwap before={before} words={words} after={after} reveal={hero.reveal} />
            ) : (
              <p className="hero-question">
                {before}{' '}
                <span className="swap-line">
                  <span className="slot">{words[0]}</span>
                  {after}
                </span>
              </p>
            )}
            <p className="hero-answer">{hero.answer}</p>

            <div className="btn-row">
              {hero.buttons.map((b) => (
                <Button key={b.label} {...b} />
              ))}
            </div>
          </div>

          <PhotoStamp ref={stampRef} src={hero.photo.src} small={hero.photo.small} alt={hero.photo.alt} caption={hero.photo.caption} />
        </div>
      </div>
    </header>
  )
}
