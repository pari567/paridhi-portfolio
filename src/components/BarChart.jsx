import { features } from '../config/features.js'
import useInView from '../interactions/useInView.js'
import './bar-chart.css'

const ROW = 52 // label line plus bar
const BAR_Y = 26
const BAR_H = 12
const AXIS_H = 24

// Horizontal bar chart. Labels sit above their bars, so it reads the same on a phone.
// rows: [{ id, label, value, display, sd?, highlight? }]. `ticks` adds an axis under the bars.
// With features.chartDraw the bars grow when scrolled into view, then the pen mark is drawn.
// The words and numbers are there from the start.
export default function BarChart({ title, summary, caption, rows, min = 0, max, ticks = [] }) {
  const [ref, seen] = useInView({ threshold: 0.4 })
  const pct = (v) => ((v - min) / (max - min)) * 100
  const height = rows.length * ROW
  const state = !features.chartDraw ? '' : seen ? 'draw drawn' : 'draw'

  return (
    <figure ref={ref} className={`bar-chart ${state}`}>
      <figcaption className="label chart-title">{title}</figcaption>
      <svg width="100%" height={height + (ticks.length ? AXIS_H : 0)} role="img" aria-label={summary}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="grid" x1={`${pct(t)}%`} x2={`${pct(t)}%`} y1={BAR_Y - 4} y2={height - 6} />
            <text
              className="tick"
              x={`${pct(t)}%`}
              y={height + 14}
              textAnchor={t === min ? 'start' : t === max ? 'end' : 'middle'}
            >
              {t}
            </text>
          </g>
        ))}
        {rows.map((r, i) => (
          <g key={r.id} transform={`translate(0 ${i * ROW})`} style={{ '--i': i }}>
            <text className={r.highlight ? 'name key' : 'name'} x="0" y="16">
              {r.label}
            </text>
            <text className={r.highlight ? 'value key' : 'value'} x="100%" y="16" textAnchor="end">
              {r.display}
            </text>
            <rect className={r.highlight ? 'bar key' : 'bar'} x="0" y={BAR_Y} width={`${pct(r.value)}%`} height={BAR_H} rx="2" />
            {r.sd && (
              <g className="spread">
                {/* Dark over the bar, light beyond it, so both halves show. */}
                {[r.value - r.sd, r.value + r.sd].map((end, side) => (
                  <g key={end} className={side ? '' : 'on-bar'}>
                    <line x1={`${pct(r.value)}%`} x2={`${pct(end)}%`} y1={BAR_Y + BAR_H / 2} y2={BAR_Y + BAR_H / 2} />
                    <line x1={`${pct(end)}%`} x2={`${pct(end)}%`} y1={BAR_Y + 2} y2={BAR_Y + BAR_H - 2} />
                  </g>
                ))}
              </g>
            )}
            {r.highlight && (
              <svg x="0" y={BAR_Y + BAR_H + 1} width={`${pct(r.value)}%`} height="9" viewBox="0 0 100 9" preserveAspectRatio="none">
                <path className="pen" d="M0 5 C 18 1.5, 36 7, 55 3.8 S 86 2.5, 100 5" />
              </svg>
            )}
          </g>
        ))}
      </svg>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  )
}
