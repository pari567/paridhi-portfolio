import { site } from '../content/site.js'
import { features } from '../config/features.js'
import Section from '../components/Section.jsx'
import ExternalLink from '../components/ExternalLink.jsx'
import BlushPopup from '../interactions/blush/BlushPopup.jsx'
import './built.css'

function Meta({ build }) {
  return (
    <p className="build-meta label">
      <span>{build.type}</span>
      {build.status && <span className="status-tag">{build.status}</span>}
    </p>
  )
}

function Tile({ build }) {
  const { image } = build
  return (
    <article className="tile" data-build={build.id} aria-labelledby={`${build.id}-title`}>
      <div className="tile-text">
        <Meta build={build} />
        <h3 id={`${build.id}-title`}>{build.title}</h3>
        <p>{build.text}</p>
        {build.link && <ExternalLink href={build.link.url}>{build.link.label}</ExternalLink>}
      </div>
      {image && (
        <div className="phone">
          <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
        </div>
      )}
      {build.interaction === 'blushBlob' && features.blushBlob && <BlushPopup />}
    </article>
  )
}

export default function Built() {
  const [first, second, ...rest] = site.builds
  return (
    <Section id="built" title={site.sections.built} tone="paper-2">
      <div className="tiles">
        <Tile build={first} />
        <Tile build={second} />
      </div>
      <ul className="small-builds">
        {rest.map((b) => (
          <li key={b.id}>
            <Meta build={b} />
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
