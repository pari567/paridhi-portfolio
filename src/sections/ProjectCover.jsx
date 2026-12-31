import { site } from '../content/site.js'
import CoverBars from '../components/CoverBars.jsx'

function HeartstringsCover() {
  const { title, summary, rows, min, max } = site.heartstrings.chart
  return (
    <div className="cover">
      <CoverBars title={title} summary={summary} rows={rows} min={min} max={max} scale />
    </div>
  )
}

function BankCover() {
  const { title, rows } = site.bank.ages
  const top = Math.max(...rows.map((r) => r.value))
  return (
    <figure className="cover">
      <figcaption className="label muted">{title}</figcaption>
      <div className="age-chart" role="img" aria-label={`${title}: ${rows.map((r) => `${r.label}, ${r.value}`).join('; ')}.`}>
        {rows.map((r) => (
          <div key={r.label} className={r.highlight ? 'key' : ''}>
            <span>{r.value}</span>
            <i style={{ height: `${(r.value / top) * 100}px` }} />
            <span>{r.label}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}

// The still chart on each card. `chart` in site.js names one of these.
const covers = { heartstrings: HeartstringsCover, bank: BankCover }

export default function ProjectCover({ chart }) {
  const Cover = covers[chart]
  return Cover ? <Cover /> : null
}
