import { site } from '../content/site.js'
import Section from '../components/Section.jsx'

// "At a glance": four ticket stubs right after the hero. The only tickets on the site.
export default function Glance() {
  if (!site.glance?.length) return null
  return (
    <Section id="glance" title={site.sections.glance} tone="paper-2" className="glance">
      <ul className="tickets">
        {site.glance.map((t) => (
          <li key={t.label} className="ticket">
            <div className="ticket-main">
              <span className="ticket-number">
                {t.number}
                {t.unit && <span className="ticket-unit"> {t.unit}</span>}
              </span>
              <span className="ticket-label">{t.label}</span>
            </div>
            <div className="ticket-stub">
              <span>{t.source}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
