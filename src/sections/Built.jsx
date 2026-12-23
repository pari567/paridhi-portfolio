import { site } from '../content/site.js'
import Section from '../components/Section.jsx'
import Tools from '../components/Tools.jsx'
import ExternalLink from '../components/ExternalLink.jsx'

export default function Built() {
  const { builds, thisWebsite, labels } = site
  return (
    <Section id="built" title={site.sections.built} tone="sage-soft">
      <div className="builds">
        {builds.map((b) => (
          <article key={b.id} className="build" aria-labelledby={`${b.id}-title`}>
            <div className="build-head">
              <span className="label accent">{b.type}</span>
              {b.status && (
                <span className="status-tag" data-status={b.status}>
                  {b.status}
                </span>
              )}
            </div>
            <h3 id={`${b.id}-title`} className="build-title">
              {b.title}
            </h3>
            {b.question && <p className="build-question">{b.question}</p>}
            {b.sections.map((s) => (
              <div key={s.heading} className="build-section">
                <h4 className="label muted">{s.heading}</h4>
                <p>{s.text}</p>
              </div>
            ))}
            <Tools items={b.tools} label={labels.tools} />
            {b.link && <ExternalLink href={b.link.url}>{b.link.label}</ExternalLink>}
          </article>
        ))}
      </div>
      <p className="this-website">
        <b>{thisWebsite.title}:</b> {thisWebsite.text}
      </p>
    </Section>
  )
}
