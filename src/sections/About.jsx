import { site } from '../content/site.js'
import Section from '../components/Section.jsx'

export default function About() {
  const { about, leadership, labels } = site
  const [lead, ...rest] = about.paragraphs

  return (
    <Section id="about" title={site.sections.about} tone="paper">
      <div className="about-grid">
        <div className="prose">
          <p className="about-lead">{lead}</p>
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="facts">
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="leadership">
        <h3 className="label muted">{labels.leadership}</h3>
        <ul>
          {leadership.map((l) => (
            <li key={l.role}>
              <h4>{l.role}</h4>
              <p>{l.text}</p>
              <p className="meta">
                {l.org}, {l.dates}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
