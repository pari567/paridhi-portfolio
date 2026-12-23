import { site } from '../content/site.js'
import Button from '../components/Button.jsx'
import PhotoStamp from '../components/PhotoStamp.jsx'

export default function Hero() {
  const { hero } = site
  const { before, words, after } = hero.question

  return (
    <header id="top" className="hero on-dark">
      <div className="wrap">
        <div className="hero-grid">
          <div>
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
            <p className="hero-role">{hero.role}</p>
            <p className="hero-supporting label">
              {/* Each part stays on one line, so a line never starts with a dot. */}
              {hero.supporting.split(' · ').map((part) => (
                <span key={part}>{part}</span>
              ))}
            </p>

            {/* Stage 2 swaps the word for the split-flap interaction (features.splitFlapHero). */}
            <p className="hero-question">
              {before} <span className="word">{words[0]}</span>
              {after}
            </p>
            <p className="hero-answer">{hero.answer}</p>

            <div className="btn-row">
              {hero.buttons.map((b) => (
                <Button key={b.label} {...b} />
              ))}
            </div>
          </div>

          <PhotoStamp src={hero.photo.src} alt={hero.photo.alt} />
        </div>
      </div>
    </header>
  )
}
