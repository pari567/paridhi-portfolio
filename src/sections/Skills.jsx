import { site } from '../content/site.js'
import Section from '../components/Section.jsx'

export default function Skills() {
  const { skills, certifications, labels } = site
  return (
    <Section id="skills" title={site.sections.skills} tone="butter-soft">
      <div className="skills-grid">
        <dl className="skill-rows">
          {skills.groups.map((g) => (
            <div key={g.name}>
              <dt>{g.name}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
          {skills.learning.length > 0 && (
            <div>
              <dt>{labels.learning}</dt>
              <dd>{skills.learning.join(', ')}</dd>
            </div>
          )}
        </dl>

        <div className="certs">
          <h3 className="label muted">{labels.certifications}</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                <b>{c.name}</b>
                <span>{[c.detail, c.date].filter(Boolean).join(', ')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
