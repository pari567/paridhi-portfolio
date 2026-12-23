import { site } from '../content/site.js'

// Template for a finished case study. Only used for entries with status 'published'.
const parts = ['problem', 'role', 'whatIDid', 'result', 'next']

export default function CaseStudy({ study }) {
  return (
    <article className="case-study" id={`case-${study.id}`}>
      <h3>{study.title}</h3>
      {study.summary && <p className="summary">{study.summary}</p>}
      <div className="case-study-parts">
        {parts.map((key) =>
          study[key] ? (
            <div key={key}>
              <h4 className="label accent">{site.caseStudyHeadings[key]}</h4>
              <p>{study[key]}</p>
            </div>
          ) : null,
        )}
      </div>
    </article>
  )
}
