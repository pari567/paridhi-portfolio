import { site } from '../content/site.js'
import Section from '../components/Section.jsx'

export default function Skills() {
  const { skills, certifications, labels } = site
  return (
    <Section id="skills" title={site.sections.skills} tone="butter-soft">
      <div className="skill-groups">
        {skills.groups.map((g) => (
          <div key={g.name} className="skill-group">
            <h3 className="skill-group-name">{g.name}</h3>
            <ul className="skill-items">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {g.usedFor.length > 0 && (
              <h4 className="label muted used-for-label">{labels.usedFor}</h4>
            )}
            {g.usedFor.length > 0 && (
              <dl className="used-for">
                {g.usedFor.map((u) => (
                  <div key={u.skill}>
                    <dt>{u.skill}</dt>
                    <dd>{u.note}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        ))}
      </div>

      {skills.learning.length > 0 && (
        <div className="learning">
          <h3 className="label accent">{labels.learning}</h3>
          <p>{skills.learning.join(', ')}</p>
        </div>
      )}

      <div className="certs">
        <h3 className="label muted">{labels.certifications}</h3>
        <ul>
          {certifications.map((c) => (
            <li key={c.name}>
              <span className="c-name">{c.name}</span>
              <span className="c-detail">{c.detail}</span>
              <span className="c-date">{c.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
