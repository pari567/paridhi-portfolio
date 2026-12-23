import { site } from '../content/site.js'
import Section from '../components/Section.jsx'

export default function About() {
  const { about, leadership, labels } = site
  const [lead, ...rest] = about.paragraphs

  return (
    <Section id="about" title={site.sections.about} tone="paper-2">
      <div className="about-grid">
        <div className="prose">
          <p className="about-lead">{lead}</p>
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="looking-for">
            <h3 className="label accent">{about.lookingFor.heading}</h3>
            <p>{about.lookingFor.text}</p>
          </div>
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
              <h3>{l.role}</h3>
              <p className="meta">
                {l.org} · {l.dates}
              </p>
              <p>{l.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
