import { site } from '../content/site.js'
import Section from '../components/Section.jsx'
import CaseStudy from '../components/CaseStudy.jsx'

// Shows only finished case studies (status 'published'). With none, the section doesn't exist.
export default function CaseStudies() {
  const published = site.caseStudies.filter((c) => c.status === 'published')
  if (published.length === 0) return null

  return (
    <Section id="case-studies" title={site.sections.caseStudies} tone="paper-2">
      {published.map((c) => (
        <CaseStudy key={c.id} study={c} />
      ))}
    </Section>
  )
}
